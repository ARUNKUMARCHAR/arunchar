import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Welcome from './components/Welcome.jsx';
import Challenge from './components/Challenge.jsx';
import Success from './components/Success.jsx';

export default function App() {
  const [name, setName] = useState(() => sessionStorage.getItem('herName') || '');
  const save = (n) => { setName(n); sessionStorage.setItem('herName', n); };
  const reset = () => { setName(''); sessionStorage.removeItem('herName'); };

  return (
    <Routes>
      <Route path="/" element={<Welcome onName={save} />} />
      <Route path="/question" element={name ? <Challenge name={name} /> : <Navigate to="/" replace />} />
      <Route path="/success" element={name ? <Success name={name} onReset={reset} /> : <Navigate to="/" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
