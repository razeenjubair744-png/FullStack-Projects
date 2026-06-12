import React from 'react';
import { Link } from 'react-router-dom';
import { Guitar, Search, User } from 'lucide-react';
import { useTheme } from '../context/ThemeProvider';

const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 bg-aws-navy text-white h-10 flex items-center justify-between px-4 border-b border-aws-navy-dark shadow-sm">
      <div className="flex items-center gap-6 h-full">
        <Link to="/" className="flex items-center gap-2 h-full hover:bg-aws-navy-dark px-2 transition-colors">
          <Guitar size={18} className="text-aws-orange" />
          <span className="text-sm font-bold tracking-tight">GearVault <span className="font-normal text-slate-300">Management Console</span></span>
        </Link>
      </div>

      <div className="flex-1 max-w-xl px-4 hidden sm:block">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-2 flex items-center pointer-events-none">
            <Search size={14} className="text-slate-400" />
          </div>
          <input 
            type="text" 
            placeholder="Search items, categories, or resources..." 
            className="w-full bg-slate-800 border border-slate-600 rounded-sm py-1 pl-8 pr-3 text-xs text-slate-200 placeholder-slate-400 focus:outline-none focus:border-aws-blue focus:bg-white focus:text-aws-text transition-colors"
          />
        </div>
      </div>

      <div className="flex items-center h-full">
        <button 
          onClick={toggleTheme}
          className="h-full px-3 text-xs font-medium hover:bg-aws-navy-dark transition-colors flex items-center gap-2 border-l border-slate-700"
        >
          {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
        </button>
        <div className="h-full px-3 text-xs font-medium hover:bg-aws-navy-dark transition-colors flex items-center gap-2 border-l border-slate-700 cursor-pointer">
          <User size={14} />
          admin@gearvault
        </div>
      </div>
    </header>
  );
};

export default Navbar;
