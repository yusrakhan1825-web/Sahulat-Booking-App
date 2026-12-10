function ProviderCard({ provider, onBook }) {
  const avatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(provider.full_name)}&background=A7D7C5&color=14532D&size=300`;

  return (
    <div className="provider-card">
      <img src={avatar} alt={provider.full_name} loading="lazy" />
      <div className="card-body">
        <div className="card-top">
          <h3>{provider.full_name}</h3>
        </div>
        <p className="card-meta">{provider.category} • {provider.area}</p>
        <div className="card-price">Rs. {provider.price_range}/hr</div>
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