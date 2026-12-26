# Updating menu photos

Put your photographs in `dist/assets/menu/`, then edit `menuPhotos` in `dist/menu-data.js`.

Run `node build-shares.cjs` from the repository root to preview item links locally. Vercel runs this automatically when deploying.

All 21 entries have photos. Replace the matching file or update its path in the menu. Cards use a centered square crop. The five remaining stock photos are listed in `dist/photo-credits.html`.

The live Vercel project `spotwku` uses the GitHub repository `maykosniper4/spotwku`, branch `main`, and serves the `dist` directory. The original requested repository `maykosniper4/spot` also contains this site.
