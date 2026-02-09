export interface Product {
  id: number;
  name: string;
  category: "Gold" | "Silver" | "Diamond";
  price: number;
  imageUrl: string;
  description: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Royal Gold Pendant",
    category: "Gold",
    price: 1250,
    imageUrl: "/images/gold-necklace.jpg",
    description: "An exquisite 18k gold pendant featuring intricate craftsmanship inspired by royal heritage. Perfect for evening wear and special occasions.",
  },
  {
    id: 2,
    name: "Sterling Silver Eternity Ring",
    category: "Silver",
    price: 450,
    imageUrl: "/images/silver-ring.jpg",
    description: "A timeless sterling silver band encrusted with fine cubic zirconia. A symbol of everlasting elegance and sophistication.",
  },
  {
    id: 3,
    name: "Diamond Solitaire Earrings",
    category: "Diamond",
    price: 3500,
    imageUrl: "/images/diamond-earrings.jpg",
    description: "Brilliant cut diamond stud earrings set in platinum. The ultimate statement of luxury and refined taste.",
  },
  {
    id: 4,
    name: "Golden Chain Choker",
    category: "Gold",
    price: 890,
    imageUrl: "https://images.unsplash.com/photo-1599643478518-17488fbbcd75?w=800&q=80",
    description: "A modern take on a classic design, this gold choker adds a touch of bold glamour to any outfit.",
  },
  {
    id: 5,
    name: "Silver Cuff Bracelet",
    category: "Silver",
    price: 320,
    imageUrl: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80",
    description: "Hand-polished sterling silver cuff with a minimalist geometric design. Sleek, contemporary, and versatile.",
  },
  {
    id: 6,
    name: "Diamond Halo Ring",
    category: "Diamond",
    price: 4200,
    imageUrl: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80",
    description: "A breathtaking center diamond surrounded by a halo of smaller paved diamonds. A piece that captures light from every angle.",
  },
];
