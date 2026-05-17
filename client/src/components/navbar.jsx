import React from 'react';

const Navbar = ({ cartCount, searchTerm, setSearchTerm }) => {
  return (
    <nav className="bg-white/70 backdrop-blur-xl sticky top-0 z-50 border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <span className="text-2xl font-black tracking-tighter bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">
              MOTO.GEAR
            </span>
          </div>

          {/* Desktop Search */}
          <div className="hidden sm:flex flex-1 justify-center px-8">
            <div className="relative w-full max-w-md">
              <input 
                type="text"
                placeholder="Cari sparepart atau apparel..."
                className="w-full bg-slate-100/80 border-transparent focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 rounded-2xl px-5 py-2.5 text-sm transition-all outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-5">
            <button className="text-sm font-bold text-slate-600 hover:text-indigo-600 transition hidden md:block">
              Tentang Kami
            </button>
            <div className="relative cursor-pointer group p-2 hover:bg-slate-100 rounded-full transition">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-700 group-hover:text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <span className="absolute top-1 right-1 bg-indigo-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full ring-2 ring-white">
                {cartCount}
              </span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;