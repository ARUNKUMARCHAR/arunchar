import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FloatingLayer from './FloatingLayer.jsx';

export default function Welcome({ onName }) {
  const [value, setValue] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    const n = value.trim().replace(/\s+/g, ' ');
    if (n.length < 2) return setError('Please enter your name (at least 2 letters) 🌹');
    if (n.length > 30) return setError('That name is a bit too long 🙈');
    if (!/^[\p{L}][\p{L} .'-]*$/u.test(n)) return setError('Letters only, please 💕');
    onName(n);
    navigate('/question');
  };

  return (
    <main className="page bg-welcome">
      <FloatingLayer />
      <div className="container position-relative z-2 d-flex align-items-center justify-content-center min-vh-100 py-4">
        <div className="glass-card text-center col-12 col-sm-10 col-md-7 col-lg-5 fade-up">
          <h1 className="script-title">A Little Surprise For You ❤️</h1>
          <p className="lead-text">Hello, Beautiful! 🌹</p>
          <form onSubmit={submit} noValidate>
            <label htmlFor="name" className="form-label small text-muted">What's your lovely name?</label>
            <div className="input-group input-group-lg mb-2">
              <span className="input-group-text love-addon"><i className="bi bi-heart-fill" /></span>
              <input id="name" type="text" autoComplete="given-name" maxLength={30}
                className={`form-control love-input ${error ? 'is-invalid' : ''}`}
                placeholder="Enter your name" value={value}
                onChange={(e) => { setValue(e.target.value); setError(''); }} />
            </div>
            {error && <div className="text-danger small mb-2">{error}</div>}
            <button type="submit" className="btn btn-love btn-lg w-100 mt-2">Accept the Challenge ❤️</button>
          </form>
        </div>
      </div>
    </main>
  );
}
