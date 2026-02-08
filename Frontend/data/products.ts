export interface ProductDetail {
  id: string
  name: string
  price: number
  image: string
  category: string
  description: string
  story: string
  materials: string[]
  sizes: string[]
  stones: string[]
  reviews: { name: string; rating: number; text: string }[]
}

export const productDetails: ProductDetail[] = [
  {
    id: '1',
    name: 'Gold Chain Necklace',
    price: 249.99,
    image:
      'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=900&h=1100&fit=crop',
    category: 'Necklaces',
    description:
      'A modern chain with a soft brushed finish, handcrafted to layer or stand alone.',
    story:
      'Inspired by vintage heirlooms, the Gold Chain Necklace is forged with oversized links that catch light from every angle. Each link is polished by hand for a warm glow.',
    materials: ['18k gold vermeil', 'Recycled sterling core', 'Hand-finished clasp'],
    sizes: ['16 in', '18 in', '20 in'],
    stones: ['None'],
    reviews: [
      { name: 'Aisha', rating: 5, text: 'Feels substantial and looks luxurious.' },
      { name: 'Meera', rating: 4, text: 'Perfect for layering with my daily chain.' },
    ],
  },
  {
    id: '2',
    name: 'Diamond Stud Earrings',
    price: 899.99,
    image:
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=900&h=1100&fit=crop',
    category: 'Earrings',
    description:
      'Classic round studs with crisp sparkle, set in a minimal four-prong basket.',
    story:
      'Our diamond studs are matched for clarity and brilliance, making them an everyday essential with heirloom sparkle.',
    materials: ['14k solid gold', 'Conflict-free diamonds', 'Secure screw backs'],
    sizes: ['0.5 ct', '0.75 ct', '1.0 ct'],
    stones: ['Diamond'],
    reviews: [
      { name: 'Rina', rating: 5, text: 'Bright, clean sparkle. Love the screw backs.' },
      { name: 'Tara', rating: 5, text: 'Exactly the size I wanted for daily wear.' },
    ],
  },
  {
    id: '3',
    name: 'Silver Cuff Bracelet',
    price: 129.99,
    image:
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=900&h=1100&fit=crop',
    category: 'Bracelets',
    description:
      'A sculpted cuff with soft curves and a mirror-polished edge.',
    story:
      'Designed for modern minimalists, the Silver Cuff Bracelet is lightweight yet bold, slipping on effortlessly for an instant statement.',
    materials: ['Sterling silver', 'Protective rhodium coat', 'Hand-burnished edge'],
    sizes: ['Small', 'Medium', 'Large'],
    stones: ['None'],
    reviews: [
      { name: 'Kavya', rating: 4, text: 'Very sleek and comfortable all day.' },
      { name: 'Nora', rating: 5, text: 'The finish is beautiful and reflective.' },
    ],
  },
  {
    id: '4',
    name: 'Pearl Drop Pendant',
    price: 349.99,
    image:
      'https://images.unsplash.com/photo-1518544887878-1b9e3d00f7d1?w=900&h=1100&fit=crop',
    category: 'Necklaces',
    description:
      'An elegant pendant with a luminous pearl suspended on a fine chain.',
    story:
      'The Pearl Drop Pendant pairs a soft luster with a whisper-thin chain for understated elegance that works from day to evening.',
    materials: ['Freshwater pearl', '14k gold fill', 'Polished pendant cap'],
    sizes: ['16 in', '18 in'],
    stones: ['Pearl'],
    reviews: [
      { name: 'Leah', rating: 5, text: 'So delicate and refined.' },
      { name: 'Sana', rating: 4, text: 'Pearl glow is stunning in daylight.' },
    ],
  },
  {
    id: '5',
    name: 'Emerald Halo Ring',
    price: 1899.99,
    image:
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=900&h=1100&fit=crop',
    category: 'Rings',
    description:
      'A vivid emerald center stone framed with a halo of micro diamonds.',
    story:
      'The Emerald Halo Ring is inspired by Art Deco geometry, combining bright green depth with crisp diamond accents for a bold yet classic silhouette.',
    materials: ['18k gold', 'Lab-grown emerald', 'Diamond halo'],
    sizes: ['5', '6', '7', '8'],
    stones: ['Emerald', 'Diamond'],
    reviews: [
      { name: 'Ina', rating: 5, text: 'Rich color and gorgeous sparkle.' },
      { name: 'Priya', rating: 5, text: 'Feels very premium and well-made.' },
    ],
  },
  {
    id: '6',
    name: 'Sapphire Studs',
    price: 1599.99,
    image:
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=900&h=1100&fit=crop',
    category: 'Earrings',
    description:
      'Deep blue sapphires with a luminous glow, set in minimalist gold.',
    story:
      'Our Sapphire Studs bring refined color into your daily edit. Each stone is selected for clarity and consistent hue.',
    materials: ['14k gold', 'Natural sapphire', 'Butterfly backs'],
    sizes: ['0.5 ct', '0.8 ct'],
    stones: ['Sapphire'],
    reviews: [
      { name: 'Divya', rating: 5, text: 'The blue is striking without being loud.' },
      { name: 'Zara', rating: 4, text: 'Love the color, wish it came in larger size.' },
    ],
  },
]

export const productDetailMap = new Map(productDetails.map((product) => [product.id, product]))
