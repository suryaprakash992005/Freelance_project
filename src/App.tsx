import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';

// Pages
import { LandingPage } from './pages/landing/LandingPage';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { ClientDashboard } from './pages/client/ClientDashboard';
import { FreelancerDashboard } from './pages/freelancer/FreelancerDashboard';
import { CreateProject } from './pages/client/CreateProject';
import { ProposalsPage } from './pages/client/ProposalsPage';
import { MyApplications } from './pages/freelancer/MyApplications';
import { ProjectListingPage } from './pages/projects/ProjectListingPage';
import { ProjectDetailPage } from './pages/projects/ProjectDetailPage';
import { DeliverablePage } from './pages/projects/DeliverablePage';
import { MessagingPage } from './pages/messaging/MessagingPage';
import { AnalyticsPage } from './pages/analytics/AnalyticsPage';
import { ProfilePage } from './pages/profile/ProfilePage';
import { SettingsPage } from './pages/settings/SettingsPage';

// Animated Route Wrapper
const AnimatedRoutes: React.FC = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Shared Dashboard Routes */}
        <Route path="/projects" element={<ProjectListingPage />} />
        <Route path="/projects/:id" element={<ProjectDetailPage />} />
        <Route path="/projects/:id/deliverables" element={<DeliverablePage />} />
        <Route path="/messages" element={<MessagingPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/profile/:id" element={<ProfilePage />} />
        <Route path="/profile/me" element={<ProfilePage />} />

        {/* Client Routes */}
        <Route path="/client/dashboard" element={<ClientDashboard />} />
        <Route path="/client/create-project" element={<CreateProject />} />
        <Route path="/client/proposals" element={<ProposalsPage />} />

        {/* Freelancer Routes */}
        <Route path="/freelancer/dashboard" element={<FreelancerDashboard />} />
        <Route path="/freelancer/applications" element={<MyApplications />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
};

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <AnimatedRoutes />
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
