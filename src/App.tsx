import { Suspense, lazy } from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import { Loader } from './components/common/Loader';
import { ProtectedRoute } from './routes/ProtectedRoute';

const Customer360Page = lazy(() => import('./features/customer360/pages/Customer360Page'));
const Customer360Dashboard = lazy(() => import('./features/customer360Dashboard/pages/Customer360Dashboard'));
const LoginPage = lazy(() => import('./features/auth/pages/LoginPage'));

function App() {
  return (
    <Suspense fallback={<Loader fullScreen />}>
      <Routes>
        <Route path="/" element={<Navigate to="/customer-search" replace />} />
        <Route path="/auth/login" element={<LoginPage />} />
        <Route
          path="/customer-search"
          element={
            <ProtectedRoute>
              <Customer360Page />
            </ProtectedRoute>
          }
        />
        <Route
          path="/customer-dashboard"
          element={
            <ProtectedRoute>
              <Customer360Dashboard />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/customer-search" replace />} />
      </Routes>
    </Suspense>
  );
}

export default App;
