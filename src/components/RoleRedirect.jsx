import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function RoleRedirect() {
  const { session, profile, loading } = useAuth();
  if (loading) return <p className="page-msg">Loading...</p>;
  if (!session) return <Navigate to="/login" replace />;
  if (!profile) return <p className="page-msg">Loading your profile...</p>;
  return <Navigate to={`/${profile.role}`} replace />;
}

export default RoleRedirect;