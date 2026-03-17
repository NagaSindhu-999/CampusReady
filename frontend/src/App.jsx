import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute, AdminRoute, GuestRoute } from './components/RouteGuards';

// Auth pages
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import { ForgotPasswordPage, ResetPasswordPage } from './pages/PasswordPages';

// Student pages
import DashboardPage from './pages/DashboardPage';
import MCQListPage from './pages/MCQListPage';
import MCQTestPage from './pages/MCQTestPage';
import CodingListPage from './pages/CodingListPage';
import CodingProblemPage from './pages/CodingProblemPage';
import ExperiencesPage from './pages/ExperiencesPage';
import SubmitExperiencePage from './pages/SubmitExperiencePage';
import FeedbackPage from './pages/FeedbackPage';

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminMCQPage from './pages/admin/AdminMCQPage';
import AdminCodingPage from './pages/admin/AdminCodingPage';
import AdminExperiencesPage from './pages/admin/AdminExperiencesPage';
import { AdminFeedbackPage, AdminUsersPage, AdminCategoriesPage } from './pages/admin/AdminMiscPages';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster
          position="top-right"
          containerStyle={{ zIndex: 9999 }}
          toastOptions={{
            style: {
              background: '#1e293b',
              color: '#e2e8f0',
              border: '1px solid rgba(99,102,241,0.2)',
              borderRadius: '10px',
              fontSize: '0.9rem',
              zIndex: 9999,
            },
            duration: 6000,
            success: { iconTheme: { primary: '#10b981', secondary: '#0f172a' } },
            error: {
              duration: 8000,
              iconTheme: { primary: '#ef4444', secondary: '#0f172a' },
            },
          }}
        />
        <Routes>
          {/* Public/Guest routes */}
          <Route path="/login" element={<GuestRoute><LoginPage /></GuestRoute>} />
          <Route path="/register" element={<GuestRoute><RegisterPage /></GuestRoute>} />
          <Route path="/forgot-password" element={<GuestRoute><ForgotPasswordPage /></GuestRoute>} />
          <Route path="/reset-password/:token" element={<GuestRoute><ResetPasswordPage /></GuestRoute>} />

          {/* Student routes */}
          <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
          <Route path="/mcq" element={<ProtectedRoute><MCQListPage /></ProtectedRoute>} />
          <Route path="/mcq/test" element={<ProtectedRoute><MCQTestPage /></ProtectedRoute>} />
          <Route path="/coding" element={<ProtectedRoute><CodingListPage /></ProtectedRoute>} />
          <Route path="/coding/:id" element={<ProtectedRoute><CodingProblemPage /></ProtectedRoute>} />
          <Route path="/experiences" element={<ProtectedRoute><ExperiencesPage /></ProtectedRoute>} />
          <Route path="/experiences/submit" element={<ProtectedRoute><SubmitExperiencePage /></ProtectedRoute>} />
          <Route path="/feedback" element={<ProtectedRoute><FeedbackPage /></ProtectedRoute>} />

          {/* Admin routes */}
          <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="/admin/mcq" element={<AdminRoute><AdminMCQPage /></AdminRoute>} />
          <Route path="/admin/coding" element={<AdminRoute><AdminCodingPage /></AdminRoute>} />
          <Route path="/admin/experiences" element={<AdminRoute><AdminExperiencesPage /></AdminRoute>} />
          <Route path="/admin/feedback" element={<AdminRoute><AdminFeedbackPage /></AdminRoute>} />
          <Route path="/admin/users" element={<AdminRoute><AdminUsersPage /></AdminRoute>} />
          <Route path="/admin/categories" element={<AdminRoute><AdminCategoriesPage /></AdminRoute>} />

          {/* Default redirect */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
