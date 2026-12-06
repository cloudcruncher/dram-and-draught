"""Build Dram & Draught's open data files.

Sources (both openly licensed, attribution written into meta.json):
- Wikidata (CC0): Scottish whisky distilleries, founded/closed year, owner, website, Wikipedia link.
- OpenStreetMap via Overpass (ODbL 1.0): London breweries and brewery taprooms; Scottish distillery
  visitor-centre tags where mappers added them.

Run: uv run python pipeline/build_data.py
Writes public/data/distilleries.json, breweries.json, meta.json. Stdlib only.
"""

from __future__ import annotations

import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request
from datetime import date
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "public" / "data"
UA = "dram-and-draught-build/0.1 (hobby open-data project; github.com/cloudcruncher)"
OVERPASS = [
    "https://overpass-api.de/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter",
    "https://overpass.private.coffee/api/interpreter",
]

WIKIDATA_QUERY = """
SELECT ?d ?dLabel ?coord ?inception ?dissolved ?ownerLabel ?website ?article WHERE {
  ?d wdt:P31 wd:Q10373548 ; wdt:P17 wd:Q145 ; wdt:P625 ?coord .
  OPTIONAL { ?d wdt:P571 ?inception }
  OPTIONAL { ?d wdt:P576 ?dissolved }
  OPTIONAL { ?d wdt:P127 ?owner }
  OPTIONAL { ?d wdt:P856 ?website }
  OPTIONAL { ?article schema:about ?d ; schema:isPartOf <https://en.wikipedia.org/> }
  SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
}
"""

LONDON_QUERY = """
[out:json][timeout:120];
area["name"="Greater London"]["boundary"="administrative"]->.a;
(nwr["craft"="brewery"](area.a);nwr["industrial"="brewery"](area.a);nwr["microbrewery"="yes"](area.a););
out center tags;
"""

SCOTLAND_DISTILLERY_QUERY = """
[out:json][timeout:120];
area["ISO3166-2"="GB-SCT"]->.a;
(nwr["craft"="distillery"](area.a);nwr["industrial"="distillery"](area.a););
out center tags;
"""

# Highland Boundary line, approximated west to east as (lon, lat). South of it is Lowland.
HIGHLAND_LINE = [
    (-4.9, 55.95),
    (-4.38, 56.13),
    (-4.0, 56.17),
    (-3.75, 56.22),
    (-3.3, 56.42),
    (-2.9, 56.6),
    (-2.66, 56.70),
    (-2.2, 56.95),
]

# Distilleries the geometry gets wrong, set to the region the industry uses for them.
REGION_OVERRIDES = {
    "glengoyne": "Highland",
    "arbikie": "Highland",
    "ardnamurchan": "Highland",
}

# Operating distilleries the heuristic below would miss (no producer website, owner or modern founding
# date), or revived ones whose Wikidata item still records the old closure. Overrides both. Checked by
# hand against producers' own sites, Dec 2026.
KNOWN_ACTIVE = {
    "allt-a-bhainne", "auchroisk", "braeval", "dailuaine", "glen keith", "glen spey",
    "glendullan", "miltonduff", "strathmill", "cardhu", "glen elgin",
    "annandale",  # revived 2014
    "balmenach", "glengyle",
    "falkirk",  # opened 2020
    "fettercairn",
    "glencadam",
    "highland park",
    "invergordon",
    "leven",  # Diageo, 2013
    "royal lochnagar",
    "tobermory",
    "cameronbridge",
    "girvan",
    "glenburgie",
    "glenkinchie",
    "inchgower",
    "lindores abbey",
    "rosebank",
    "strathclyde grain",
    "tamnavulin",
    "teaninich",
    "tormore",
    "tullibardine",
}

# Closures Wikidata does not record (no P576), year from the distillery's own history. Wins over the
# heuristic, so a demolished distillery whose item still lists an owner is not shown as active.
KNOWN_CLOSED = {
    "banff": 1983,
    "caledonian": 1988,
    "cambus": 1993,
    "caperdonich": 2002,
    "coleburn": 1985,
    "convalmore": 1985,
    "dallas dhu": 1983,
    "glen mhor": 1983,
    "glenflagler": 1985,
    "glenlochy": 1983,
    "glenugie": 1983,
    "glenury": 1983,
    "hillside": 1985,
    "inverleven": 1991,
    "kinclaith": 1975,
    "littlemill": 1994,
    "lochside": 1992,
    "millburn": 1985,
    "north port": 1983,
    "pittyvaich": 1993,
    "port dundas": 2010,
    "st magdalene": 1983,
}


