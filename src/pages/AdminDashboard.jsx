import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

function AdminDashboard() {
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function load() {
    const { data, error } = await supabase
      .from('providers')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) setError(error.message);
    else setProviders(data);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function setStatus(id, status) {
    setError('');
    const { error } = await supabase.from('providers').update({ status }).eq('id', id);
    if (error) setError(error.message);
    else load();
  }

  if (loading) return <p className="page-msg">Loading...</p>;

  return (
    <div className="section-container">
      <h2 className="section-title">Admin Dashboard: Providers</h2>
      {error && <p className="error-msg">{error}</p>}
      {providers.length === 0 && <p>Abhi koi provider nahi hai.</p>}
      <div className="dash-list">
        {providers.map((p) => (
          <div className="dash-card" key={p.id}>
            <p><strong>{p.full_name}</strong> • {p.category}</p>
            <p>{p.area} • Rs. {p.price_range}</p>
            <p>Status: <span className={`badge badge-${p.status}`}>{p.status}</span></p>
            <div className="dash-actions">
              {p.status !== 'approved' && (
                <button className="btn-sage" onClick={() => setStatus(p.id, 'approved')}>Approve</button>
              )}
              {p.status !== 'rejected' && (
                <button className="btn-outline" onClick={() => setStatus(p.id, 'rejected')}>Reject</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;