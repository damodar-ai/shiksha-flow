import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import { ThemeProvider } from './context/ThemeContext';
import Sidebar from './components/Sidebar';
import ToastContainer from './components/ToastContainer';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import StudentDashboard from './pages/StudentDashboard';
import TimetablePage from './pages/TimetablePage';
import ApplyLeavePage from './pages/ApplyLeavePage';
import LeaveRequestsPage from './pages/LeaveRequestsPage';
import AvailabilityPage from './pages/AvailabilityPage';
import SubstitutionsPage from './pages/SubstitutionsPage';
import TeachersPage from './pages/TeachersPage';
import StudentsPage from './pages/StudentsPage';
import LabManagementPage from './pages/LabManagementPage';
import SubjectsPage from './pages/SubjectsPage';
import NotificationsPage from './pages/NotificationsPage';
import ManagementHub from './pages/ManagementHub';

function ProtectedLayout() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="flex min-h-screen" style={{ background: 'var(--bg-body)' }}>
      <Sidebar />
      <main className="flex-1 min-w-0 overflow-x-hidden">
        <Outlet />
      </main>
    </div>
  );
}

function DashboardRouter() {
  const { user } = useAuth();
  const role = user?.role?.toLowerCase();
  
  switch (role) {
    case 'admin': return <AdminDashboard />;
    case 'teacher': return <TeacherDashboard />;
    case 'student': return <StudentDashboard />;
    default: return <Navigate to="/login" replace />;
  }
}

function AppRoutes() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center" style={{ background: 'var(--bg-body)' }}>
        <div className="w-12 h-12 border-4 border-primary-100 border-t-primary-600 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <LoginPage />} />

      <Route element={<ProtectedLayout />}>
        <Route path="/dashboard" element={<DashboardRouter />} />
        <Route path="/timetable" element={<TimetablePage />} />
        <Route path="/my-schedule" element={<TimetablePage />} />
        <Route path="/apply-leave" element={<ApplyLeavePage />} />
        <Route path="/leave-requests" element={<LeaveRequestsPage />} />
        <Route path="/my-leaves" element={<LeaveRequestsPage />} />
        <Route path="/availability" element={<AvailabilityPage />} />
        <Route path="/substitutions" element={<SubstitutionsPage />} />
        <Route path="/teachers" element={<TeachersPage />} />
        <Route path="/students" element={<StudentsPage />} />
        <Route path="/labs" element={<LabManagementPage />} />
        <Route path="/subjects" element={<SubjectsPage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/management" element={<ManagementHub />} />
      </Route>

      <Route path="*" element={<Navigate to={user ? "/dashboard" : "/login"} replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <NotificationProvider>
            <ToastContainer />
            <AppRoutes />
          </NotificationProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
