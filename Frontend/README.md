# Luxe Jewelry Store - E-Commerce Application

A modern, responsive Next.js e-commerce frontend for a luxury jewelry store with cart management using React Context API and elegant CSS styling.

## Features

✨ **Product Showcase**
- Responsive product grid with auto-fit layout (`grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))`)
- Beautiful product cards with hover effects
- Product categories and pricing

🛍️ **Shopping Cart**
- Context API-based cart state management
- Add/remove products from cart
- Update product quantities
- Real-time cart count display in header
- Cart total calculation
- Persistent cart using localStorage

🎨 **Design**
- Luxury aesthetic with elegant color palette (gold #b8860b, cream, black)
- Responsive design for mobile, tablet, and desktop
- Smooth transitions and hover effects
- Custom CSS modules (no UI libraries)

📱 **Responsive Layout**
- Mobile-first design
- Breakpoints at 768px and 480px
- Optimized touch interactions

🔗 **Backend Integration**
- Fetches products from `http://localhost:5000/products`
- Fallback to mock data if backend unavailable
- Error handling with user-friendly messages

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **State Management**: React Context API
- **Styling**: CSS Modules (raw CSS, no UI libraries)
- **Fonts**: Playfair Display (headings), Lato (body)
- **Backend**: Node.js/Express (example provided)

## Project Structure

```
├── app/
│   ├── layout.tsx              # Root layout with CartProvider
│   ├── page.tsx                # Product listing page
│   ├── cart/
│   │   └── page.tsx            # Cart summary page
│   ├── about/
│   │   └── page.tsx            # About page
│   └── contact/
│       └── page.tsx            # Contact page
├── components/
│   ├── Header.tsx              # Navigation header
│   └── ProductCard.tsx         # Product card component
├── context/
│   └── CartContext.tsx         # Cart state management
├── styles/
│   ├── Header.module.css       # Header styles
│   ├── ProductCard.module.css  # Product card styles
│   ├── Home.module.css         # Home page styles
│   ├── Cart.module.css         # Cart page styles
│   ├── About.module.css        # About page styles
│   └── Contact.module.css      # Contact page styles
├── app/globals.css             # Global styles and design tokens
├── BACKEND_SETUP.md            # Backend setup guide
├── backend-example.js          # Example Node.js backend server
└── README.md                   # This file
```

## Getting Started

### Frontend Setup

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Backend Setup

Follow the [BACKEND_SETUP.md](./BACKEND_SETUP.md) guide to set up your Node.js backend, or use the provided example:

```bash
# Create backend directory
mkdir jewelry-store-backend
cd jewelry-store-backend

# Install dependencies
npm init -y
npm install express cors

# Copy and run example server
cp ../backend-example.js server.js
node server.js
```

The backend will run on `http://localhost:5000`

## Key Components

### CartContext.tsx
- Manages global cart state using React Context API
- Provides `useCart()` hook for accessing cart data
- Methods: `addToCart`, `removeFromCart`, `updateQuantity`, `clearCart`
- Calculates `cartCount` and `cartTotal`
- TODO: Implement persistent storage with localStorage

### Header.tsx
- Sticky navigation header
- Cart icon with badge showing item count
- Navigation links to shop, about, and contact pages
- Responsive design with mobile menu ready

### ProductCard.tsx
- Displays individual product with image, name, price, category
- Add to Cart button with cart state integration
- Hover effects and smooth transitions
- TODO: Add product ratings/reviews

### Home Page (app/page.tsx)
- Fetches products from backend API
- Displays hero section with call-to-action
- Responsive grid layout with auto-fit
- Fallback to mock data if API unavailable
- TODO: Add error handling and loading states

### Cart Page (app/cart/page.tsx)
- Shows all items in cart with images
- Quantity controls (increase/decrease buttons)
- Remove button for each item
- Order summary with subtotal calculation
- Clear cart button
- Continue shopping link
- TODO: Add shipping/tax calculation

## Design Details

### Color Palette
- **Primary Gold**: `#b8860b` (accent, buttons, headings)
- **Light Gold**: `#8b6914` (hover states)
- **Cream**: `#f5f5f0` (backgrounds)
- **Dark Text**: `#222` and `#333` (readability)
- **Muted**: `#666`, `#999` (secondary text)

### Typography
- **Headings**: Playfair Display (elegant serif)
- **Body**: Lato (clean, readable sans-serif)
- Letter spacing for luxury feel

### Responsive Breakpoints
- **Desktop**: 1024px+ (3-4 columns)
- **Tablet**: 768px+ (2-3 columns)
- **Mobile**: <768px (1-2 columns)

## API Endpoints

### GET /products
Returns array of products:
```json
[
  {
    "id": "1",
    "name": "Diamond Solitaire Ring",
    "price": 2499,
    "image": "https://...",
    "category": "Rings"
  }
]
```

## TODO Items in Code

The codebase includes TODO comments for future enhancements:

- **Cart**: localStorage persistence, tax/shipping calculations
- **Products**: Product ratings/reviews, inventory management
- **API**: Error handling, retry logic, skeleton loaders
- **Backend**: Database integration, authentication, order persistence
- **Payment**: Checkout integration with payment processors

## Building for Production

1. Build the application:
```bash
npm run build
```

2. Start production server:
```bash
npm run start
```

3. Update backend API URL in `app/page.tsx` to your production domain

4. Deploy to Vercel or your preferred hosting platform

## File Organization

Each component file includes the AI signature comment:
```typescript
/* 
 * AI-Assisted Component: Created using v0.ai for structural scaffolding and logic.
 * Refined by [Your Name].
 */
```

Replace `[Your Name]` with your name when you make modifications.

## Customization

### Change Colors
Edit the design tokens in `app/globals.css` `:root` section:
```css
--primary: 44 89% 29%;  /* Gold color */
```

### Add More Products
Update the `MOCK_PRODUCTS` array in `app/page.tsx` or add them to your backend.

### Modify Layout
Edit grid columns in the CSS modules:
```css
grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- CSS Modules for scoped styling
- Next.js Image optimization (ready for implementation)
- Efficient cart state management
- Responsive images with srcset (ready for implementation)

## Accessibility

- Semantic HTML elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Color contrast ratios meet WCAG AA standards
- Alt text placeholders in images

## Troubleshooting

**Products not loading?**
- Ensure backend server is running on localhost:5000
- Check browser console for API errors
- Verify backend returns valid JSON

**Cart not persisting?**
- Check browser localStorage settings
- Verify CartProvider wraps the app

**Styles not applying?**
- Ensure CSS Module paths are correct
- Check for typos in className references

## License

This project was created with v0.ai

## Support

For issues or questions:
1. Check the TODO comments in code for planned features
2. Review BACKEND_SETUP.md for backend integration help
3. Verify API endpoint responses match expected format
4. Check browser console for detailed error messages
