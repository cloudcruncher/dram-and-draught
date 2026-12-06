"""Check every link the site shows: report dead or redirected-away URLs.

Covers websites, tour and brew-day links in public/data plus every Experiences URL. Run by hand
(`uv run python pipeline/check_urls.py [--json out.json] [--summary out.md]`) or by the monthly verify
workflow; not part of the weekly build, since producer sites flap and a transient 503 should not drop a link.
Exit code 1 if any link is dead.
"""

import json
import re
import ssl
import subprocess
import sys
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "public" / "data"
EXPERIENCES = ROOT / "src" / "data" / "experiences.ts"
UA = "Mozilla/5.0 (compatible; dram-and-draught link check)"
CTX = ssl.create_default_context()


def curl_ok(url: str) -> bool:
    """Second opinion: some servers drop Python's TLS handshake but answer curl (e.g. glenfarclas.com)."""
    try:
        code = subprocess.run(
            ["curl", "-sL", "-o", "/dev/null", "-m", "25", "-A", "Mozilla/5.0", "-w", "%{http_code}", url],
            capture_output=True, text=True, timeout=40,
        ).stdout.strip()
    except (OSError, subprocess.SubprocessError):
        return False
    return code.isdigit() and (int(code) < 400 or int(code) in {401, 403, 429})


def check(url: str) -> dict:
    res = check_urllib(url)
    if not res.get("alive", res["status"] is not None and res["status"] < 400) and curl_ok(url):
        res.update(alive=True, via="curl")
    return res


def check_urllib(url: str) -> dict:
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
            for field in ("website", "tours", "brewDay"):
                if r.get(field):
                    rows.append((name, f"{r['name']} ({field})", r[field]))
    text = EXPERIENCES.read_text()
    for m in re.finditer(r'name: "([^"]+)"[\s\S]*?url: "(https?://[^"]+)"', text):
        rows.append(("experiences.ts", m.group(1), m.group(2)))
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
    if "--summary" in sys.argv:
        lines = [f"## Link check: {len(out)} links, {dead} dead", ""]
        for r in out:
            if not r["alive"]:
                lines.append(f"- DEAD {r['source']} **{r['name']}**: {r['url']} ({r['status'] or r.get('error')})")
            elif r["moved_host"]:
                lines.append(f"- moved {r['source']} {r['name']}: {r['url']} -> {r['final']}")
        Path(sys.argv[sys.argv.index("--summary") + 1]).write_text("\n".join(lines) + "\n")
    if "--json" in sys.argv:
        Path(sys.argv[sys.argv.index("--json") + 1]).write_text(
            json.dumps(out, indent=1)
        )
    return 1 if dead else 0


if __name__ == "__main__":
    sys.exit(main())
