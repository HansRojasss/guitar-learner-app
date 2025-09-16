import React from 'react';
import SongCard from '../components/SongCard';

export default function Songs() {
  const songs = [
    { title: 'Canción de ejemplo', difficulty: 'Fácil', capo: true }
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h2>Canciones</h2>
      {songs.map((song, index) => <SongCard key={index} song={song} />)}
    </div>
  );
}