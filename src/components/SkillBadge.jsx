import React from 'react';

const SkillBadge = ({ skill, type = 'default' }) => {
  const getColors = () => {
    switch (type) {
      case 'missing':
        return 'bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800/50';
      case 'match':
        return 'bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800/50';
      default:
        return 'bg-blue-50 text-blue-700 border-blue-100 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800/50';
    }
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getColors()} inline-flex items-center transition-colors`}>
      {skill}
    </span>
  );
};

export default SkillBadge;
