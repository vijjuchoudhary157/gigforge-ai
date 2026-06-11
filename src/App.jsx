import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { DataProvider, useData } from './context/DataContext';

// Layout
import AppLayout from './components/layout/AppLayout';

// Public
import Landing from './pages/Landing';
import Auth from './pages/Auth';

// Shared
import Messages from './pages/Messages';

// Client Portal
import ClientDashboard from './pages/ClientDashboard';
import PostJobWorkflow from './pages/PostJobWorkflow';
import Candidates from './pages/Candidates';
import Contracts from './pages/Contracts';
import ClientSettings from './pages/ClientSettings';

// Freelancer Portal
import FreelancerDashboard from './pages/FreelancerDashboard';
import JobFeed from './pages/JobFeed';
import Workspace from './pages/Workspace';
import Earnings from './pages/Earnings';
import Profile from './pages/Profile';

const DashboardRouter = () => {
  const { user } = useData();
  return user.role === 'client' ? <ClientDashboard /> : <FreelancerDashboard />;
};

function App() {
  return (
    <DataProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/auth" element={<Auth />} />
          
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<DashboardRouter />} />
            <Route path="/messages" element={<Messages />} />
            
            {/* Client specific routes */}
            <Route path="/post-job" element={<PostJobWorkflow />} />
            <Route path="/candidates" element={<Candidates />} />
            <Route path="/contracts" element={<Contracts />} />
            <Route path="/settings" element={<ClientSettings />} />
            
            {/* Freelancer specific routes */}
            <Route path="/feed" element={<JobFeed />} />
            <Route path="/workspace" element={<Workspace />} />
            <Route path="/earnings" element={<Earnings />} />
            <Route path="/profile" element={<Profile />} />
            
            {/* Catch all redirect to dashboard */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </DataProvider>
  );
}

export default App;