def in_scotland(lat: float, lon: float) -> bool:
    """Wikidata has no clean 'in Scotland' path for every item, so cut by the border's shape."""
    if lat < 55.35 and lon < -5.3:  # Northern Ireland
        return False
    if (
        -3.6 <= lon <= -1.9 and lat < 54.95
    ):  # Cumbria and Northumberland below the Solway-Tweed line
        return False
    if lon > -2.1 and lat < 55.75:  # Northumberland coast
        return False
    return lat >= 54.6


# Members of the Malt Whisky Trail (Speyside) and the Hebridean Whisky Trail, matched by name stem.
MALT_WHISKY_TRAIL = [
    "benromach",
    "cardhu",
    "dallas dhu",
    "glen grant",
    "glen moray",
    "glenfiddich",
    "glenlivet",
    "strathisla",
]


# Hand-checked visitor centres (Dec 2026): distilleries listed in src/data/experiences.ts as tours or cask tastings,
# plus active Malt Whisky Trail members. OR-ed into visitorCentre because OSM tagging misses many of them.
KNOWN_VISITOR_CENTRES = {
    "aberlour",
    "ardbeg",
    "arran",
    "auchentoshan",
    "balvenie",
    "benromach",
    "blair athol",
    "bowmore",
    "bruichladdich",
    "cardhu",
    "clydeside",
    "clynelish",
    "dalmore",
    "dalwhinnie",
    "deanston",
    "edradour",
    "glen grant",
    "glen moray",
    "glen scotia",
    "glenfarclas",
    "glenfiddich",
    "glengoyne",
    "glenkinchie",
    "glenmorangie",
    "glenturret",
    "highland park",
    "holyrood",
    "jura",
    "kilchoman",
    "lagavulin",
    "laphroaig",
    "lindores abbey",
    "oban",
    "old pulteney",
    "strathisla",
    "talisker",
    "the glenlivet",
    "the macallan",
    "tobermory",
    "tullibardine",
    "wolfburn",
}


# DD_OFFLINE=1 skips the network and builds from pipeline/cache (used to re-apply sanitising).
OFFLINE = os.environ.get("DD_OFFLINE") == "1"


def pause(seconds: float) -> None:
    if not OFFLINE:
        time.sleep(seconds)


# Producer websites checked live with pipeline/check_urls.py, Dec 2026. Replaces the Wikidata/OSM link when
# that is dead, a fan page, a moved domain, or missing; None drops a dead link with no official replacement.
# edradour.co.uk lapsed and now redirects to an unrelated hotel site.
MALTS = "https://www.malts.com/en-gb/distilleries/"
WEBSITE_OVERRIDES: dict[str, str | None] = {
    "aberfeldy": "https://www.aberfeldy.com/",
    "abhainn dearg": "https://abhainndeargdistillery.co.uk/",
    "ardnamurchan": "https://ardnamurchandistillery.com/",
    "auchentoshan": "https://www.auchentoshan.com/",
    "benriach": "https://www.benriachdistillery.com/",
    "benromach": "https://www.benromach.com/",
    "blair athol": MALTS + "blair-athol",
    "bowmore": "https://www.bowmore.com/",
    "brora": MALTS + "brora",
    "caol ila": MALTS + "caol-ila",
    "cardhu": MALTS + "cardhu",
    "cragganmore": MALTS + "cragganmore",
    "craigellachie": "https://www.craigellachie.com/",
    "dalwhinnie": MALTS + "dalwhinnie",
    "dornoch": "https://www.thompsonbrosdistillers.com/",
    "dunphail": "https://www.dunphaildistillery.com/",
    "edradour": "https://www.edradour.com/",
    "falkirk": "https://www.falkirkdistillery.com/",
    "glen garioch": "https://www.glengarioch.com/",
    "glen elgin": None,  # only a retailer page
    "glen grant": "https://www.theglengrant.com/",
    "glen scotia": "https://www.glenscotia.com/",
    "glenlochy": None,  # demolished 1991: no producer site
    "glencadam": "https://www.glencadamwhisky.com/",
    "glendronach": "https://www.glendronachdistillery.com/",
    "glenfarclas": "https://glenfarclas.com/",
    "glenfiddich": "https://www.glenfiddich.com/",
    "glenkinchie": MALTS + "glenkinchie",
    "isle of tiree": "https://www.isleoftireedistillery.com/",
    "jackton": None,
    "kininvie": None,
    "knockdhu": "https://www.ancnoc.com/",
    "lagavulin": MALTS + "lagavulin",
    "lindores abbey": "https://www.lindoresabbeydistillery.com/",
    "loch lomond": "https://www.lochlomondwhiskies.com/",
    "mortlach": "https://www.malts.com/en/mortlach",
    "oban": MALTS + "oban",
    "port ellen": MALTS + "port-ellen",
    "rosebank": "https://www.rosebank.com/",
    "royal brackla": "https://www.royalbrackla.com/",
    "royal lochnagar": MALTS + "royal-lochnagar",
    "springbank": "https://www.springbank.scot/",
    "strathisla": None,
    "tamnavulin": "https://www.tamnavulinwhisky.com/",
    "the speyside": "https://www.speywhisky.co.uk/",
    "tormore": "https://tormore.com/",
    "tullibardine": "https://www.tullibardine.com/",
}

