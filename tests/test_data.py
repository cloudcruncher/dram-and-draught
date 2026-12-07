"""Data contract: fail the refresh before anything is committed or deployed."""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "pipeline"))
from build_data import (  # noqa: E402
    DROP_VENUE_STATUSES,
    KNOWN_VISITOR_CENTRES,
    VENUE_CHECKS,
    commons_file,
    commons_image,
    is_free_licence,
    in_scotland,
    region_of,
)

DATA = ROOT / "public" / "data"
REGIONS = {"Speyside", "Highland", "Lowland", "Islay", "Islands", "Campbeltown"}


def load(name):
    return json.loads((DATA / name).read_text())


def test_distilleries_contract():
    rows = load("distilleries.json")
    assert len(rows) >= 150
    assert len({r["id"] for r in rows}) == len(rows)
    for r in rows:
        assert r["region"] in REGIONS
        assert r["status"] in {"active", "lost", "closed"}
        assert 54.6 <= r["lat"] <= 61 and -8 <= r["lon"] <= 0
    active = [r for r in rows if r["status"] == "active"]
    assert len(active) >= 100
    assert {r["region"] for r in active} == REGIONS


def test_breweries_contract():
    rows = load("breweries.json")
    assert len(rows) >= 60
    for r in rows:
        assert r["kind"] in {"brewery", "taproom"}
        assert 51.25 <= r["lat"] <= 51.72 and -0.55 <= r["lon"] <= 0.35
    assert sum(r["beerMile"] for r in rows) >= 5


def test_meta_has_licences():
    meta = load("meta.json")
    assert {s["licence"] for s in meta["sources"]} >= {"CC0 1.0", "ODbL 1.0"}


def test_regions_of_known_distilleries():
    known = {
        ("Lagavulin", 55.635, -6.126): "Islay",
        ("Springbank", 55.425, -5.608): "Campbeltown",
        ("Talisker", 57.302, -6.357): "Islands",
        ("Highland Park", 58.968, -2.955): "Islands",
        ("Glenfiddich", 57.455, -3.128): "Speyside",
        ("Auchentoshan", 55.923, -4.437): "Lowland",
        ("Glenkinchie", 55.886, -2.892): "Lowland",
        ("Oban", 56.414, -5.472): "Highland",
        ("Deanston", 56.189, -4.072): "Highland",
        ("Glengoyne", 56.007, -4.363): "Highland",
        ("Jura", 55.833, -5.952): "Islands",
    }
    for (name, lat, lon), region in known.items():
        assert region_of(name, lat, lon) == region, name


def test_border_filter():
    assert not in_scotland(55.205, -6.522)  # Bushmills, Northern Ireland
    assert not in_scotland(54.67, -3.30)  # The Lakes, Cumbria
    assert in_scotland(54.86, -4.45)  # Bladnoch
    assert in_scotland(55.0, -3.27)  # Annandale


URL_OK = __import__("re").compile(r"^https?://", __import__("re").I)


def test_urls_are_http_only_and_names_have_no_markup():
    for fname in ("distilleries.json", "breweries.json"):
        for r in load(fname):
            for key in ("website", "wikipedia"):
                if key in r:
                    assert r[key] is None or URL_OK.match(r[key]), (r["name"], r[key])
            assert "<" not in r["name"] and ">" not in r["name"], r["name"]


def test_safe_url():
    from build_data import safe_url

    assert safe_url("javascript:alert(1)") is None
    assert safe_url("data:text/html,x") is None
    assert safe_url("www.example.com") == "https://www.example.com"
    assert safe_url("http://a.example/x") == "http://a.example/x"
    assert safe_url("ftp://a.example") is None
    assert safe_url(None) is None


def test_visitor_centres_floor():
    # Overpass returning nothing must not silently wipe the tags: current count is 46.
    assert sum(r["visitorCentre"] for r in load("distilleries.json")) >= 30


