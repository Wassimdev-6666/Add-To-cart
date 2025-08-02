import { useState } from "react";

export default function Products({ productslist }){
  const [cart, setCart] = useState([]);
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-zinc-950">  
    
      <header className="flex justify-between items-center px-10 py-10 bg-zinc-800 text-gray-100 shadow-md h-[12px]">
        <h1 className="text-3xl font-bold tracking-wide">🛍 App Store</h1>
        <div className="text-right">
          <p className="text-lg">
            🛒 Panier : <span className="font-bold">{cart.length}</span> articles
          </p>
          <p className="text-sm text-green-400 flex flex-col items-center mb-2">
            Total : {total.toFixed(2)} $
          </p>
        </div>
      </header>

      {/* Products Grid */}
      <main className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 w-[90%] mx-auto gap-8 text-center p-10">
        {productslist.map((el) => (
          <div
            key={el.id}
            className="w-[250px] bg-zinc-900 rounded-2xl shadow-lg text-white p-6 flex flex-col items-center hover:shadow-xl hover:scale-105 transition duration-300 ease-in-out"
          >
            <img
              src={el.image}
              alt={el.name}
              className="w-40 h-40 object-cover rounded-lg mb-4"
            />
            <h2 className="text-lg font-semibold mb-2 capitalize">{el.name}</h2>
            <p className="text-sm text-gray-400 mb-3 px-2">{el.details}</p>
            <p className="text-xl font-bold text-green-400 mb-4">{el.price} $</p>
            <button
              onClick={() => setCart([...cart, el])}
              className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded-full font-medium transition duration-200"
            >
              Ajouter au panier
            </button>
          </div>
        ))}
      </main>
    </div>
  );
}
