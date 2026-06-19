import { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAppSelector } from '../app/hooks';
import { clearAuthCookies, getAuthToken, isTokenExpired, removeAuthToken } from '../utils/security';

interface ProtectedRouteProps {
  children: ReactNode;
}

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const location = useLocation();
  const token = useAppSelector((state) => state.customer.token);
  const storedToken = getAuthToken();
  const expiredToken = storedToken ? isTokenExpired(storedToken) : false;

  if (expiredToken) {
    removeAuthToken();
    clearAuthCookies();
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  }

  if (!token && !storedToken) {
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};
