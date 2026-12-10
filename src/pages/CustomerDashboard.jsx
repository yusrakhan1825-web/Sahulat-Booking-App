import { useAuth } from '../context/AuthContext';

function CustomerDashboard() {
  const { profile } = useAuth();
  return (
    <div className="section-container">
      <h2 className="section-title">Customer Dashboard</h2>
      <p>Welcome, {profile.full_name}. Yahan aap ki bookings aayengi.</p>
    </div>
  );
}

export default CustomerDashboard;