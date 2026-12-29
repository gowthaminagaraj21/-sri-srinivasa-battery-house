# Sri Srinivasa Battery House website

A responsive static website for Sri Srinivasa Battery House, Chitradurga, Karnataka. It includes:
- Product catalogue with category filters, prices and availability labels
- Business hours, address, call and WhatsApp links
- Jump-start assistance within 30 km and battery charging service information
- Local SEO title/description, AutoPartsStore structured data, sitemap and robots.txt
- Render Blueprint (`render.yaml`)

## 1. Update business information before publishing

Edit `config.js`:
- Replace phone number and WhatsApp number (digits only with country code, e.g. `91...`)
- Add the complete street address
- Add accurate opening and closing times for each day
- Update the Google Maps link to the exact shop pin

Edit `products.js`:
- Add one object for each actual product/SKU you want to display
- Set real price, availability, brand, model, capacity and warranty details
- Do not claim stock or warranty unless confirmed
- Keep “Contact for price” / “Confirm availability” if you do not want to publish a price or live stock

Update `index.html`:
- Replace `https://YOUR-SITE.onrender.com/` in the canonical URL and JSON-LD with the deployed URL
- Replace the placeholder street address, telephone and opening hours in JSON-LD with the exact same details as `config.js`
- Make sure the structured data reflects the real business

## 2. Preview locally

Open `index.html` in a browser. No build step or package install is required.

## 3. Publish to GitHub

Create a new **public** repository named `sri-srinivasa-battery-house` under the business owner's GitHub account. Upload all files and folders in this project. Do not upload passwords, OTPs, GST certificates, PAN documents or bank details.

## 4. Deploy on Render

1. Sign in to https://render.com using the business owner's account.
2. Choose **New + → Blueprint** (or create a Static Site).
3. Connect GitHub and select `sri-srinivasa-battery-house`.
4. Render detects `render.yaml`. Confirm the static site settings and deploy.
5. Your site will get a `*.onrender.com` URL. Add it to `index.html`, `robots.txt`, and `sitemap.xml` where `YOUR-SITE.onrender.com` appears, commit and push the update.

## 5. Help Google discover the website

1. Create/claim the Google Business Profile for the shop using accurate information.
2. Open https://search.google.com/search-console and add the deployed website as a URL-prefix property.
3. Verify ownership using one of Google's offered methods.
4. Submit `https://YOUR-SITE.onrender.com/sitemap.xml` in Search Console.
5. Keep the website and Google Business Profile name, address and phone consistent.

Google indexing and ranking are not guaranteed or immediate. A website being online does not automatically make it appear at the top of Google.

## Important operational notes

- The product cards in this starter are category-level examples, not verified inventory or prices.
- The 30 km jump-start service is shown as supplied by the business owner; confirm service hours, charges and actual coverage before publishing.
- Battery shipping/sale may involve product-specific safety, transport and regulatory requirements. This website is an information catalogue and does not process online payments or orders.
