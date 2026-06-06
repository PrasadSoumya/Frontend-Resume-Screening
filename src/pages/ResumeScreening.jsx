import React, { useState } from 'react';
import { motion } from 'framer-motion';
import UploadCard from '../components/UploadCard';
import { FaPaste, FaRobot } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const ResumeScreening = () => {
  const [activeTab, setActiveTab] = useState('upload'); // 'upload' or 'paste'
  const [jobDescription, setJobDescription] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const navigate = useNavigate();

  const handleScreening = () => {
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      navigate('/results');
    }, 2500);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Intelligent Screening</h1>
        <p className="text-gray-500 dark:text-gray-400">Upload job description and resumes to start the AI matching process.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">1. Job Description</h2>
            <div className="flex bg-gray-100 dark:bg-dark-bg rounded-lg p-1">
              <button 
                onClick={() => setActiveTab('upload')}
                className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${activeTab === 'upload' ? 'bg-white dark:bg-dark-card shadow-sm text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}
              >
                Upload File
              </button>
              <button 
                onClick={() => setActiveTab('paste')}
                className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${activeTab === 'paste' ? 'bg-white dark:bg-dark-card shadow-sm text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}
              >
                Paste Text
              </button>
            </div>
          </div>

          {activeTab === 'upload' ? (
            <UploadCard 
              title="Upload Job Description" 
              description="Upload the JD in PDF format." 
              accept=".pdf" 
            />
          ) : (
            <div className="card p-6 h-full flex flex-col">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Paste Job Description</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Paste the full text of the job description below.</p>
              <textarea 
                className="input-field flex-grow min-h-[200px] resize-none"
                placeholder="e.g. We are looking for a Senior AI Engineer with experience in..."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
              ></textarea>
            </div>
          )}
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">2. Candidate Resumes</h2>
          <UploadCard 
            title="Upload Resumes" 
            description="Upload multiple candidate resumes for screening." 
            accept=".pdf" 
            multiple={true}
          />
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ delay: 0.2 }}
        className="mt-12 flex justify-center"
      >
        <button 
          onClick={handleScreening}
          disabled={isProcessing}
          className="btn-primary py-4 px-12 text-lg font-bold flex items-center gap-3 relative overflow-hidden group"
        >
          {isProcessing ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              Processing...
            </>
          ) : (
            <>
              <FaRobot className="text-xl" />
              Screen Candidates
            </>
          )}
          
          {/* Shine effect */}
          {!isProcessing && (
            <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"></div>
          )}
        </button>
      </motion.div>
    </div>
  );
};

export default ResumeScreening;
