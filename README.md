# BijliBondhu

Atlas energy grid website rebuild. Seven products with target prices. Hardware stays unbuilt until bench proof passes.

Routes: home plus products plus dashboard plus how-it-works plus about plus contact.

## Custom domain later: one-place change

1. Set `baseUrl` in `assets/site-config.js` to the new domain.
2. Set the same `baseUrl` in `site.config.json`.
3. Run `python3 tools/make-sitemap.py` to refresh sitemap plus robots.
4. Push. Canonical plus Open Graph plus share links plus structured data update from that one value.
Empty `baseUrl` means the live runtime origin gets used automatically.
