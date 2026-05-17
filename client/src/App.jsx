import React, { useState } from 'react';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';

const MOCK_PRODUCTS = [
  { id: 1, name: 'Filter Udara Racing Vario 160', category: 'Maintenance', price: 185000, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWCEJFk0W5eLeXdTKSCYMkm68MfbvLvgybBQ&s' },
  { id: 2, name: 'Cover Radiator Carbon Premium New Aerox', category: 'Aksesoris', price: 245000, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQY5edR7YdvHFuyQMzHjukFKm5lyu56mY01Lg&s' },
  { id: 3, name: 'Helm KYT NX-Race Matte Black Edition', category: 'Apparel', price: 1650000, image: 'data:image/jpeg;base64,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' },
  { id: 4, name: 'Oli Motul 7100 4T 10W-40 Esters', category: 'Maintenance', price: 195000, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqsWZCL3ViCjS0q7wQoN5-gXHkHMQzlJhewA&s' },
  { id: 5, name: 'Sarung Tangan Alpinestars SMX-1 Air', category: 'Apparel', price: 850000, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0FL6u_5A3M3j2ftFi_lEvmTspn3DlhLyI1A&s' },
  { id: 6, name: 'Biled Aes Turbo', category: 'Aksesoris', price: 145000, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoA2uv25wrP0lSO7BfE2QzirHsVg6qDwfDXw&s' },
];

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [cart, setCart] = useState(0);

  const filteredProducts = MOCK_PRODUCTS.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Semua' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen">
      <Navbar cartCount={cart} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      {/* Hero Banner */}
      <header className="max-w-7xl mx-auto px-4 py-8">
        <div className="relative rounded-[2.5rem] bg-indigo-900 overflow-hidden min-h-[400px] flex items-center shadow-2xl shadow-indigo-200">
          <div className="absolute inset-0 opacity-40 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          <div className="relative z-10 p-10 md:p-20 max-w-2xl">
            <span className="inline-block px-4 py-1.5 bg-indigo-500 text-white text-xs font-black rounded-full mb-6 tracking-widest uppercase">
              Limited Edition
            </span>
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6 leading-[1.1]">
              Level Up Your <span className="text-indigo-400">Riding</span> Performance.
            </h2>
            <p className="text-indigo-200 text-lg mb-10 leading-relaxed">
              Temukan sparepart original dan aksesoris premium untuk memaksimalkan gaya dan performa motormu hari ini.
            </p>
            <button className="bg-white text-slate-900 px-10 py-4 rounded-2xl font-black hover:bg-indigo-400 hover:text-white transition-all transform hover:-translate-y-1 shadow-xl">
              Lihat Katalog
            </button>
          </div>
          {/* Background Decor */}
          <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-indigo-500 rounded-full blur-[120px] opacity-30"></div>
        </div>
      </header>

      {/* Category Tabs */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex flex-wrap justify-between items-end gap-6 mb-12">
          <div>
            <h3 className="text-3xl font-black text-slate-900 mb-2">Our Collection</h3>
            <div className="h-1.5 w-12 bg-indigo-600 rounded-full"></div>
          </div>
          
          <div className="flex bg-slate-100 p-1.5 rounded-[1.25rem] border border-slate-200 overflow-x-auto no-scrollbar">
            {['Semua', 'Maintenance', 'Aksesoris', 'Apparel'].map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-8 py-2.5 rounded-[1rem] text-sm font-bold transition-all duration-300 whitespace-nowrap ${
                  selectedCategory === cat ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={() => setCart(cart + 1)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-32 bg-white rounded-[3rem] border-2 border-dashed border-slate-200">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-slate-400 font-bold text-xl">Barang tidak ditemukan. Coba kata kunci lain!</p>
          </div>
        )}
      </div>

      <footer className="max-w-7xl mx-auto px-4 py-20 border-t border-slate-200 mt-20 text-center">
        <p className="text-slate-400 text-sm font-medium tracking-wide">
          © 2026 MOTO.GEAR — PRAKTIKUM FRONTEND DESIGN.
        </p>
      </footer>
    </div>
  );
}

export default App;