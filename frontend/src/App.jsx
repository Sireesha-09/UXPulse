import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';

// Layouts & Guards
import { DashboardLayout } from './layouts/DashboardLayout';
import { ProtectedRoute } from './components/common/ProtectedRoute';

// Public Pages
import { Home } from './pages/public/Home';
import { About } from './pages/public/About';
import { Contact } from './pages/public/Contact';
import { Login } from './pages/public/Login';
import { Register } from './pages/public/Register';
import { ForgotPassword } from './pages/public/ForgotPassword';
import { ResetPassword } from './pages/public/ResetPassword';

// Admin Pages
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { ManageUsers } from './pages/admin/ManageUsers';
import { AllSubmissions } from './pages/admin/AllSubmissions';
import { ReportsMatrix } from './pages/admin/ReportsMatrix';

// Owner Pages
import { OwnerDashboard } from './pages/owner/OwnerDashboard';
import { SubmitApp } from './pages/owner/SubmitApp';
import { MyApps } from './pages/owner/MyApps';
import { Reports as OwnerReports } from './pages/owner/Reports';

// Evaluator Pages
import { EvaluatorDashboard } from './pages/evaluator/EvaluatorDashboard';
import { AssignedApps } from './pages/evaluator/AssignedApps';

// Shared Detail Pages
import { AppDetails } from './pages/AppDetails';

function App() {
  const { isAuthenticated, user } = useAuth();

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to={user?.role === 'admin' ? '/admin/dashboard' : user?.role === 'evaluator' ? '/evaluator/dashboard' : '/owner/dashboard'} replace />} />
        <Route path="/register" element={!isAuthenticated ? <Register /> : <Navigate to={user?.role === 'admin' ? '/admin/dashboard' : user?.role === 'evaluator' ? '/evaluator/dashboard' : '/owner/dashboard'} replace />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Admin Protected Dashboard Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<ManageUsers />} />
          <Route path="apps" element={<AllSubmissions />} />
          <Route path="reports" element={<ReportsMatrix />} />
          <Route path="apps/:id" element={<AppDetails />} />
        </Route>

        {/* App Owner Protected Dashboard Routes */}
        <Route
          path="/owner"
          element={
            <ProtectedRoute allowedRoles={['owner']}>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<OwnerDashboard />} />
          <Route path="submit-app" element={<SubmitApp />} />
          <Route path="my-apps" element={<MyApps />} />
          <Route path="reports" element={<OwnerReports />} />
          <Route path="apps/:id" element={<AppDetails />} />
        </Route>

        {/* UX Evaluator Protected Dashboard Routes */}
        <Route
          path="/evaluator"
          element={
            <ProtectedRoute allowedRoles={['evaluator']}>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<EvaluatorDashboard />} />
          <Route path="assigned-apps" element={<AssignedApps />} />
          <Route path="apps/:id" element={<AppDetails />} />
        </Route>

        {/* Fallback Catch-All */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