# Brewery links (from OSM) found dead by check_urls.py, Dec 2026. Dropped by URL, so a corrected OSM tag wins.
DEAD_BREWERY_LINKS = {
    "https://www.boxcarbrewery.co.uk/",
    "https://www.brickbrewery.co.uk/",
    "https://www.hackneybrewery.com/",
    "https://www.huskbrewing.com/",
    "https://www.kompassion.co.uk/",
    "https://mercatometropolitano.com/elephant-castle",
    "https://mondobeerpizza.co.uk/",
    "https://mondobeer.com/location/tap-house/",
    "https://thedialldn.com/",
    "https://www.crafted-social.co.uk/earl-of-camden",
    "https://www.the-white-hart.co.uk/",
}

# Enthusiast, history and retailer sites: a link to one says nothing about whether a distillery still runs.
FAN_SITE_DOMAINS = (
    "whisky-distilleries.info",
    "whiskymania.ch",
    "whiskyfun.com",
    "whiskyguiden.se",
    "undiscoveredscotland.co.uk",
    "royalmilewhiskies.com",
    "scotchwhisky.net",
    "scotlandwhisky.com",
)


def is_fan_site(url: str | None) -> bool:
    host = (urllib.parse.urlparse(url).hostname or "").lower() if url else ""
    return any(host == d or host.endswith("." + d) for d in FAN_SITE_DOMAINS)


def safe_url(value: str | None) -> str | None:
    """Keep only http(s) URLs: data from Wikidata/OSM is user-edited and ends up in href attributes."""
    if not value or not isinstance(value, str):
        return None
    v = value.strip().split(";")[0].strip()  # OSM sometimes holds several values separated by ;
    if re.match(r"^www\.", v, re.I):
        v = "https://" + v
    try:
        u = urllib.parse.urlparse(v)
    except ValueError:
        return None
    if u.scheme.lower() not in {"http", "https"} or not u.netloc or re.search(r"[\s<>\"']", v):
        return None
    return v


def clean_text(value: str | None) -> str | None:
    """Strip angle brackets from free text so it can never carry markup."""
    if value is None:
        return None
    return re.sub(r"[<>]", "", value).strip()


def get_json(
    url: str, data: bytes | None = None, headers: dict | None = None, timeout: int = 150
):
    if OFFLINE:
        raise RuntimeError("offline mode")
    req = urllib.request.Request(
        url, data=data, headers={"User-Agent": UA, **(headers or {})}
    )
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.load(r)


CACHE = Path(__file__).resolve().parent / "cache"


def write_cache(path: Path, data: dict) -> None:
    """Write only validated data, without volatile timestamps, and only when it changed."""
    data = {k: v for k, v in data.items() if k != "osm3s"}
    text = json.dumps(data)
    CACHE.mkdir(exist_ok=True)
    if not path.exists() or path.read_text() != text:
        path.write_text(text)


