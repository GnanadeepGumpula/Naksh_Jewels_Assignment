# Quick Start Guide - Luxe Jewelry Store

Get the jewelry store running in 5 minutes.

## Step 1: Run the Frontend (Terminal 1)

```bash
npm install
npm run dev
```

Frontend will be available at: **http://localhost:3000**

## Step 2: Run the Backend (Terminal 2)

### Option A: Quick Start (Recommended for Testing)

```bash
cd jewelry-store-backend
npm init -y
npm install express cors
cp ../backend-example.js server.js
node server.js
```

Backend will run on: **http://localhost:5000**

### Option B: Use Mock Data Only

Skip the backend setup. The app will use mock product data automatically.

## Step 3: Open Your Browser

Navigate to: **http://localhost:3000**

You should see:
- ✅ Luxe header with navigation
- ✅ Hero section with title
- ✅ Product grid with 6+ products
- ✅ Working cart (top right)

## Test the Features

### Add to Cart
1. Click "Add to Cart" on any product
2. Watch the cart badge increment (top right)
3. Click the cart icon to view your items

### Manage Cart
1. Go to cart page
2. Use +/- buttons to adjust quantities
3. Click ✕ to remove items
4. See total update in real-time
5. Clear entire cart with "Clear Cart" button

### Navigate
- Click "Luxe" logo to go home
- Click "Shop" to view products
- Click "About" or "Contact" for info pages
- Cart persists when you navigate

## Troubleshooting

### "Can't find products" error?
The app will automatically use mock data. No backend needed for testing!

### Products loading but slow?
- Check backend server is running: `node server.js`
- Verify it's on port 5000: `curl http://localhost:3000/products`

### Cart not working?
- Check browser console for errors (F12)
- Verify JavaScript is enabled
- Try a different browser

### Port already in use?
Change port in `server.js`:
```javascript
app.listen(5001, () => {  // Change to 5001
```
Then update URL in `app/page.tsx`:
```typescript
const response = await fetch('http://localhost:5001/products')
```

## File Structure Reference

```
Frontend (Next.js):
- app/page.tsx          → Home page with products
- app/cart/page.tsx     → Shopping cart page
- components/           → React components
- styles/               → CSS modules
- context/CartContext   → State management

Backend (Optional):
- server.js or backend-example.js
- Serves products from http://localhost:5000/products
```

## Key Features to Try

- 🛍️ **Add Products** - Click any "Add to Cart" button
- 📦 **Cart Badge** - Shows number of items
- 🔢 **Quantity Control** - Adjust items with +/- buttons
- 🗑️ **Remove Items** - Click ✕ to remove products
- 💰 **Totals** - See real-time price calculations
- 📱 **Responsive** - Resize browser to see mobile layout
- 💾 **Persistence** - Refresh page, cart stays (mock data)

## Deploy to Vercel

```bash
git push              # Push to GitHub
# Visit https://vercel.com
# Click "Import Project"
# Select your repo
# Deploy!
```

## Need Help?

1. **Frontend issues?** → Check README.md
2. **Backend setup?** → Check BACKEND_SETUP.md
3. **Component code?** → Look for "TODO" comments in files
4. **Design changes?** → Edit `app/globals.css` or CSS modules in `styles/`

## What's Next?

After everything works:
- [ ] Customize product colors/fonts in `app/globals.css`
- [ ] Add your own products to `backend-example.js`
- [ ] Connect to a real database
- [ ] Add payment processing
- [ ] Deploy to production

---

**Happy shopping! 🎉**
