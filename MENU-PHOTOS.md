# Updating menu photos

Put your photographs in `dist/assets/menu/`, then edit `menuPhotos` in `dist/script.js`.

Five entries are intentionally empty: Gima with Bread, Magnum Juice, Lemonoid Juice, Normal Ertib, and Special Ertib.

Replace an entry's `null` with its image path and alt text, for example:

```js
'Gima with Bread': ['assets/menu/gima.jpg', 'SPOT Gima served with bread'],
```

Use landscape photographs around 720 pixels wide. The cards crop images to a 3:2 ratio. Existing real stock photo sources are listed in `dist/photo-credits.html`; update that page when replacing them.

The live Vercel project `spotwku` uses the GitHub repository `maykosniper4/spotwku`, branch `main`, and serves the `dist` directory. The original requested repository `maykosniper4/spot` also contains this site.