def overpass(query: str, cache_name: str) -> list[dict]:
    """Query Overpass with backoff; keep the last good answer in pipeline/cache and use it if every mirror fails."""
    body = urllib.parse.urlencode({"data": query}).encode()
    cache = CACHE / f"{cache_name}.json"
    last: Exception | None = None
    for attempt, url in enumerate(OVERPASS * 2):
        try:
            data = get_json(url, body)
            if "error" in str(data.get("remark", "")).lower():
                raise RuntimeError(f"overpass remark: {str(data['remark'])[:80]}")
            if not data.get("elements"):
                raise RuntimeError("overpass returned no elements")
            # A lagging or overloaded mirror can answer with part of the data (seen Dec 2026: 9 of 116
            # London venues missing). OSM rarely loses a tenth of a category in a week, so treat that as
            # a failed mirror rather than publish it.
            if cache.exists():
                before = len(json.loads(cache.read_text())["elements"])
                if len(data["elements"]) < 0.9 * before:
                    raise RuntimeError(f"partial answer: {len(data['elements'])} elements, last good {before}")
            write_cache(cache, data)
            return data["elements"]
        except Exception as e:  # rate limits, timeouts and runtime errors are normal on public mirrors
            last = e
            print(f"  overpass {url} failed ({str(e)[:80]}); retrying", file=sys.stderr)
            pause(5 + attempt * 5)
    if cache.exists():
        print(
            f"  using cached {cache.name} (live Overpass failed: {str(last)[:80]})",
            file=sys.stderr,
        )
        return json.loads(cache.read_text())["elements"]
    raise RuntimeError(f"all Overpass mirrors failed and no cache: {last}")


def line_lat(lon: float) -> float:
    pts = HIGHLAND_LINE
    if lon <= pts[0][0]:
        return pts[0][1]
    for (x1, y1), (x2, y2) in zip(pts, pts[1:]):
        if x1 <= lon <= x2:
            return y1 + (lon - x1) * (y2 - y1) / (x2 - x1)
    return pts[-1][1]


def region_of(name: str, lat: float, lon: float) -> str:
    stem = name.lower()
    for key, region in REGION_OVERRIDES.items():
        if key in stem:
            return region
    if 55.55 <= lat <= 55.95 and -6.55 <= lon <= -5.98:
        return "Islay"
    if abs(lat - 55.425) < 0.12 and abs(lon + 5.605) < 0.2:
        return "Campbeltown"
    islands = [
        (55.40, 55.75, -5.45, -5.05),  # Arran
        (55.80, 56.10, -6.05, -5.65),  # Jura
        (56.25, 56.70, -6.50, -5.65),  # Mull
        (56.98, 57.72, -6.80, -5.65),  # Skye and Raasay
        (57.00, 58.60, -7.80, -6.60),  # Outer Hebrides
        (58.65, 61.00, -4.00, 0.00),  # Orkney and Shetland
    ]
    if any(a <= lat <= b and c <= lon <= d for a, b, c, d in islands):
        return "Islands"
    if 57.25 <= lat <= 57.75 and -3.9 <= lon <= -2.75:
        return "Speyside"
    if lat < line_lat(lon):
        return "Lowland"
    return "Highland"


def year(value: str | None) -> int | None:
    if not value:
        return None
    m = re.match(r"(-?\d{4})", value)
    return int(m.group(1)) if m else None


