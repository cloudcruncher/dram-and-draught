"""Check every website link in public/data: report dead or redirected-away URLs.

Run by hand (`uv run python pipeline/check_urls.py [--json out.json]`); not part of the weekly build, since
producer sites flap and a transient 503 should not drop a link. Exit code 1 if any link is dead.
"""

import json
import ssl
import sys
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

DATA = Path(__file__).resolve().parent.parent / "public" / "data"
UA = "Mozilla/5.0 (compatible; dram-and-draught link check)"
CTX = ssl.create_default_context()


def check(url: str) -> dict:
    for method in ("HEAD", "GET"):
        req = urllib.request.Request(
            url, method=method, headers={"User-Agent": UA, "Accept": "text/html,*/*"}
        )
        try:
            with urllib.request.urlopen(req, timeout=20, context=CTX) as r:
                return {"url": url, "status": r.status, "final": r.geturl()}
        except urllib.error.HTTPError as e:
            # Many sites refuse HEAD or bots (403/405/429): retry with GET, then treat 401/403/429 as alive.
            if method == "HEAD":
                continue
            ok = e.code in {401, 403, 429}
            return {"url": url, "status": e.code, "final": e.geturl() or url, "alive": ok}
        except Exception as e:  # noqa: BLE001 - DNS, TLS and timeouts all mean "not reachable"
            if method == "HEAD":
                continue
            return {
                "url": url,
                "status": None,
                "final": url,
                "error": type(e).__name__,
                "alive": False,
            }
    return {"url": url, "status": None, "final": url, "alive": False}


def host(u: str) -> str:
    return (urllib.parse.urlparse(u).hostname or "").removeprefix("www.")


def main() -> int:
    rows = []
    for name in ("distilleries.json", "breweries.json"):
        for r in json.loads((DATA / name).read_text()):
            if r.get("website"):
                rows.append((name, r["name"], r["website"]))
    with ThreadPoolExecutor(12) as pool:
        results = list(pool.map(lambda row: check(row[2]), rows))
    out, dead = [], 0
    for (src, nm, _), res in zip(rows, results):
        res.setdefault("alive", res["status"] is not None and res["status"] < 400)
        res["moved_host"] = host(res["final"]) != host(res["url"])
        res.update(source=src, name=nm)
        out.append(res)
        if not res["alive"]:
            dead += 1
            print(
                f"DEAD  {src[:5]} {nm}: {res['url']} ({res['status'] or res.get('error')})"
            )
        elif res["moved_host"]:
            print(f"MOVED {src[:5]} {nm}: {res['url']} -> {res['final']}")
    print(f"{len(out)} links, {dead} dead")
    if "--json" in sys.argv:
        Path(sys.argv[sys.argv.index("--json") + 1]).write_text(
            json.dumps(out, indent=1)
        )
    return 1 if dead else 0


if __name__ == "__main__":
    sys.exit(main())
