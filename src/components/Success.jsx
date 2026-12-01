import { useNavigate } from 'react-router-dom';
import FloatingLayer from './FloatingLayer.jsx';

const BLOOMS = ['🌹', '🌷', '🌸', '🌺', '🌹', '💐', '🌹', '🌷'];
const LINES = [
  'From April onwards, you have been making my life more beautiful.',
  'Thank you for being part of my happiness.',
  'Please continue staying with me and making every moment special.',
  'You are truly special to me! ❤️',
];

export default function Success({ name, onReset }) {
  const navigate = useNavigate();
  const playAgain = () => {
    onReset();
    navigate('/', { replace: true });
  };

  return (
    <main className="page bg-success-love">
      <FloatingLayer petals={30} hearts={20} />
      <div className="sparkles" aria-hidden="true">
        {Array.from({ length: 14 }, (_, i) => (
          <i key={i} style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 90}%`, animationDelay: `${i * 0.25}s` }}>✨</i>
        ))}
      </div>
      <div className="container position-relative z-2 d-flex flex-column align-items-center justify-content-center min-vh-100 py-4">
        <div className="bloom-row mb-3" aria-hidden="true">
          {BLOOMS.map((b, i) => <span key={i} className="bloom" style={{ animationDelay: `${i * 0.18}s` }}>{b}</span>)}
        </div>
        <div className="glass-card text-center col-12 col-md-9 col-lg-7 fade-up">
          <h1 className="script-title big">Yayyy! You Made My Day! ❤️🥰</h1>
          <p className="name-tag">{name}</p>
          {LINES.map((l, i) => (
            <p key={i} className="love-line" style={{ animationDelay: `${0.8 + i * 0.7}s` }}>{l}</p>
          ))}
          <p className="love-line forever" style={{ animationDelay: '3.8s' }}>Forever Yours! 🌹</p>
          <button className="btn btn-love btn-lg mt-3" onClick={playAgain}>Play Again ❤️</button>
        </div>
      </div>
    </main>
  );
}
