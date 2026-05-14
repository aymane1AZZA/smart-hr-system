import { AnimatePresence, motion } from 'framer-motion';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { isAuthenticated } from './lib/auth';
import LayoutShell from './components/layout/LayoutShell';
import LoginPage from './pages/auth/LoginPage';
import DashboardPage from './pages/dashboard/DashboardPage';
import EmployeesPage from './pages/employees/EmployeesPage';
import DepartmentsPage from './pages/departments/DepartmentsPage';
import PositionsPage from './pages/positions/PositionsPage';
import ActivityLogsPage from './pages/logs/ActivityLogsPage';
import SessionLogsPage from './pages/logs/SessionLogsPage';
import MonitoringPage from './pages/monitoring/MonitoringPage';
import ServerPage from './pages/monitoring/ServerPage';
import ApiStudioPage from './pages/tools/ApiStudioPage';
import FormBuilderPage from './pages/tools/FormBuilderPage';
import NotFoundPage from './pages/NotFoundPage';

function ProtectedRoute({ children }: { children: JSX.Element }) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <LayoutShell>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={location.pathname}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -16 }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                      className="min-h-screen"
                    >
                      <Routes>
                        <Route path="dashboard" element={<DashboardPage />} />
                        <Route path="employees" element={<EmployeesPage />} />
                        <Route path="departments" element={<DepartmentsPage />} />
                        <Route path="positions" element={<PositionsPage />} />
                        <Route path="logs/activities" element={<ActivityLogsPage />} />
                        <Route path="logs/sessions" element={<SessionLogsPage />} />
                        <Route path="monitoring" element={<MonitoringPage />} />
                        <Route path="monitoring/server" element={<ServerPage />} />
                        <Route path="tools/api-studio" element={<ApiStudioPage />} />
                        <Route path="tools/form-builder" element={<FormBuilderPage />} />
                        <Route path="*" element={<NotFoundPage />} />
                      </Routes>
                    </motion.div>
                  </AnimatePresence>
                </LayoutShell>
              </ProtectedRoute>
            }
          />
        </Routes>
      </AnimatePresence>
    </div>
  );
}

export default App;
