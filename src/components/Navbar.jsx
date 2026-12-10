import { Link } from 'react-router-dom';
import Logo from './Logo';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { profile: user, signOut: onLogout } = useAuth();
  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" style={{ textDecoration: 'none' }}>
          <Logo />
        </Link>
        <ul className="nav-links">
          <li><Link to="/">Services</Link></li>
          <li><Link to="/signup">Become a Provider</Link></li>
        </ul>
      </div>

      <div className="nav-right">
        {user ? (
          <>
            <span style={{ fontSize: '14px', fontWeight: '600', color: '#475569' }}>
              Hi, {user.full_name} ({user.role})
            </span>
            <button className="btn-outline" onClick={onLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login"><button className="btn-outline">Login</button></Link>
            <Link to="/signup"><button className="btn-sage">Sign Up</button></Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
