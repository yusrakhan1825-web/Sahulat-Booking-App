function ProviderCard({ provider, onBook }) {
  return (
    <div className="provider-card">
      <img
        src={provider.image || `https://ui-avatars.com{provider.full_name}&background=A7D7C5&color=14532D&size=300`}
        alt={provider.full_name}
      />
      <div className="card-body">
        <div className="card-top">
          <h3>{provider.full_name}</h3>
          <span className="rating-badge">★ {provider.rating || 4.9}</span>
        </div>
        <p className="card-meta">{provider.service_category} • {provider.area}</p>
        <div className="card-price">Rs. {provider.hourly_rate}/hr</div>
        <button
          className="btn-sage"
          style={{ width: '100%' }}
          onClick={() => onBook(provider)}
        >
          Book Now
        </button>
      </div>
    </div>
  );
}

export default ProviderCard;
