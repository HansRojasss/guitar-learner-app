import React from 'react';

export default function SongCard({ song }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
      <h3>{song.title}</h3>
      <p>Dificultad: {song.difficulty}</p>
      <p>{song.capo ? 'Se necesita cejillo' : 'No se necesita cejillo'}</p>
    </div>
  );
}