def test_known_visitor_centres_exist_and_flagged():
    rows = {r["name"].lower(): r for r in load("distilleries.json")}
    for stem in KNOWN_VISITOR_CENTRES:
        assert stem in rows, stem
        assert rows[stem]["visitorCentre"] is True, stem


def test_game_data_has_distinct_founded_years():
    years = {r["founded"] for r in load("distilleries.json") if r["status"] == "active" and r["founded"]}
    assert len(years) >= 2


def test_hand_checked_statuses_applied():
    from build_data import KNOWN_ACTIVE, KNOWN_CLOSED

    by_stem = {r["name"].lower(): r for r in load("distilleries.json")}
    for stem in KNOWN_ACTIVE:
        if stem in by_stem:
            assert by_stem[stem]["status"] == "active", stem
    for stem, year in KNOWN_CLOSED.items():
        if stem in by_stem:
            assert by_stem[stem]["status"] == "closed", stem
            assert by_stem[stem]["closed"] == year, stem
    for stem in ("fettercairn", "highland park", "tobermory", "glencadam", "royal lochnagar"):
        assert stem in by_stem, stem


def test_no_fan_or_dead_links():
    from build_data import DEAD_BREWERY_LINKS, is_fan_site

    for r in load("distilleries.json"):
        assert not is_fan_site(r["website"]), r["name"]
        assert "edradour.co.uk" not in (r["website"] or ""), r["name"]
    for r in load("breweries.json"):
        assert r["website"] not in DEAD_BREWERY_LINKS, r["name"]


def test_london_venue_checks_applied():
    rows = load("breweries.json")
    ids = {r["id"] for r in rows}
    dropped = {k for k, v in VENUE_CHECKS.items() if v["status"] in DROP_VENUE_STATUSES}
    assert not ids & dropped
    for r in rows:
        check = VENUE_CHECKS.get(r["id"], {})
        assert r["tours"] == check.get("tours") and r["brewDay"] == check.get("brewDay"), r["name"]
        if check.get("website"):
            assert r["website"] == check["website"], r["name"]


def test_london_venue_checks_file():
    # Checks the hand-made file itself, not live OSM rows, so a remap in OSM cannot fail the weekly refresh.
    for k, v in VENUE_CHECKS.items():
        assert v["status"] in DROP_VENUE_STATUSES | {"open", "unknown"}, k
        if v["status"] == "duplicate":
            assert VENUE_CHECKS.get(v["duplicateOf"], {}).get("status") == "open", k
        for field in ("website", "tours", "brewDay"):
            assert v.get(field) is None or v[field].startswith("https://"), (k, field)
    assert sum(bool(v.get("tours")) for v in VENUE_CHECKS.values()) >= 10
    assert sum(bool(v.get("brewDay")) for v in VENUE_CHECKS.values()) >= 3


def test_overpass_rejects_partial_mirror_answer(tmp_path, monkeypatch):
    import build_data

    (tmp_path / "x.json").write_text(json.dumps({"elements": [{"id": i} for i in range(100)]}))
    answers = iter([{"elements": [{"id": i} for i in range(80)]}, {"elements": [{"id": i} for i in range(98)]}])
    monkeypatch.setattr(build_data, "CACHE", tmp_path)
    monkeypatch.setattr(build_data, "pause", lambda s: None)
    monkeypatch.setattr(build_data, "get_json", lambda url, body: next(answers))
    assert len(build_data.overpass("q", "x")) == 98  # 80 rejected as partial, next mirror's 98 accepted
    assert len(json.loads((tmp_path / "x.json").read_text())["elements"]) == 98


IMAGE_HOSTS = ("https://upload.wikimedia.org/", "https://thumb.wikimedia.org/")


