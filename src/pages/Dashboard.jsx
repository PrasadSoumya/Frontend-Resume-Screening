import React from 'react';
import KPIcard from '../components/KPIcard';
import AIInsightCard from '../components/AIInsightCard';
import { FaUsers, FaCheckDouble, FaChartLine, FaTrophy, FaFilePdf } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const recentActivities = [
    { id: 1, name: 'Alice Johnson', score: 92, status: 'Shortlisted' },
    { id: 2, name: 'Bob Smith', score: 75, status: 'In Review' },
    { id: 3, name: 'Charlie Davis', score: 45, status: 'Rejected' },
  ];

  const recentJobs = [
    { id: 1, title: 'Senior AI Engineer', date: '2 hours ago' },
    { id: 2, title: 'Frontend Developer', date: '1 day ago' },
    { id: 3, title: 'Product Manager', date: '3 days ago' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h1>
        <button className="btn-primary">New Screening</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPIcard title="Total Candidates" value="1,248" percentage={12} icon={FaUsers} colorClass="text-blue-600" bgClass="bg-blue-100 dark:bg-blue-900/30" />
        <KPIcard title="Screened Candidates" value="856" percentage={8} icon={FaCheckDouble} colorClass="text-purple-600" bgClass="bg-purple-100 dark:bg-purple-900/30" />
        <KPIcard title="Average ATS Score" value="72%" percentage={-2} icon={FaChartLine} colorClass="text-yellow-600" bgClass="bg-yellow-100 dark:bg-yellow-900/30" />
        <KPIcard title="Shortlisted" value="145" percentage={24} icon={FaTrophy} colorClass="text-green-600" bgClass="bg-green-100 dark:bg-green-900/30" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <AIInsightCard 
            title="AI Insights Panel"
            topCandidate="Alice Johnson"
            averageScore={78}
            recommendation={{ isPositive: true, text: "Alice Johnson strongly matches the Senior AI Engineer role. Proceed to interview stage." }}
          />
          
          <div className="card p-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Recent Screening Activity</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="text-gray-500 dark:text-gray-400 border-b border-gray-100 dark:border-dark-border">
                    <th className="pb-3 font-medium">Candidate</th>
                    <th className="pb-3 font-medium">Score</th>
                    <th className="pb-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-dark-border">
                  {recentActivities.map((activity, idx) => (
                    <motion.tr 
                      key={activity.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="text-gray-700 dark:text-gray-300"
                    >
                      <td className="py-3 font-medium">{activity.name}</td>
                      <td className="py-3">
                        <span className={`font-bold ${activity.score >= 80 ? 'text-success' : activity.score >= 60 ? 'text-warning' : 'text-error'}`}>
                          {activity.score}%
                        </span>
                      </td>
                      <td className="py-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          activity.status === 'Shortlisted' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                          activity.status === 'In Review' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                          'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                        }`}>
                          {activity.status}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Recent Job Descriptions</h3>
          <div className="space-y-4">
            {recentJobs.map((job, idx) => (
              <motion.div 
                key={job.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-dark-bg transition-colors cursor-pointer border border-transparent hover:border-gray-200 dark:hover:border-dark-border"
              >
                <div className="p-2 bg-blue-50 dark:bg-blue-900/20 text-primary rounded-lg flex-shrink-0">
                  <FaFilePdf />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white">{job.title}</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Uploaded {job.date}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <button className="w-full mt-6 py-2 text-sm text-primary font-medium border border-gray-200 dark:border-dark-border rounded-lg hover:bg-gray-50 dark:hover:bg-dark-bg transition-colors">
            View All Jobs
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
