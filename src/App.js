import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Songs from './pages/Songs';
import Notes from './pages/Notes';
import TunerPage from './pages/TunerPage';
import MetronomePage from './pages/MetronomePage';

function App() {
  return (
    <Router>
      <nav style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>
        <Link to="/">Home</Link> | <Link to="/songs">Canciones</Link> | <Link to="/notes">Notas</Link> | <Link to="/tuner">Afinador</Link> | <Link to="/metronome">Metrónomo</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/songs" element={<Songs />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/tuner" element={<TunerPage />} />
        <Route path="/metronome" element={<MetronomePage />} />
      </Routes>
    </Router>
  );
}

export default App;