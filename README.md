# BijliBondhu

Atlas energy grid website rebuild. Seven products with target prices. Hardware stays unbuilt until bench proof passes.

Routes: home plus products plus dashboard plus how-it-works plus about plus contact.

## Custom domain later: one-place change

1. Set `baseUrl` in `assets/site-config.js` to the new domain.
2. Set the same `baseUrl` in `site.config.json`.
3. Run `python3 tools/make-sitemap.py` to refresh sitemap plus robots.
4. Push. Canonical plus Open Graph plus share links plus structured data update from that one value.
Empty `baseUrl` means the live runtime origin gets used automatically.

## Concept-exact pass 2027-01-01
Homepage rebuilt to the approved Atlas anatomy: header with language plus theme plus search plus cart, hero with glowing Bangladesh network map plus Live Grid card, four-stat strip, five-visible product row with scroll to all seven, suggestion approval loop, dashboard preview beside pack discounts. Dark plus light twins share identical modules in identical order. Product previews embedded as compressed WebP data URIs in assets/images.css.

Map boundary: Bangladesh ADM0 outline rendered from geoBoundaries gbOpen data (William and Mary geoLab), CC BY 4.0. Runfola et al. 2020, PLoS ONE 15(4) e0231866.
