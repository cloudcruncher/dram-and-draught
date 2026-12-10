# Dram & Draught

A free, static, gamified knowledge base and passport for Scotch whisky (Scotland) and London craft beer. Map and stamp 222 distilleries (126 active, the rest "ghosts") and 101 London breweries and taprooms, earn XP and levels, learn from knowledge cards, play five games and keep a private tasting journal. A tasting passport stamps the drinks you taste (a 48-bottle whisky shelf (33 core single malts, six hidden gems such as Craigellachie 13, nine blends from Johnnie Walker to Compass Box) and the We Are Beer Top 50 UK Beers 2026, separate from venue visits, and uses your 👍/👎 to recommend what to try next. Two flavour maps (whisky: delicate to smoky, light to rich; beer styles: pale to dark, soft to hoppy) put every drink on one chart and show where your taste sits. Eleven guided paths (Starter, Explorer and Enthusiast) and a four-question taste finder help newcomers start. All progress lives in your browser: `localStorage` (`dd:v1`) for XP and stamps, IndexedDB for the journal and its photos. Nothing is fetched at runtime except OpenStreetMap map tiles.

Built with Astro 7 (static output), TypeScript (strict) and Leaflet. Site base: `/dram-and-draught`.

## Run it

```sh
# data pipeline (Python, uv only): rebuilds public/data/*.json
uv run python pipeline/build_data.py
uv run pytest -q           # data contract tests

# site (Node 22+)
npm install
npm run dev                # http://localhost:4321/dram-and-draught/
npm run check              # astro check (types)
npm test                   # recommender unit tests (node --test)
npm run build              # static site into dist/
npm run preview
```

Layout: `src/pages` (home, start, whisky, beer, taste, flavour-map, compare, play, learn, experiences, shop, journal, about), `src/layouts/Layout.astro`, `src/lib/state.ts` (XP, stamps, levels), `src/lib/journal.ts` (IndexedDB), `src/data/knowledge.ts` (hand-written knowledge base), `src/data/tasting.ts` (bottles, Top 50 beers, guided paths; `validateTasting()` fails the build on a broken reference), `src/lib/recommend.ts` (nearest-profile recommender), `src/lib/flavourMap.ts` (flavour-map positions and dot layout).

## Data and licences

- Wikidata, CC0 1.0: Scottish distilleries (location, founded and closed year, owner, website, Wikipedia link).
- OpenStreetMap contributors, ODbL 1.0: London breweries and taprooms, visitor-centre tags, and the map tiles. Attribution is shown on every map and in the footer. Derived data stays under ODbL.
- Wikimedia Commons contributors, free licences: whisky bottle photos, hand-picked per bottle in `pipeline/bottle_photos.json` (only files showing that exact expression); author and licence shown under each photo. Bottles without a free photo, and every beer, get our own drawing: the bottle in its typical colour, or the beer in its style's colour and glass.
- Knowledge text is original, written from producer and published sources.
- Top 50 UK beers: ranking from [We Are Beer, Top 50 UK Beers 2026](https://wearebeer.com/top-50-uk-beers/); style, ABV and town checked against brewery, CAMRA and retailer listings (null where unverified). Update `topBeers` when a new list is published.

Whisky regions are derived from location with a few named overrides, and a brewery listed in OpenStreetMap may have closed.

## Weekly refresh

`.github/workflows/refresh.yml` runs every Monday 05:23 UTC, on manual dispatch, and on every push to `main`. Scheduled and manual runs go: refresh data (`pipeline/build_data.py`) -> data contract tests (`pytest`) -> type check and build -> commit refreshed data -> deploy to GitHub Pages. Push runs skip the refresh and commit steps (they test, build and deploy). The build date in `meta.json` only changes when the data does, so an unchanged week commits nothing.

The repository's Pages source must be set to **GitHub Actions** (Settings, Pages, Build and deployment).

Data from Wikidata and OpenStreetMap is user-edited, so the pipeline keeps only `http(s)` URLs, strips angle brackets from names and rejects empty or error Overpass answers (falling back to `pipeline/cache`). `DD_OFFLINE=1 uv run python pipeline/build_data.py` rebuilds from that cache without touching the network.

## Disclaimers

- Please drink responsibly. 18+ (UK legal drinking age). See [drinkaware.co.uk](https://www.drinkaware.co.uk/).
- Not affiliated with Beer Passport ([beerpassport.co.uk](https://www.beerpassport.co.uk/)); the digital stamps are for personal tracking only and earn no venue discounts.
- Shop pages are plain retailer search links: no live prices, no affiliate tags. Experience links go to providers; check details and prices before booking.
