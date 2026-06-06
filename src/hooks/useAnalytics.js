import { useState, useEffect } from 'react';
import { getAnalytics } from '../services/api';

const mockAnalytics = {
  scoreDistribution: [
    { range: '0-50', count: 1 },
    { range: '51-70', count: 0 },
    { range: '71-85', count: 1 },
    { range: '86-100', count: 1 },
  ],
  skillFrequency: [
    { skill: 'React', count: 3 },
    { skill: 'Python', count: 2 },
    { skill: 'FastAPI', count: 1 },
    { skill: 'MongoDB', count: 1 },
    { skill: 'Machine Learning', count: 1 },
  ],
  statusDistribution: [
    { name: 'Shortlisted', value: 1, color: '#10B981' },
    { name: 'In Review', value: 1, color: '#F59E0B' },
    { name: 'Rejected', value: 1, color: '#EF4444' },
  ],
  experienceDistribution: [
    { years: '1 Year', candidates: 1 },
    { years: '3 Years', candidates: 1 },
    { years: '5 Years', candidates: 1 },
  ]
};

export const useAnalytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true);
        const response = await getAnalytics();
        setAnalytics(response.data);
      } catch (err) {
        console.warn('API fetch failed, using mock data:', err.message);
        setAnalytics(mockAnalytics);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  return { analytics, loading, error };
};
