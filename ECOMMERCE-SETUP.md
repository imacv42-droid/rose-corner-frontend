# Rose Corner - Ecommerce Add-on (Phase 1)

This add-on adds a shopping cart, checkout, and payment to the Rose Corner website.

What it includes:
- Add to cart on product cards
- Cart drawer with quantity change and remove
- Checkout form (name, phone, address, pincode, delivery date, notes)
- Payment choice: Online (Razorpay) or Cash on delivery / WhatsApp
- Order details sent to the shop WhatsApp automatically
- Payment signature verification on the backend

Folder layout:

```
ecommerce/
  README.md
  backend/
    server.js          -> replaces rose-corner-backend/server.js
    package.json       -> replaces rose-corner-backend/package.json
  frontend/
    CartContext.jsx    -> new, goes in src/
    cart.css           -> new, goes in src/
    Cart.jsx           -> new, goes in src/components/
    Shop.jsx           -> replaces src/components/Shop.jsx
    Header.jsx         -> replaces src/components/Header.jsx
    App.jsx            -> replaces src/App.jsx
```

## 1. Razorpay keys (only for online payment)

1. Create an account at razorpay.com.
2. Turn on Test mode and generate API keys (Settings > API Keys).
3. In Render, open the rose-corner-backend service > Environment and add:
   - RAZORPAY_KEY_ID = rzp_test_...
   - RAZORPAY_KEY_SECRET = ...
4. Save. Render redeploys automatically.

Without these keys, "Pay online" shows an error. Cash on delivery still works.

## 2. Backend (rose-corner-backend repo)

Routes added in server.js:
- GET  /api/payment/key      returns the public key id for checkout
- POST /api/payment/order    creates a Razorpay order for the cart total
- POST /api/payment/verify   checks the payment signature

Install and push:

```powershell
cd C:\Users\ELCOT\Downloads\rose-corner-react\rose-corner-backend
Copy-Item "$HOME\Downloads\server.js" . -Force
Copy-Item "$HOME\Downloads\package.json" . -Force
npm install
git add -A
git commit -m "Add payment routes"
git push
```

## 3. Frontend (rose-corner-react repo)

```powershell
cd C:\Users\ELCOT\Downloads\rose-corner-react\rose-corner-react
Copy-Item "$HOME\Downloads\CartContext.jsx" src\ -Force
Copy-Item "$HOME\Downloads\cart.css" src\ -Force
Copy-Item "$HOME\Downloads\Cart.jsx" src\components\ -Force
Copy-Item "$HOME\Downloads\Shop.jsx" src\components\ -Force
Copy-Item "$HOME\Downloads\Header.jsx" src\components\ -Force
Copy-Item "$HOME\Downloads\App.jsx" src\ -Force
npm run build
git add -A
git commit -m "Add cart and checkout"
git push
```

Vercel redeploys automatically. VITE_API_URL must already point to the Render backend.

## 4. Test checklist

1. Shop: click "Add to cart" on a product. Header cart count goes up.
2. Click the cart icon. Change quantity, remove an item, check the total.
3. Fill the form, choose "Cash on delivery", click "Place order on WhatsApp". A WhatsApp chat opens with the order text.
4. With keys set: choose "Pay online" and complete a test payment (Razorpay test card 4111 1111 1111 1111, any future expiry, any CVV). WhatsApp opens after success.

## Known limits (Phase 1)

- Prices are read from the frontend. Before going live, the backend must check prices from its own product list.
- Orders are sent to WhatsApp only. They are not saved to the Google Sheet yet.
- Mobile hamburger menu is not included yet.
- Privacy Policy, Terms, Refund and Shipping pages are not included yet. Razorpay live mode needs them.
- Live payments need Razorpay KYC, GSTIN and bank details.

## Next phase

- Mobile hamburger menu
- Legal pages (Privacy, Terms, Refund, Shipping)
- Save orders to Google Sheet
- Server-side price check
- Admin page for order status