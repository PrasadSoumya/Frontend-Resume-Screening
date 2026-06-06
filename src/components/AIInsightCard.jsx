import React from 'react';
import { motion } from 'framer-motion';
import { FaRobot, FaLightbulb, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';

const AIInsightCard = ({ title, recommendation, topCandidate, averageScore }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="card p-6 bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-gray-800 dark:to-gray-800 border-indigo-100 dark:border-gray-700 relative overflow-hidden"
    >
      <div className="absolute -right-4 -top-4 opacity-10">
        <FaRobot className="w-32 h-32 text-indigo-600" />
      </div>

      <div className="flex items-center gap-2 mb-6 relative z-10">
        <FaLightbulb className="text-warning text-xl" />
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">AI Insights Panel</h3>
      </div>

      <div className="space-y-4 relative z-10">
        <div className="flex justify-between items-center bg-white dark:bg-dark-bg p-3 rounded-lg shadow-sm">
          <span className="text-sm font-medium text-gray-600 dark:text-gray-300">Top Candidate</span>
          <span className="font-semibold text-primary">{topCandidate}</span>
        </div>

        <div className="flex justify-between items-center bg-white dark:bg-dark-bg p-3 rounded-lg shadow-sm">
          <span className="text-sm font-medium text-gray-600 dark:text-gray-300">Average Match</span>
          <span className="font-semibold text-gray-900 dark:text-white">{averageScore}%</span>
        </div>

        <div className="mt-4 p-4 bg-indigo-100/50 dark:bg-indigo-900/20 rounded-lg border border-indigo-200 dark:border-indigo-800">
          <div className="flex gap-3">
            {recommendation.isPositive ? (
              <FaCheckCircle className="text-success mt-1 flex-shrink-0" />
            ) : (
              <FaExclamationTriangle className="text-warning mt-1 flex-shrink-0" />
            )}
            <div>
              <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-1">Hiring Recommendation</h4>
              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{recommendation.text}</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AIInsightCard;
