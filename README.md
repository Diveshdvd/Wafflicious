# Wafflicious digital menu

Open **Wafflicious-Menu.html** in a browser to try the complete menu offline. Images, fonts and interactions are embedded in this preview. Maps, Instagram and telephone links use the device’s corresponding apps.

## Edit the menu

- **src/data/menu.ts** contains the 57 products in printed order. Each row stores the label and its two rupee prices. Waffle Cakes use regular and double-layer prices. The other categories use prices without and with ice cream.
- **src/data/store.ts** contains the Kalwa address, contacts, Instagram profile, delivery destinations and gallery configuration. Delivery platforms become clickable when a store-specific URL is added.
- **assets/** holds the original brand artwork optimized for the web, two storefront photographs and small dessert photographs cropped from the printed menu. Replace those crops with full-resolution product photos by updating the gallery entries and alt text.

## Build and preview locally

Use Node.js 22 or newer.

```sh
npm ci
npm run typecheck
npm run build
npm run dev
```

Open the local URL printed by the preview server (port 5173 by default). Rebuild after edits. The build produces a static site in **dist/** and refreshes the standalone HTML preview. React and TypeScript render the complete menu into semantic HTML at build time. The browser downloads a small script for the intro and navigation.

The intro plays on the first visit, can be skipped, and respects reduced-motion preferences. Direct links to a section open immediately. To preview the intro again, open the menu in a fresh private browsing session.

## Location and photography

Google Maps directions use the printed Kalwa West address. The map QR on the source menu points to Bhayandar West. The original paper menu's product photos are small, so the gallery displays them as thumbnails. The larger dessert artwork is illustrative.

The production build serves both fonts from local files. Font licenses are included in **dist/assets/**.
