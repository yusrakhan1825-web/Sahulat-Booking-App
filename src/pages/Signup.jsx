import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Signup() {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('customer');
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setInfo('');
    setSubmitting(true);
    const { data, error } = await signUp(email, password, fullName, role);
    setSubmitting(false);
    if (error) setError(error.message);
    else if (data.session) navigate('/dashboard');
    else setInfo('Account ban gaya. Email check karein aur confirm karke login karein.');
  }

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h2>Create your account</h2>
        <input type="text" placeholder="Full name" value={fullName}
          onChange={(e) => setFullName(e.target.value)} required />
        <input type="email" placeholder="Email" value={email}
          onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password (kam az kam 6 characters)" value={password}
          onChange={(e) => setPassword(e.target.value)} minLength={6} required />
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="customer">Main service book karna chahta/chahti hoon (Customer)</option>
          <option value="provider">Main service deta/deti hoon (Provider)</option>
        </select>
        {error && <p className="error-msg">{error}</p>}
        {info && <p className="info-msg">{info}</p>}
        <button className="btn-sage" type="submit" disabled={submitting}>
          {submitting ? 'Creating...' : 'Sign Up'}
        </button>
        <p className="auth-switch">Pehle se account hai? <Link to="/login">Login</Link></p>
      </form>
    </div>
  );
}

export default Signup;