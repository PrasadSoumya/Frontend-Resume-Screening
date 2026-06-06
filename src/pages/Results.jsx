import React, { useState } from 'react';
import { useCandidates } from '../hooks/useCandidates';
import CandidateCard from '../components/CandidateCard';
import Loader from '../components/Loader';
import { FaFilter, FaSortAmountDown } from 'react-icons/fa';

const Results = () => {
  const { candidates, loading } = useCandidates();
  const [filter, setFilter] = useState('all');

  if (loading) return <div className="h-[60vh] flex items-center justify-center"><Loader message="Loading Screening Results..." /></div>;

  const filteredCandidates = candidates.filter(c => {
    if (filter === 'shortlisted') return c.score >= 80;
    if (filter === 'review') return c.score >= 60 && c.score < 80;
    if (filter === 'rejected') return c.score < 60;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Screening Results</h1>
          <p className="text-gray-500 dark:text-gray-400">Found {filteredCandidates.length} candidates matching the job description</p>
        </div>

        <div className="flex gap-3">
          <div className="flex items-center gap-2 bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border rounded-lg px-3 py-2">
            <FaFilter className="text-gray-400" />
            <select 
              className="bg-transparent border-none outline-none text-sm font-medium text-gray-700 dark:text-gray-300"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">All Candidates</option>
              <option value="shortlisted">Shortlisted (80+)</option>
              <option value="review">In Review (60-79)</option>
              <option value="rejected">Rejected (&lt;60)</option>
            </select>
          </div>

          <div className="flex items-center gap-2 bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border rounded-lg px-3 py-2">
            <FaSortAmountDown className="text-gray-400" />
            <select className="bg-transparent border-none outline-none text-sm font-medium text-gray-700 dark:text-gray-300">
              <option value="score_desc">Highest Score</option>
              <option value="score_asc">Lowest Score</option>
              <option value="exp_desc">Most Experience</option>
            </select>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {filteredCandidates.map((candidate, idx) => (
          <CandidateCard key={candidate.id} candidate={candidate} index={idx} />
        ))}
        {filteredCandidates.length === 0 && (
          <div className="text-center py-12 card">
            <p className="text-gray-500 dark:text-gray-400">No candidates match the selected filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Results;
