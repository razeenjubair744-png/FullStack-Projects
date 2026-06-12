import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Layers, Box, Settings } from 'lucide-react';
import { cn } from '../lib/utils';

const Sidebar: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const navLinkClass = (path: string) => 
    cn(
      "flex items-center gap-3 px-4 py-2 text-sm font-medium transition-colors border-l-4",
      isActive(path) 
        ? "border-aws-orange text-aws-blue dark:text-aws-orange bg-blue-50 dark:bg-slate-800/50" 
        : "border-transparent text-slate-700 dark:text-slate-400 hover:text-aws-text dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/50"
    );

  return (
    <aside className="w-64 flex-shrink-0 border-r border-aws-border dark:border-slate-700 bg-white dark:bg-slate-900 min-h-[calc(100vh-40px)]">
      <nav className="py-4 space-y-1">
        <Link to="/" className={navLinkClass('/')}>
          <LayoutDashboard size={18} />
          Dashboard
        </Link>
        <Link to="/categories" className={navLinkClass('/categories')}>
          <Layers size={18} />
          Categories
        </Link>
        <Link to="/items" className={navLinkClass('/items')}>
          <Box size={18} />
          Inventory Items
        </Link>
        <div className="pt-4 mt-4 border-t border-aws-border dark:border-slate-700">
          <Link to="/about" className={navLinkClass('/about')}>
            <Settings size={18} />
            Settings & About
          </Link>
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
