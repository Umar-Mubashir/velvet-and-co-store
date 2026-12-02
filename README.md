# Velvet & Co — starter storefront

This is a static storefront starter designed for free Netlify hosting.

## Included
- Responsive homepage and product catalogue
- Category filters
- Shopping bag/cart and subtotal
- Checkout form that sends the order summary to WhatsApp
- COD and online-payment selection (online payment is currently a request/instruction, NOT an integrated payment gateway)

## Before launch
1. Replace `923XXXXXXXXX` in `store.js` with your WhatsApp Business number (country code + number, digits only).
2. Replace the six sample products, prices and descriptions in `store.js`.
3. Replace the placeholder product visuals in `index.html`/`styles.css` with your own product photography. The current abstract visuals are placeholders.
4. Add real policies: delivery, returns/exchanges, privacy and contact details.
5. Test every order on mobile and desktop.

## Deploy to Netlify
1. Create a GitHub account and a new repository.
2. Upload `index.html`, `styles.css`, and `store.js` to the repository root.
3. In Netlify, choose **Add new site → Import an existing project**, connect GitHub and select the repository.
4. Publish. Netlify will provide a free `*.netlify.app` address.

## Important limitations
- This starter has no persistent product database or admin dashboard yet. Products are edited in `store.js`.
- Cart is browser-side only.
- Orders are sent to WhatsApp; they are not automatically saved to a database.
- Online payments are not processed by this starter. Integrate an approved Pakistani gateway (such as Safepay) after merchant onboarding and testing. Never collect card details yourself.
- Free-tier quotas and provider terms can change. Check current plan limits before launch.
