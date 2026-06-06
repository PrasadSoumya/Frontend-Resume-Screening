import React from 'react';
import { useCandidates } from '../hooks/useCandidates';
import SkillBadge from '../components/SkillBadge';
import Loader from '../components/Loader';

const Comparison = () => {
  const { candidates, loading } = useCandidates();

  if (loading) return <div className="h-[60vh] flex items-center justify-center"><Loader message="Loading Comparison Data..." /></div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Candidate Comparison</h1>
          <p className="text-gray-500 dark:text-gray-400">Compare top candidates side-by-side</p>
        </div>
        <button className="btn-primary">Add Candidate</button>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50 dark:bg-dark-bg border-b border-gray-100 dark:border-dark-border">
              <th className="p-4 font-semibold text-gray-700 dark:text-gray-300 min-w-[200px]">Candidate</th>
              <th className="p-4 font-semibold text-gray-700 dark:text-gray-300 w-32">ATS Score</th>
              <th className="p-4 font-semibold text-gray-700 dark:text-gray-300 min-w-[150px]">Experience</th>
              <th className="p-4 font-semibold text-gray-700 dark:text-gray-300 min-w-[250px]">Skills Match</th>
              <th className="p-4 font-semibold text-gray-700 dark:text-gray-300 min-w-[200px]">Education</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-dark-border">
            {candidates.map((candidate) => (
              <tr key={candidate.id} className={`hover:bg-gray-50/50 dark:hover:bg-dark-bg/50 transition-colors ${candidate.rank === 1 ? 'bg-blue-50/30 dark:bg-blue-900/10' : ''}`}>
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    {candidate.rank === 1 && (
                      <span className="w-2 h-8 bg-primary rounded-full" title="Top Pick"></span>
                    )}
                    <div>
                      <p className="font-bold text-gray-900 dark:text-white">{candidate.name}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Rank #{candidate.rank}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm bg-white dark:bg-dark-card border-2 shadow-sm" style={{ 
                      borderColor: candidate.score >= 80 ? '#10B981' : candidate.score >= 60 ? '#F59E0B' : '#EF4444',
                      color: candidate.score >= 80 ? '#10B981' : candidate.score >= 60 ? '#F59E0B' : '#EF4444'
                    }}>
                      {candidate.score}
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <span className="text-gray-700 dark:text-gray-300 font-medium">{candidate.experience}</span>
                </td>
                <td className="p-4">
                  <div className="flex flex-wrap gap-1">
                    {candidate.skills.slice(0, 3).map(skill => (
                      <SkillBadge key={skill} skill={skill} type="match" />
                    ))}
                    {candidate.skills.length > 3 && (
                      <span className="text-xs text-gray-500 ml-1">+{candidate.skills.length - 3}</span>
                    )}
                  </div>
                </td>
                <td className="p-4">
                  <span className="text-sm text-gray-600 dark:text-gray-400">{candidate.education}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Comparison;
