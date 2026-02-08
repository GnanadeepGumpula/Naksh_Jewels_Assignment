import cors from "cors";
import express from "express";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:3000",
  })
);

// ── Products catalogue ──────────────────────────────────────────────
const products = [
  {
    id: "1",
    name: "Gold Chain Necklace",
    price: 249.99,
    image:
      "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=400&h=400&fit=crop",
    category: "Necklaces",
  },
  {
    id: "2",
    name: "Diamond Stud Earrings",
    price: 899.99,
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop",
    category: "Earrings",
  },
  {
    id: "3",
    name: "Silver Cuff Bracelet",
    price: 129.99,
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop",
    category: "Bracelets",
  },
  {
    id: "4",
    name: "Pearl Drop Pendant",
    price: 349.99,
    image:
      "https://images.unsplash.com/photo-1518544887878-1b9e3d00f7d1?w=400&h=400&fit=crop",
    category: "Necklaces",
  },
];

// ── Routes ──────────────────────────────────────────────────────────
app.get("/products", (_req, res) => {
  res.json(products);
});

app.post("/cart", (req, res) => {
  console.log("Cart payload:", req.body);
  res.json({ success: true, message: "Item added to cart" });
});

// ── Start ───────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
