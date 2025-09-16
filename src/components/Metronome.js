import React, { useState, useEffect } from 'react';

export default function Metronome() {
  const [bpm, setBpm] = useState(60);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    let timer;
    if (playing) {
      timer = setInterval(() => {
        console.log('tick');
      }, (60 / bpm) * 1000);
    }
    return () => clearInterval(timer);
  }, [playing, bpm]);

  return (
    <div>
      <p>BPM: {bpm}</p>
      <input type="range" min="40" max="200" value={bpm} onChange={e => setBpm(e.target.value)} />
      <button onClick={() => setPlaying(!playing)}>{playing ? 'Detener' : 'Iniciar'}</button>
    </div>
  );
}