def slug(text: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")


def clean_name(label: str) -> str:
    return re.sub(r"\s+distillery$", "", label, flags=re.I).strip()


def build_distilleries() -> list[dict]:
    print("Wikidata: Scottish distilleries")
    body = urllib.parse.urlencode({"query": WIKIDATA_QUERY}).encode()
    cache = CACHE / "wikidata_distilleries.json"
    data = None
    for attempt in range(4):
        try:
            data = get_json(
                "https://query.wikidata.org/sparql",
                body,
                {"Accept": "application/sparql-results+json"},
            )
            if not data.get("results", {}).get("bindings"):
                raise RuntimeError("wikidata returned no rows")
            write_cache(cache, data)
            break
        except Exception as e:  # 429 and timeouts happen on the public endpoint
            print(f"  wikidata failed ({str(e)[:80]}); retrying", file=sys.stderr)
            pause(15 * (attempt + 1))
    if data is None:
        if not cache.exists():
            raise RuntimeError("Wikidata failed and no cache")
        print("  using cached wikidata_distilleries.json", file=sys.stderr)
        data = json.loads(cache.read_text())
    rows = data["results"]["bindings"]
    by_id: dict[str, dict] = {}
    for b in rows:
        qid = b["d"]["value"].rsplit("/", 1)[-1]
        lon, lat = (float(x) for x in re.findall(r"-?[\d.]+", b["coord"]["value"])[:2])
        if not in_scotland(lat, lon):
            continue
        label = b["dLabel"]["value"]
        if re.fullmatch(r"Q\d+", label):
            continue
        d = by_id.setdefault(
            qid,
            {
                "id": qid,
                "name": clean_text(clean_name(label)),
                "lat": round(lat, 5),
                "lon": round(lon, 5),
                "founded": year(b.get("inception", {}).get("value")),
                "closed": year(b.get("dissolved", {}).get("value")),
                "owners": [],
                "website": safe_url(b.get("website", {}).get("value")),
                "wikipedia": safe_url(b.get("article", {}).get("value")),
            },
        )
        owner = b.get("ownerLabel", {}).get("value")
        if owner and not re.fullmatch(r"Q\d+", owner) and owner not in d["owners"]:
            d["owners"].append(clean_text(owner))

    print("OSM: Scottish distillery visitor tags")
    try:
        osm = overpass(SCOTLAND_DISTILLERY_QUERY, "scotland_distilleries")
    except RuntimeError as e:
        print(f"  skipped: {e}", file=sys.stderr)
        osm = []
    visit_tags = {}
    for e in osm:
        t = e.get("tags", {})
        if t.get("wikidata"):
            visit_tags[t["wikidata"]] = t

    out = []
    for d in by_id.values():
        t = visit_tags.get(d["id"], {})
        stem = d["name"].lower()
        d["region"] = region_of(d["name"], d["lat"], d["lon"])
        # OSM often has the producer's website when Wikidata lacks it: merge first so the status sees it.
        d["website"] = d["website"] or safe_url(t.get("website"))
        # Wikidata rarely records closure for 19th-century distilleries: treat one with no website, owner or
        # founding after 1990 as lost unless it is on a hand-checked list.
        producer_site = d["website"] and not is_fan_site(d["website"])
        modern = bool(producer_site or d["owners"] or (d["founded"] or 0) >= 1990)
        if stem in KNOWN_CLOSED:
            d["closed"] = d["closed"] or KNOWN_CLOSED[stem]
            d["status"] = "closed"
        elif stem in KNOWN_ACTIVE:
            d["closed"] = None
            d["status"] = "active"
        elif d["closed"]:
            d["status"] = "closed"
        elif modern:
            d["status"] = "active"
        else:
            d["status"] = "lost"
        # After the status: a curated link must not change whether a distillery counts as operating.
        if stem in WEBSITE_OVERRIDES:
            d["website"] = WEBSITE_OVERRIDES[stem]
        elif is_fan_site(d["website"]):
            d["website"] = None
        d["visitorCentre"] = stem in KNOWN_VISITOR_CENTRES or bool(
            t.get("tourism") in {"attraction", "museum", "information"}
            or t.get("visitor_centre") == "yes"
            or t.get("tour") == "yes"
        )
        d["trails"] = (
            ["Malt Whisky Trail"]
            if any(stem.startswith(k) or stem == k for k in MALT_WHISKY_TRAIL)
            else []
        )
        d["slug"] = slug(d["name"])
        out.append(d)
    # Wikidata sometimes holds two items for one site (old and new building): keep the richer one.
    merged: dict[str, dict] = {}
    for d in out:
        prev = merged.get(d["slug"])
        if prev is None or (bool(d["wikipedia"]), bool(d["website"])) > (bool(prev["wikipedia"]), bool(prev["website"])):
            merged[d["slug"]] = d
    out = list(merged.values())
    out.sort(key=lambda d: d["name"])
    return out


def brewery_site(tags: dict) -> str | None:
    url = safe_url(tags.get("website") or tags.get("contact:website"))
    return None if url in DEAD_BREWERY_LINKS else url


# Hand-checked London venues (Dec 2026), keyed by OSM id: the weekly OSM refresh must not bring back
# closed, moved, duplicate or non-beer rows, and it carries the verified tour / brew-day links.
VENUE_CHECKS = json.loads(
    (Path(__file__).resolve().parent / "london_venue_checks.json").read_text()
)["venues"]
DROP_VENUE_STATUSES = {"closed", "moved", "not_beer", "not_brewery", "not_public", "duplicate"}


def build_breweries() -> list[dict]:
    print("OSM: London breweries")
    seen = set()
    out = []
    found = set()
    for e in overpass(LONDON_QUERY, "london_breweries"):
        t = e.get("tags", {})
        name = t.get("name")
        if not name:
            continue
        lat = e.get("lat") or e.get("center", {}).get("lat")
        lon = e.get("lon") or e.get("center", {}).get("lon")
        if lat is None or lon is None:
            continue
        vid = f"osm-{e['type'][0]}{e['id']}"
        found.add(vid)
        check = VENUE_CHECKS.get(vid, {})
        if check.get("status") in DROP_VENUE_STATUSES:
            continue
        key = (name.lower(), round(lat, 3), round(lon, 3))
        if key in seen:
            continue
        seen.add(key)
        amenity = t.get("amenity")
        kind = (
            "taproom"
            if amenity in {"pub", "bar", "restaurant", "biergarten"}
            else "brewery"
        )
        postcode = t.get("addr:postcode", "")
        district = re.sub(r"[^A-Z0-9]", "", postcode.split()[0].upper()) or None if postcode else None
        on_mile = 51.492 <= lat <= 51.504 and -0.085 <= lon <= -0.055
        out.append(
            {
                "id": vid,
                "name": clean_text(name),
                "lat": round(lat, 5),
                "lon": round(lon, 5),
                "kind": kind,
                "district": district,
                "street": clean_text(t.get("addr:street")),
                "website": safe_url(check["website"]) if check.get("website") else brewery_site(t),
                "openingHours": clean_text(t.get("opening_hours")),
                "beerMile": on_mile,
                "realAle": t.get("real_ale") == "yes",
                "tours": safe_url(check.get("tours")),
                "brewDay": safe_url(check.get("brewDay")),
                "slug": slug(name),
            }
        )
    # An OSM remap gives a venue a new id: its hand check then stops applying, so say so in the CI log.
    for vid in sorted(set(VENUE_CHECKS) - found):
        print(f"  warning: checked venue {vid} ({VENUE_CHECKS[vid]['name']}) is no longer in OSM")
    unchecked = [d["name"] for d in out if d["id"] not in VENUE_CHECKS]
    if unchecked:
        print(f"  note: {len(unchecked)} London venues not hand-checked yet: {', '.join(unchecked)}")
    out.sort(key=lambda d: d["name"])
    return out


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    distilleries = build_distilleries()
    breweries = build_breweries()
    if len(distilleries) < 100 or len(breweries) < 50:
        sys.exit(
            f"Refusing to write: too few rows ({len(distilleries)} distilleries, {len(breweries)} breweries)"
        )
    def existing(name: str):
        try:
            return json.loads((OUT / name).read_text())
        except (OSError, ValueError):
            return None

    unchanged = existing("distilleries.json") == distilleries and existing("breweries.json") == breweries
    old_meta = existing("meta.json")
    (OUT / "distilleries.json").write_text(
        json.dumps(distilleries, ensure_ascii=False, indent=1)
    )
    (OUT / "breweries.json").write_text(
        json.dumps(breweries, ensure_ascii=False, indent=1)
    )
    meta = {
        # Only move the build date when the content moved, so an unchanged refresh commits nothing.
        "built": old_meta["built"] if unchanged and old_meta and "built" in old_meta else date.today().isoformat(),
        "counts": {"distilleries": len(distilleries), "breweries": len(breweries)},
        "sources": [
            {
                "name": "Wikidata",
                "licence": "CC0 1.0",
                "url": "https://www.wikidata.org/",
                "used_for": "Scottish distilleries: location, founded/closed year, owner, website, Wikipedia link",
            },
            {
                "name": "OpenStreetMap contributors",
                "licence": "ODbL 1.0",
                "url": "https://www.openstreetmap.org/copyright",
                "used_for": "London breweries and taprooms; distillery visitor-centre tags",
            },
        ],
        "notes": "Whisky regions are derived from location with a few named overrides; a brewery listed in "
        "OpenStreetMap may have closed. Prices are never scraped: shop links open retailer searches.",
    }
    (OUT / "meta.json").write_text(json.dumps(meta, indent=1))
    from collections import Counter

    print("regions:", dict(Counter(d["region"] for d in distilleries)))
    print("statuses:", dict(Counter(d["status"] for d in distilleries)))
    print(
        "breweries:",
        dict(Counter(b["kind"] for b in breweries)),
        "beer mile:",
        sum(b["beerMile"] for b in breweries),
    )


if __name__ == "__main__":
    main()
