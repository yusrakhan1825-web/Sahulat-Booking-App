import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProviderCard from './components/ProviderCard';
import heroImg from './assets/hero.png';

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Temporary preview data (Agle step mein Supabase se aayega)
  const demoProviders = [
    { id: 1, full_name: 'Imran Ali', service_category: 'Electrician', area: 'Gulshan-e-Iqbal, Karachi', hourly_rate: 1200, rating: 4.9, image: heroImg },
    { id: 2, full_name: 'Kamran Khan', service_category: 'Plumber', area: 'DHA Phase 6, Karachi', hourly_rate: 1000, rating: 4.8, image: heroImg },
    { id: 3, full_name: 'Sara Ahmed', service_category: 'Home Nurse', area: 'North Nazimabad, Karachi', hourly_rate: 1500, rating: 5.0, image: heroImg },
    { id: 4, full_name: 'Bilal Raza', service_category: 'Tutoring', area: 'PECHS, Karachi', hourly_rate: 800, rating: 4.7, image: heroImg },
  ];

  const filteredProviders = selectedCategory === 'All'
    ? demoProviders
    : demoProviders.filter((p) => p.service_category === selectedCategory);

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <div>
              <Hero
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />
              <div className="section-container">
                <h2 className="section-title">Top-Rated Local Service Providers</h2>
                <div className="cards-grid">
                  {filteredProviders.map((provider) => (
                    <ProviderCard
                      key={provider.id}
                      provider={provider}
                      onBook={(p) => alert(`Booking selected for ${p.full_name} — Ab hum Supabase Auth + Modal lagayenge!`)}
                    />
                  ))}
                </div>
              </div>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
