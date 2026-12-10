import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../context/AuthContext';
import { SERVICE_CATEGORIES } from '../constants';

function ProviderDashboard() {
  const { session, profile } = useAuth();
  const [provider, setProvider] = useState(null);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState(SERVICE_CATEGORIES[0]);
  const [area, setArea] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function loadProvider() {
      const { data, error } = await supabase
        .from('providers')
        .select('*')
        .eq('user_id', session.user.id)
        .maybeSingle();
      if (error) setError(error.message);
      setProvider(data);
      setLoading(false);
    }
    loadProvider();
  }, [session.user.id]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    const { data, error } = await supabase
      .from('providers')
      .insert({
        user_id: session.user.id,
        full_name: profile.full_name,
        category,
        area,
        price_range: priceRange,
        status: 'pending',
      })
      .select()
      .single();
    setSubmitting(false);
    if (error) setError(error.message);
    else setProvider(data);
  }

  if (loading) return <p className="page-msg">Loading...</p>;

  if (provider) {
    return (
      <div className="section-container">
        <h2 className="section-title">Provider Dashboard</h2>
        <div className="dash-card">
          <p><strong>{provider.full_name}</strong> • {provider.category}</p>
          <p>{provider.area} • Rs. {provider.price_range}</p>
          <p>Status: <span className={`badge badge-${provider.status}`}>{provider.status}</span></p>
          {provider.status === 'pending' && <p className="info-msg">Aap ki profile admin ke review mein hai.</p>}
          {provider.status === 'approved' && <p className="info-msg">Approved! Ab customers aap ko dekh sakte hain.</p>}
          {provider.status === 'rejected' && <p className="error-msg">Aap ki profile reject ho gayi hai.</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h2>Complete your provider profile</h2>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {SERVICE_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <input type="text" placeholder="Area (e.g. Gulshan-e-Iqbal)" value={area}
          onChange={(e) => setArea(e.target.value)} required />
        <input type="text" placeholder="Price range per hour (e.g. 1000-1500)" value={priceRange}
          onChange={(e) => setPriceRange(e.target.value)} required />
        {error && <p className="error-msg">{error}</p>}
        <button className="btn-sage" type="submit" disabled={submitting}>
          {submitting ? 'Submitting...' : 'Submit for approval'}
        </button>
      </form>
    </div>
  );
}

export default ProviderDashboard;