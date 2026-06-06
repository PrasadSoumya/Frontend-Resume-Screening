import React from 'react';
import { motion } from 'framer-motion';

const KPIcard = ({ title, value, percentage, icon: Icon, colorClass = 'text-primary', bgClass = 'bg-blue-50 dark:bg-blue-900/20' }) => {
  const isPositive = percentage > 0;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-6 flex flex-col justify-between"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{value}</h3>
        </div>
        <div className={`p-3 rounded-xl ${bgClass} ${colorClass}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
      
      <div className="mt-4 flex items-center">
        <span className={`text-sm font-semibold ${isPositive ? 'text-success' : 'text-error'}`}>
          {isPositive ? '+' : ''}{percentage}%
        </span>
        <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">vs last month</span>
      </div>
    </motion.div>
  );
};

export default KPIcard;
