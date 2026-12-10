import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function ProtectedRoute({ role, children }) {
  const { session, profile, loading } = useAuth();
  if (loading) return <p className="page-msg">Loading...</p>;
  if (!session) return <Navigate to="/login" replace />;
  if (!profile) return <p className="page-msg">Loading your profile...</p>;
  if (profile.role !== role) return <Navigate to="/dashboard" replace />;
  return children;
}

export default ProtectedRoute;