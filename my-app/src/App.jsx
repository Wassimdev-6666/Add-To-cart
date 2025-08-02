

import Products from "./Products/Products";

export default function App() {
 
const productslist = [
  {
    id: 1,
    name: 'Laptop',
    image: "laptop.jpg",
    price: 1200,
    details: "Powerful laptop with 512GB SSD, 16GB RAM, and Full HD display. Perfect for work and entertainment.",
  },
  {
    id: 2,
    name: 'PC Gamer',
    image: "laptop2.jpg",
    price: 9500,
    details: "High-performance gaming PC with RTX graphics card and Intel i9 processor. Runs all modern games smoothly.",
  },
  {
    id: 3,
    name: 'Smart Tablet',
    image: "laptop3.jpg",
    price: 450,
    details: "Lightweight smart tablet with stylus pen support, ideal for note-taking, drawing, and media consumption.",
  },
  {
    id: 4,
    name: 'swatch',
    image: "laptop4.jpg",
    price: 1350,
    details: "Latest iPhone 16 Pro Max with 60MP camera, OLED screen, and ultra-fast processor.",
  },
];

  return (
    <div className="bg-zinc-950 w-full min-h-screen">
      <Products productslist={productslist}/>
    
    </div>
  );
}
