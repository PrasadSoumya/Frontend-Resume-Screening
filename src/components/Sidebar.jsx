import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaHome, FaFileAlt, FaUsers, FaChartPie, FaBalanceScale, FaCog, FaBrain } from 'react-icons/fa';

const Sidebar = () => {
  const menuItems = [
    { path: '/dashboard', name: 'Dashboard', icon: FaHome },
    { path: '/screening', name: 'Resume Screening', icon: FaFileAlt },
    { path: '/results', name: 'Candidates', icon: FaUsers },
    { path: '/comparison', name: 'Candidate Comparison', icon: FaBalanceScale },
    { path: '/analytics', name: 'Analytics', icon: FaChartPie },
    { path: '/settings', name: 'Settings', icon: FaCog },
  ];

  return (
    <aside className="w-64 h-screen bg-white dark:bg-dark-card border-r border-gray-100 dark:border-dark-border hidden md:flex flex-col sticky top-0 transition-colors duration-200">
      <div className="h-16 flex items-center px-6 border-b border-gray-100 dark:border-dark-border">
        <FaBrain className="w-8 h-8 text-primary mr-3" />
        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600">IntelliScreen</span>
      </div>
      
      <div className="flex-1 overflow-y-auto py-6 flex flex-col gap-2 px-4">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) => 
              `flex items-center px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive 
                  ? 'bg-primary/10 text-primary font-semibold dark:bg-primary/20' 
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-dark-bg hover:text-gray-900 dark:hover:text-white'
              }`
            }
          >
            <item.icon className="w-5 h-5 mr-3" />
            <span>{item.name}</span>
          </NavLink>
        ))}
      </div>
      
      <div className="p-4 border-t border-gray-100 dark:border-dark-border">
        <div className="flex items-center px-4 py-3 rounded-xl hover:bg-gray-50 dark:hover:bg-dark-bg cursor-pointer transition-colors text-gray-600 dark:text-gray-400">
          <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold mr-3">
            HR
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">HR Admin</p>
            <p className="text-xs">hr@company.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