def test_bottle_photos_are_free_credited_commons_files():
    photos = load("bottle_photos.json")
    picks = json.loads((ROOT / "pipeline" / "bottle_photos.json").read_text())["photos"]
    assert len(photos) >= 20, "Commons lookup lost most bottle photos: check the pipeline log"
    assert set(photos) <= set(picks), "every published photo must be a hand-picked one"
    tasting = (ROOT / "src" / "data" / "tasting.ts").read_text()
    for bid in picks:
        assert f'id: "{bid}"' in tasting, f"bottle_photos.json names unknown bottle {bid}"
    # Venue photos were dropped on purpose: the map shows places, the tasting shelf shows bottles.
    assert not any("image" in r for r in load("distilleries.json") + load("breweries.json"))
    for i in photos.values():
        assert i["src"].startswith(IMAGE_HOSTS) and "utm_" not in i["src"]
        assert i["page"].startswith("https://commons.wikimedia.org/wiki/File:")
        assert i["credit"] and "<" not in i["credit"]
        assert is_free_licence(i["licence"]), i["licence"]
        assert i["credit"] != "Wikimedia Commons contributor"
        assert i["width"] and i["height"]
    assert any(s["name"].startswith("Wikimedia Commons") for s in load("meta.json")["sources"])


def test_commons_file_names():
    assert commons_file("http://commons.wikimedia.org/wiki/Special:FilePath/Talisker%20Distillery.jpg") == "Talisker Distillery.jpg"
    assert commons_file("File:43a_Vanbrugh_Park_London.jpg") == "43a Vanbrugh Park London.jpg"
    assert commons_file("https://orbitbeers.com/pages/taproom") is None
    assert commons_file("File:Diagram.svg") is None
    assert commons_file(None) is None
    assert commons_file("https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/X_y.jpg/800px-X_y.jpg") == "X y.jpg"
    assert commons_file("https://upload.wikimedia.org/wikipedia/en/a/ab/Local.jpg") is None
    assert commons_file("https://evilwikimedia.org/wiki/File:X.jpg") is None


def _info(licence, artist="<a href='x'>Anne</a> Burgess", host="thumb.wikimedia.org"):
    return {
        "thumburl": f"https://{host}/a/500px-X.jpg?utm_source=commons.wikimedia.org&utm_content=thumbnail",
        "thumbwidth": 500, "thumbheight": 375,
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:X.jpg",
        "extmetadata": {"LicenseShortName": {"value": licence}, "Artist": {"value": artist}},
    }


def test_commons_image_keeps_only_free_licences():
    img = commons_image(_info("CC BY-SA 2.0"))
    assert img["credit"] == "Anne Burgess" and img["src"].endswith("500px-X.jpg")
    assert commons_image(_info("CC BY-SA 3.0 de")) and commons_image(_info("Public domain"))
    assert commons_image(_info("CC0"))["credit"] == "Anne Burgess"
    # GFDL needs its full text shipped with the image; fair use and unknown licences are not free to reuse.
    for bad in ("GFDL", "Fair use", "", "CC BY-NC 2.0", "CC BY-ND 4.0", "CC BY NC", "CC BY-SA NC",
                "cc by nd", "CC BY-SA 4.0 nc", "CC BY 2.0 notforcommercialuse", "PD fair use", "pd non-free"):
        assert commons_image(_info(bad)) is None, bad
    assert commons_image(_info("CC BY 4.0", host="evil.example")) is None


def test_commons_image_credit_rules():
    info = _info("CC BY-SA 3.0", artist="")
    info["extmetadata"]["AttributionRequired"] = {"value": "true"}
    assert commons_image(info) is None, "no invented credit when attribution is required"
    info["extmetadata"]["Attribution"] = {"value": "Photo &#169; Jos&eacute; <b>Ruiz</b>"}
    assert commons_image(info)["credit"] == "Photo © José Ruiz"
    pd = _info("Public domain", artist="")
    assert commons_image(pd)["credit"] == "Wikimedia Commons"
    info["extmetadata"]["LicenseUrl"] = {"value": "https://example.com/terms"}
    assert commons_image(info)["licenceUrl"] is None
