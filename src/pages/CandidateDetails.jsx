import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCandidates } from '../hooks/useCandidates';
import ScoreGauge from '../components/ScoreGauge';
import SkillBadge from '../components/SkillBadge';
import Loader from '../components/Loader';
import { FaArrowLeft, FaDownload, FaEnvelope, FaPhone, FaBriefcase, FaGraduationCap, FaRobot } from 'react-icons/fa';

const CandidateDetails = () => {
  const { id } = useParams();
  const { candidates, loading } = useCandidates();

  if (loading) return <div className="h-[60vh] flex items-center justify-center"><Loader message="Loading Profile..." /></div>;

  const candidate = candidates.find(c => c.id === parseInt(id));

  if (!candidate) return <div className="p-8 text-center text-red-500">Candidate not found</div>;

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      <div className="flex justify-between items-center">
        <Link to="/results" className="text-gray-500 hover:text-primary transition-colors flex items-center gap-2 text-sm font-medium">
          <FaArrowLeft /> Back to Results
        </Link>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-gray-200 dark:border-dark-border text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-dark-bg transition-colors flex items-center gap-2 text-sm font-medium">
            <FaDownload /> Download Report
          </button>
          <button className="btn-primary">
            Schedule Interview
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="card p-6">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{candidate.name}</h1>
                <p className="text-lg text-primary font-medium mb-4">{candidate.role}</p>
                
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <span className="flex items-center gap-2"><FaEnvelope className="text-gray-400" /> {candidate.email}</span>
                  <span className="flex items-center gap-2"><FaPhone className="text-gray-400" /> {candidate.phone}</span>
                  <span className="flex items-center gap-2"><FaBriefcase className="text-gray-400" /> {candidate.experience}</span>
                  <span className="flex items-center gap-2"><FaGraduationCap className="text-gray-400" /> {candidate.education.split(',')[0]}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="card p-6 bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-900/10 dark:to-blue-900/10 border-indigo-100 dark:border-indigo-900/30">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <FaRobot className="text-indigo-500" /> AI Resume Summary
            </h3>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              {candidate.summary}
            </p>
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Experience Timeline</h3>
            <div className="relative border-l-2 border-gray-200 dark:border-gray-700 ml-3 space-y-8 pl-6">
              <div className="relative">
                <div className="absolute -left-[33px] top-1 w-4 h-4 rounded-full bg-primary ring-4 ring-white dark:ring-dark-card"></div>
                <h4 className="font-bold text-gray-900 dark:text-white">{candidate.role}</h4>
                <p className="text-sm text-primary font-medium">{candidate.company}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">2020 - Present</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Led the development of AI-driven features, improving system efficiency by 40%.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card p-6 flex flex-col items-center">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 w-full">ATS Match Score</h3>
            <ScoreGauge score={candidate.score} size={160} strokeWidth={12} />
            <div className="w-full mt-6 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500 dark:text-gray-400">Status</span>
                <span className="font-bold text-success">{candidate.status}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500 dark:text-gray-400">Rank</span>
                <span className="font-bold text-gray-900 dark:text-white">#{candidate.rank} out of 24</span>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Skills Analysis</h3>
            
            <div className="mb-4">
              <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Matching Skills</p>
              <div className="flex flex-wrap gap-2">
                {candidate.skills.map(skill => (
                  <SkillBadge key={skill} skill={skill} type="match" />
                ))}
              </div>
            </div>

            {candidate.missingSkills && candidate.missingSkills.length > 0 && (
              <div>
                <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Missing Skills</p>
                <div className="flex flex-wrap gap-2">
                  {candidate.missingSkills.map(skill => (
                    <SkillBadge key={skill} skill={skill} type="missing" />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateDetails;
