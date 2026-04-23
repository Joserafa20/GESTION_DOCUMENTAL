import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { name: 'Bandeja de Entrada', icon: 'inbox', path: '/dashboard' },
    { name: 'Radicación', icon: 'edit_document', path: '/radicacion' },
    { name: 'Gestión Documental', icon: 'folder_managed', path: '/gestion' },
    { name: 'TRD/TVD', icon: 'account_tree', path: '/trd' },
    { name: 'Expedientes', icon: 'inventory_2', path: '/expedientes' },
    { name: 'Reportes', icon: 'analytics', path: '/reportes' },
  ];

  return (
    <nav className="bg-[#F8FAFC] dark:bg-slate-950 font-['Public_Sans'] text-sm font-medium fixed left-0 top-0 h-screen w-[280px] border-r border-r-[#E6E6E6] dark:border-slate-800 flex flex-col py-4 z-40 hidden md:flex">
      {/* Header */}
      <div className="px-6 pb-6 flex items-center gap-3">
        <img 
          alt="Escudo Municipal" 
          className="w-10 h-10 rounded-full object-cover border border-outline-variant" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9VI4gnHzbhXv6r0_fwFEDBVvzGcD7YB89boJehPIt8PnycYp_HXTWb3GvNubfCxQRB4kdIlAoABCdh65VQ6X5l4WIfKUjarNYW2LrznF-3de3Jt1uKP5Eunbs5xzVMIstoKxfsDM-oshm4FK4Nxhi4U3tWhhLQQI1gGUy29GoSKooK4v5YYC2nlT8MRr-qjA3f7LuYZDXbvsj-LB_rj2yXg_7b38hBhUKhphd5hxSpc-AoymPQe4lUEy8omYo7cZ4RxaaZRQrBkk" 
        />
        <div>
          <h2 className="font-h3 text-h3 font-black text-[#004884] dark:text-blue-400">Alcaldía Municipal</h2>
          <p className="font-label-sm text-label-sm text-on-surface-variant">Gestión Documental</p>
        </div>
      </div>

      {/* CTA */}
      <div className="px-4 mb-6">
        <button className="w-full bg-primary text-on-primary py-2 px-4 rounded-lg font-label-md text-label-md flex justify-center items-center gap-2 hover:bg-primary-container transition-colors shadow-sm">
          <span className="notranslate material-symbols-outlined w-6 h-6 flex items-center justify-center" style={{ fontVariationSettings: "'FILL' 1" }} translate="no">add</span>
          Nuevo Radicado
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex-1 overflow-y-auto">
        <ul className="flex flex-col gap-1">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 pl-2 pr-4 py-3 border-l-4 transition-all ${
                    isActive
                      ? 'text-[#004884] dark:text-blue-300 bg-white dark:bg-slate-900 border-[#004884] font-bold'
                      : 'text-slate-600 dark:text-slate-400 border-transparent hover:bg-slate-100 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <div className="w-6 h-6 flex items-center justify-center shrink-0">
                    <span className="notranslate material-symbols-outlined text-[22px]" translate="no">{item.icon}</span>
                  </div>
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Footer Tabs */}
      <div className="mt-auto border-t border-outline-variant pt-4 px-2">
        <ul className="flex flex-col gap-1">
          <li>
            <a className="flex items-center gap-3 pl-2 pr-4 py-2 text-slate-600 dark:text-slate-400 border-l-4 border-transparent group cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-all font-label-md text-label-md" href="#">
              <div className="w-6 h-6 flex items-center justify-center shrink-0">
                <span className="notranslate material-symbols-outlined" translate="no">help</span>
              </div>
              Ayuda
            </a>
          </li>
          <li>
            <Link to="/login" className="flex items-center gap-3 pl-2 pr-4 py-2 text-slate-600 dark:text-slate-400 border-l-4 border-transparent group cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-all font-label-md text-label-md">
              <div className="w-6 h-6 flex items-center justify-center shrink-0">
                <span className="notranslate material-symbols-outlined" translate="no">logout</span>
              </div>
              Cerrar Sesión
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Sidebar;
