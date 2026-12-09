function Logo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
      <svg width="34" height="34" viewBox="0 0 40 40" fill="none">
        <rect width="40" height="40" rx="12" fill="#D1FAE5" />
        <path
          d="M24.5 11.5C20.3 12.1 17 15.7 17 20C17 24.3 20.3 27.9 24.5 28.5C23.1 29.1 21.6 29.5 20 29.5C14.8 29.5 10.5 25.2 10.5 20C10.5 14.8 14.8 10.5 20 10.5C21.6 10.5 23.1 10.9 24.5 11.5Z"
          fill="#059669"
        />
        <circle cx="26.5" cy="17.5" r="2.2" fill="#059669" />
      </svg>
      <span style={{ fontSize: '22px', fontWeight: '800', color: '#0F172A' }}>
        Sahulat
      </span>
    </div>
  );
}

export default Logo;
