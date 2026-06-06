import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/Login';
import Dashboard from '../pages/Dashboard';
import ResumeScreening from '../pages/ResumeScreening';
import Results from '../pages/Results';
import CandidateDetails from '../pages/CandidateDetails';
import Comparison from '../pages/Comparison';
import Analytics from '../pages/Analytics';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/screening" element={<ResumeScreening />} />
      <Route path="/results" element={<Results />} />
      <Route path="/candidate/:id" element={<CandidateDetails />} />
      <Route path="/comparison" element={<Comparison />} />
      <Route path="/analytics" element={<Analytics />} />
      <Route path="/settings" element={<div className="p-8">Settings Page (Coming Soon)</div>} />
    </Routes>
  );
};

export default AppRoutes;
