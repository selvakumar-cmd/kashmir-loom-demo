# Kashmir Loom & Heritage — Product Catalogue Demo

Built by **Selva Web Studio** as a high-craft product showcase without public pricing (direct WhatsApp enquiry model).

## Quick Customization Checklist (When Client Confirms)
1. **Brand, Contact & Preview Lock (`src/data/siteConfig.ts`):**
   - Update `brandName`, `domain`, `email`, and `whatsappNumber`.
   - Keep `previewMode: true` until final payment is received. Flip to `previewMode: false` right before connecting the client's custom domain.
2. **Product Catalogue (`src/data/catalog.ts`):**
   - Replace or add items in `PRODUCTS` (Shawls, Kaleens, Clothes).
3. **Product Photos (`public/images/`):**
   - Replace images in `public/images/` or add new ones and reference `/images/<filename>` in `catalog.ts`.

## Local Development
```bash
npm install
npm run dev
```
