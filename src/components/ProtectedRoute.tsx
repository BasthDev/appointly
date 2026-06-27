import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from './LoadingSpinner';

interface Props {
  role: 'customer' | 'admin';
}

const ProtectedRoute: React.FC<Props> = ({ role }) => {
  const { user, loading, isAdmin } = useAuth();

  if (loading) return <LoadingSpinner fullPage text="Loading…" />;
  if (!user)   return <Navigate to="/login" replace />;

  // Wrong role → redirect to correct dashboard
  if (role === 'admin'    && !isAdmin) return <Navigate to="/customer/dashboard" replace />;
  if (role === 'customer' && isAdmin)  return <Navigate to="/admin/dashboard"    replace />;

  return <Outlet />;
};

export default ProtectedRoute;
