const fs = require('node:fs');
const path = require('node:path');
const { menu, menuPhotos, itemId, sharePath } = require('./dist/menu-data.js');
const site = 'https://spotwku.vercel.app/';
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;').replaceAll('>', '&gt;');

// Social crawlers read the initial HTML without running the menu scripts.
fs.mkdirSync('dist/share', { recursive: true });
for (const { items } of menu) {
  for (const [name, price] of items) {
    const [photo] = menuPhotos[name];
    fs.accessSync(path.join('dist', photo));
    const image = escape(new URL(photo, site).href);
    const title = escape(name + ' · ' + price + ' ETB');
    const url = escape(new URL(sharePath(name), site).href);
    const target = '/#' + itemId(name);
    fs.writeFileSync(path.join('dist', sharePath(name)), `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | SPOT Fast Food</title>
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="SPOT Fast Food">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="View ${escape(name)} and explore the SPOT Fast Food menu.">
<meta property="og:image" content="${image}">
<meta property="og:image:alt" content="${escape(name)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:image" content="${image}">
</head><body>
<a href="${target}"><img src="${image}" width="280" alt="${escape(name)}"><h1>${title}</h1>View on the SPOT menu</a>
<script>location.replace(${JSON.stringify(target)})</script>
</body></html>\n`);
  }
}
