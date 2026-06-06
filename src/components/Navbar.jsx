import React from 'react';
import { FaSearch, FaBell, FaMoon, FaSun } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="h-16 bg-white dark:bg-dark-card border-b border-gray-100 dark:border-dark-border px-6 flex items-center justify-between sticky top-0 z-20 transition-colors duration-200">
      <div className="flex-1 max-w-2xl">
        <div className="relative">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search candidates, skills, or jobs..." 
            className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-dark-bg border border-transparent focus:border-primary/30 dark:focus:border-primary/50 focus:bg-white dark:focus:bg-dark-bg rounded-lg text-sm transition-all outline-none dark:text-white"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4 ml-4">
        <button 
          onClick={toggleTheme}
          className="p-2 text-gray-500 hover:text-primary dark:text-gray-400 dark:hover:text-primary rounded-full hover:bg-gray-100 dark:hover:bg-dark-bg transition-colors"
        >
          {theme === 'dark' ? <FaSun className="w-5 h-5" /> : <FaMoon className="w-5 h-5" />}
        </button>
        
        <button className="p-2 text-gray-500 hover:text-primary dark:text-gray-400 dark:hover:text-primary rounded-full hover:bg-gray-100 dark:hover:bg-dark-bg transition-colors relative">
          <FaBell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full border border-white dark:border-dark-card"></span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
