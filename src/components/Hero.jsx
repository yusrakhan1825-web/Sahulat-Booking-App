import heroImg from '../assets/hero.png';
import heroVideo from '../assets/heroVideo.mp4'; // Apni video file ka exact naam likhein

function Hero({ selectedCategory, setSelectedCategory }) {
  const categories = [
    { name: 'All', icon: '🏠' },
    { name: 'Electrician', icon: '⚡' },
    { name: 'Plumber', icon: '🔧' },
    { name: 'Tutoring', icon: '📖' },
    { name: 'Home Nurse', icon: '❤️' },
    { name: 'Cleaning', icon: '✨' },
  ];

  return (
    <div className="hero-wrapper">
      <div className="hero-box">
        {/* Background Motion Video */}
        <video
          className="hero-video"
          src={heroVideo}
          autoPlay
          loop
          muted
          playsInline
        />

        <div className="hero-left">
          <h1>Everyday household services, solved. Book in Karachi.</h1>
          <p>Trusted, verified local professionals at your doorstep with live tracking.</p>

          <div className="category-pills">
            {categories.map((cat) => (
              <button
                key={cat.name}
                className={`pill-btn ${selectedCategory === cat.name ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.name)}
              >
                {cat.icon} {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* <div className="hero-right">
          <img src={heroImg} alt="Sahulat Services" />
        </div> */}
      </div>
    </div>
  );
}

export default Hero;
