#!/usr/bin/env python3
"""Regenerate sitemap.xml plus robots.txt from site.config.json baseUrl."""
import json, os
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
cfg = json.load(open(os.path.join(root, "site.config.json")))
base = (cfg.get("baseUrl") or "").rstrip("/")
routes = ["", "products/", "dashboard/", "how-it-works/", "about/", "contact/"]
def loc(r):
    return f"{base}/{r}" if base else f"./{r}"
sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
sitemap += "".join(f"<url><loc>{loc(r)}</loc></url>\n" for r in routes) + "</urlset>\n"
open(os.path.join(root, "sitemap.xml"), "w").write(sitemap)
robots = "User-agent: *\nAllow: /\nSitemap: " + (f"{base}/sitemap.xml" if base else "sitemap.xml") + "\n"
open(os.path.join(root, "robots.txt"), "w").write(robots)
print("baseUrl:", base or "(dynamic)")
