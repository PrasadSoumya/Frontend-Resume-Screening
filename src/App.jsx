import React from 'react';
import { useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import AppRoutes from './routes/AppRoutes';

function App() {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login' || location.pathname === '/';

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-dark-bg font-sans transition-colors duration-200">
      {!isLoginPage && <Sidebar />}
      <div className="flex-1 flex flex-col overflow-hidden">
        {!isLoginPage && <Navbar />}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50/50 dark:bg-dark-bg/50 p-6">
          <AppRoutes />
        </main>
      </div>
    </div>
  );
}

export default App;
