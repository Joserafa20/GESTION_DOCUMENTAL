import React from 'react';

const Header = () => {
  return (
    <header className="bg-white dark:bg-slate-900 font-['Public_Sans'] antialiased docked full-width border-b border-[#E6E6E6] dark:border-slate-800 flex justify-between items-center h-16 px-6 w-full sticky top-0 z-50">
      {/* Left: Search */}
      <div className="flex items-center flex-1">
        {/* Mobile Menu Button */}
        <button className="md:hidden mr-4 text-on-surface-variant hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors p-2 rounded-full">
          <span className="notranslate material-symbols-outlined" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe5d2;' }}></span>
        </button>
        <div className="relative w-full max-w-md hidden md:block">
          <span className="notranslate material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe8b6;' }}></span>
          <input 
            className="w-full pl-10 pr-4 py-2 bg-surface-container-low border border-outline-variant rounded-lg font-body-md text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-shadow" 
            placeholder="Buscar radicado, expediente..." 
            type="text"
          />
        </div>
      </div>

      {/* Right: Actions & Profile */}
      <div className="flex items-center gap-4">
        <button className="p-2 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors rounded-full relative">
          <span className="notranslate material-symbols-outlined" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe7f4;' }}></span>
          <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full"></span>
        </button>
        <button className="p-2 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors rounded-full">
          <span className="notranslate material-symbols-outlined" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe887;' }}></span>
        </button>
        <button className="p-2 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors rounded-full">
          <span className="notranslate material-symbols-outlined" translate="no" dangerouslySetInnerHTML={{ __html: '&#xe8b8;' }}></span>
        </button>
        <div className="h-8 w-px bg-outline-variant mx-2"></div>
        <img 
          alt="Usuario Administrativo" 
          className="w-8 h-8 rounded-full border border-outline-variant object-cover cursor-pointer hover:opacity-80 transition-opacity" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8pXqPJv_3q5Ci1QRYBXoiblTD9p-M-eIWmPuREjEYr1MJNrqbpuPtXzyZhAB9qEKhcxh8IlniYXQmF7XOI4FZnYXlDIUHs9405BfNPtsW3hwu1lvE2tYQ0vTRwIg0APp43aPxG2iTf9a9XxGrXGxSC0PfCQBDVwCaoaJ60hJM0U3jP2GmZW-KEqztW1rIf5HqNdP7ng3EkvNTjnPNRIjnTZZIpD1_TlMdlIeIyPT-X67AHNnvi73hPK-H1SHwz1SkJu-Pyt54DiY" 
        />
      </div>
    </header>
  );
};

export default Header;
