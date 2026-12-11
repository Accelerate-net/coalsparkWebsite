# CoalSpark website

The SEO- and AI-search-ready coalspark.com, built with [Astro](https://astro.build).
The previous hand-written site is kept in `legacy-site/` for reference; it is not deployed.

## Run it

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview   # serve the built site
```

## How it is organised

All facts live in `src/data/`. Change them there and every page, schema block, sitemap entry and `llms.txt` line updates together.

| File | What it holds |
| --- | --- |
| `src/data/site.js` | Brand name, guest phone, email, Instagram, GA4 ID |
| `src/data/branches.js` | Each branch: address, phone, hours, maps link, price for two, rating, nearby areas, signature dishes |
| `src/data/menu.js` | Full menu with Bengaluru and Hyderabad prices |
| `src/data/dishes.js` | The 14 dish pages (mandi hub, 4 mandi types, 9 dishes) |
| `src/data/guides.js` | The 5 guides |

Pages (31 in total): home, 3 branch pages, menu, 14 dish pages, guides index + 5 guides, banquet and parties, about, reviews, offers, locations/contact, 404. Plus generated `sitemap.xml`, `robots.txt` (AI crawlers allowed) and `llms.txt`.

Schema.org JSON-LD on every page: Organization, WebSite, Restaurant (per branch), Menu, MenuItem, FAQPage, Article and BreadcrumbList.

## Dummy data to replace before launch

Search the code for `DUMMY` to find each one.

- Brand spelling (CoalSpark / Coalspark / Coal Spark) and founding year
- Bengaluru address: the site says Link Road, BDA Layout, HSR; District says NGR Complex, 27th Main, BTM Layout
- Map coordinates for both branches
- Hyderabad price for two, rating and WhatsApp number
- Seating, parking and banquet capacity/packages
- Every menu price and description
- Swiggy and Zomato links (currently point to the home pages)
- Chennai area, address and opening date
- Offers page
- About page story, and the guide author name
- GA4 measurement ID (analytics stays off until `site.js > ga4Id` is set)
- Photos: the mandi pages have no real photos yet and show a text panel instead

## Deploying

`.github/workflows/deploy.yml` builds the site and publishes `dist/` to GitHub Pages on every push to `master`.

1. In GitHub: Settings > Pages > Source = GitHub Actions (the custom domain stays coalspark.com). Do this before pushing: with the old "Deploy from a branch" setting, Pages would try to serve the repo root as-is.
2. Replace the dummy data above, then push.
3. After launch: submit `https://coalspark.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
