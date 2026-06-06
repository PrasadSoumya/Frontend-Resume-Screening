import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaBriefcase, FaEnvelope, FaChevronRight } from 'react-icons/fa';
import ScoreGauge from './ScoreGauge';
import SkillBadge from './SkillBadge';
import { Link } from 'react-router-dom';

const CandidateCard = ({ candidate, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="card p-6 flex flex-col md:flex-row gap-6 hover:shadow-md transition-shadow group relative overflow-hidden"
    >
      <div className="flex-shrink-0 flex items-center justify-center">
        <ScoreGauge score={candidate.score} size={100} strokeWidth={8} />
      </div>

      <div className="flex-grow">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors">
              {candidate.name}
            </h3>
            <div className="flex items-center gap-4 mt-2 text-sm text-gray-600 dark:text-gray-400">
              <span className="flex items-center gap-1"><FaEnvelope /> {candidate.email}</span>
              <span className="flex items-center gap-1"><FaBriefcase /> {candidate.experience}</span>
              <span className="flex items-center gap-1"><FaGraduationCap /> {candidate.education}</span>
            </div>
          </div>
          <div className="hidden md:block">
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
              candidate.rank === 1 ? 'bg-yellow-100 text-yellow-800 border border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-500' : 
              'bg-gray-100 text-gray-600 border border-gray-200 dark:bg-gray-800 dark:text-gray-400'
            }`}>
              Rank #{candidate.rank}
            </span>
          </div>
        </div>

        <div className="mt-4">
          <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Matched Skills</p>
          <div className="flex flex-wrap gap-2">
            {candidate.skills.slice(0, 5).map(skill => (
              <SkillBadge key={skill} skill={skill} type="match" />
            ))}
            {candidate.skills.length > 5 && (
              <span className="text-xs text-gray-500 flex items-center">+{candidate.skills.length - 5} more</span>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-row md:flex-col justify-end gap-3 md:w-32 flex-shrink-0 mt-4 md:mt-0 border-t md:border-t-0 md:border-l border-gray-100 dark:border-dark-border pt-4 md:pt-0 md:pl-4">
        <Link to={`/candidate/${candidate.id}`} className="w-full">
          <button className="w-full btn-primary flex items-center justify-center gap-2">
            Details
          </button>
        </Link>
        <button className="w-full px-4 py-2 text-primary border border-primary rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors font-medium text-sm">
          Resume
        </button>
      </div>
    </motion.div>
  );
};

export default CandidateCard;
