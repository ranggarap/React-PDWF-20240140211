import React from 'react';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="group bg-white rounded-[2rem] overflow-hidden border border-slate-100 hover:shadow-[0_20px_50px_rgba(79,70,229,0.15)] transition-all duration-500">
      <div className="relative aspect-[4/5] overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[11px] font-black uppercase text-indigo-600 shadow-sm">
          {product.category}
        </span>
      </div>
      
      <div className="p-6">
        <h3 className="font-bold text-slate-800 text-lg mb-1 leading-tight min-h-[3.5rem] line-clamp-2">
          {product.name}
        </h3>
        <div className="flex justify-between items-center mt-4">
          <div>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Harga</p>
            <p className="text-indigo-600 font-black text-xl">
              Rp {product.price.toLocaleString('id-ID')}
            </p>
          </div>
          <button 
            onClick={onAddToCart}
            className="bg-slate-900 hover:bg-indigo-600 text-white p-3 rounded-2xl transition-all active:scale-90 shadow-lg shadow-slate-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;