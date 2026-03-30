import { createBrowserRouter, Navigate } from 'react-router-dom';
import Login from '@/pages/Login';
import Dashboard from '@/pages/Dashboard';
import Transfer from '@/pages/Transfer';
import History from '@/pages/History';
import { useAuthStore } from '@/store/authStore';

const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  return !isAuthenticated ? children : <Navigate to="/dashboard" replace />;
};

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/dashboard" replace />
  },
  {
    path: '/login',
    element: <PublicRoute><Login /></PublicRoute>
  },
  {
    path: '/dashboard',
    element: <PrivateRoute><Dashboard /></PrivateRoute>
  },
  {
    path: '/transfer',
    element: <PrivateRoute><Transfer /></PrivateRoute>
  },
  {
    path: '/history',
    element: <PrivateRoute><History /></PrivateRoute>
  },
  {
    path: '*',
    element: <Navigate to="/dashboard" replace />
  }
]);
