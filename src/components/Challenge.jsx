import { useRef, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import FloatingLayer from './FloatingLayer.jsx';
import { saveResponse } from '../api.js';

const TEASES = ['Too slow! 😜', 'Nope! 🙈', 'Try again 😘', 'Catch me! 🏃‍♂️', 'Hehe 🤭', 'Almost! 😏'];
const MAX_DODGES = 7;

export default function Challenge({ name }) {
  const navigate = useNavigate();
  const yesRef = useRef(null);
  const noRef = useRef(null);
  const [pos, setPos] = useState(null);
  const [dodges, setDodges] = useState(0);
  const [label, setLabel] = useState('Not Now, Later 🙈');
  const [note, setNote] = useState('');

  const dodge = useCallback(() => {
    if (dodges >= MAX_DODGES || !noRef.current || !yesRef.current) return;
    const b = noRef.current.getBoundingClientRect();
    const y = yesRef.current.getBoundingClientRect();
    const pad = 12, w = b.width, h = b.height;
    const maxX = window.innerWidth - w - pad, maxY = window.innerHeight - h - pad;
    let x, yy, tries = 0;
    do {
      x = pad + Math.random() * Math.max(0, maxX - pad);
      yy = pad + Math.random() * Math.max(0, maxY - pad);
      tries++;
    } while (tries < 40 && x < y.right + 24 && x + w > y.left - 24 && yy < y.bottom + 24 && yy + h > y.top - 24);
    setPos({ x, y: yy });
    setDodges((d) => d + 1);
    setLabel(TEASES[Math.floor(Math.random() * TEASES.length)]);
  }, [dodges]);

  const onYes = () => {
    saveResponse(name, 'YES').catch(() => {});
    navigate('/success');
  };

  const onNo = () => {
    setNote('Awww, are you sure? 🥺 Look how cute the other button is 😘');
    saveResponse(name, 'NO').catch(() => {});
  };

  return (
    <main className="page bg-question">
      <FloatingLayer petals={22} hearts={14} />
      <div className="container position-relative z-2 d-flex align-items-center justify-content-center min-vh-100 py-4">
        <div className="glass-card text-center col-12 col-md-9 col-lg-6 fade-up">
          <p className="name-tag">{name}, 🌹</p>
          <h1 className="script-title big pulse-soft">Will You Kiss Me? 😘❤️</h1>
          <div className="btn-zone d-flex flex-column flex-sm-row align-items-center justify-content-center gap-3 mt-4">
            <button ref={yesRef} className="btn btn-love btn-lg yes-btn" onClick={onYes}>Yes, Now! ❤️</button>
            <button ref={noRef}
              className={`btn btn-outline-secondary btn-lg no-btn ${pos ? 'is-moving' : ''}`}
              style={pos ? { left: pos.x, top: pos.y } : undefined}
              onPointerEnter={dodge} onTouchStart={dodge} onFocus={dodge} onClick={onNo}>{label}</button>
          </div>
          {pos && <div className="no-placeholder" aria-hidden="true" />}
          {note && <p className="note mt-3">{note}</p>}
        </div>
      </div>
    </main>
  );
}
