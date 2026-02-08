# Jewelry Store Backend Setup

This guide will help you set up the Node.js backend server for the Luxe jewelry store frontend.

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Quick Start

### Option 1: Using the Provided Example Server

1. Create a new directory for your backend:
```bash
mkdir jewelry-store-backend
cd jewelry-store-backend
```

2. Initialize npm:
```bash
npm init -y
```

3. Install dependencies:
```bash
npm install express cors
```

4. Create a file named `server.js` and copy the contents from the `backend-example.js` file in this project.

5. Start the server:
```bash
node server.js
```

The server will run on `http://localhost:5000`

### Option 2: Using Express Boilerplate

1. Create a new Express app:
```bash
npx express-generator jewelry-store-api
cd jewelry-store-api
npm install
```

2. Create an endpoint `GET /products` that returns a JSON array of products. Example:
```javascript
app.get('/products', (req, res) => {
  const products = [
    {
      id: '1',
      name: 'Diamond Solitaire Ring',
      price: 2499,
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop',
      category: 'Rings',
    },
    // ... more products
  ];
  res.json(products);
});
```

## Required API Endpoint

### GET /products

Returns an array of products with the following structure:

```json
[
  {
    "id": "1",
    "name": "Product Name",
    "price": 1299,
    "image": "https://image-url.com/image.jpg",
    "category": "Category Name"
  }
]
```

## CORS Configuration

Make sure your backend includes CORS headers to allow requests from `http://localhost:3000` (your frontend):

```javascript
const cors = require('cors');
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
```

## Testing the Connection

1. Start your backend server (runs on port 5000)
2. Start your Next.js frontend (runs on port 3000)
3. Navigate to the home page
4. If products load from your backend, the connection is working!
5. If you see a warning message, make sure your backend server is running

## Troubleshooting

**Products not loading?**
- Ensure your backend server is running on `localhost:5000`
- Check browser console for CORS errors
- Verify the `/products` endpoint returns valid JSON

**CORS errors?**
- Add the CORS middleware to your Express app
- Ensure the origin is set to `http://localhost:3000`

**Port already in use?**
- Change the port in your server: `app.listen(5001)`
- Update the fetch URL in `app/page.tsx` to match the new port

## Production Deployment

When deploying to production:
1. Update the API URL in `app/page.tsx` from `localhost:5000` to your production API domain
2. Update CORS settings to allow your production frontend domain
3. Add environment variables for sensitive configuration
