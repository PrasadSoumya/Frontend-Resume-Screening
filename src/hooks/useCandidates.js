import { useState, useEffect } from 'react';
import { getCandidates } from '../services/api';

// Mock data as fallback for UI demonstration
const mockCandidates = [
  {
    id: 1,
    name: 'Alice Johnson',
    email: 'alice.j@example.com',
    phone: '+1 (555) 123-4567',
    experience: '5 Years',
    education: 'M.S. Computer Science, Stanford',
    score: 92,
    skills: ['React', 'Python', 'FastAPI', 'Machine Learning', 'AWS'],
    missingSkills: ['Docker'],
    status: 'Shortlisted',
    rank: 1,
    role: 'Senior Full Stack Engineer',
    company: 'TechCorp Inc.',
    summary: 'Highly experienced full-stack engineer with strong AI background. Excellent match for the Senior AI Engineer role.',
  },
  {
    id: 2,
    name: 'Bob Smith',
    email: 'bob.smith@example.com',
    phone: '+1 (555) 987-6543',
    experience: '3 Years',
    education: 'B.S. Software Engineering, MIT',
    score: 75,
    skills: ['Python', 'Django', 'React', 'MongoDB'],
    missingSkills: ['FastAPI', 'Machine Learning'],
    status: 'In Review',
    rank: 2,
    role: 'Software Developer',
    company: 'StartupX',
    summary: 'Solid web development skills, but lacks deep machine learning expertise required for the position.',
  },
  {
    id: 3,
    name: 'Charlie Davis',
    email: 'charlie.d@example.com',
    phone: '+1 (555) 456-7890',
    experience: '1 Year',
    education: 'B.A. Computer Science, UC Berkeley',
    score: 45,
    skills: ['HTML', 'CSS', 'JavaScript'],
    missingSkills: ['React', 'Python', 'FastAPI', 'Machine Learning'],
    status: 'Rejected',
    rank: 3,
    role: 'Junior Frontend Developer',
    company: 'WebDev Studio',
    summary: 'Junior candidate with basic frontend skills. Significant gap in required backend and AI technologies.',
  }
];

export const useCandidates = () => {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCandidates = async () => {
      try {
        setLoading(true);
        const response = await getCandidates();
        setCandidates(response.data);
      } catch (err) {
        console.warn('API fetch failed, using mock data:', err.message);
        setCandidates(mockCandidates);
      } finally {
        setLoading(false);
      }
    };

    fetchCandidates();
  }, []);

  return { candidates, loading, error };
};
