import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import Hero from '../components/Hero';
import ProviderCard from '../components/ProviderCard';

function Home() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [areaQuery, setAreaQuery] = useState('');
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadProviders() {
      const { data, error } = await supabase
        .from('providers')
        .select('*')
        .eq('status', 'approved')
        .order('created_at', { ascending: false });
      if (error) setError(error.message);
      else setProviders(data);
      setLoading(false);
    }
    loadProviders();
  }, []);

  const filtered = providers.filter(
    (p) =>
      (selectedCategory === 'All' || p.category === selectedCategory) &&
      p.area.toLowerCase().includes(areaQuery.trim().toLowerCase())
  );

  return (
    <div>
      <Hero
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />
      <div className="section-container">
        <h2 className="section-title">Local Service Providers</h2>
        <input
          className="area-search"
          type="text"
          placeholder="Area se dhoondein (e.g. Gulshan)"
          value={areaQuery}
          onChange={(e) => setAreaQuery(e.target.value)}
        />
        {loading && <p>Loading providers...</p>}
        {error && <p className="error-msg">{error}</p>}
        {!loading && !error && filtered.length === 0 && (
          <p>Is category ya area mein abhi koi provider nahi mila.</p>
        )}
        <div className="cards-grid">
          {filtered.map((provider) => (
            <ProviderCard
              key={provider.id}
              provider={provider}
              onBook={(p) => alert(`Booking abhi banegi: ${p.full_name}`)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;