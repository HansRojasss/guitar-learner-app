import React from 'react';

export default function NotesLesson() {
  return (
    <div>
      <p>Ejemplo de nota:</p>
      <img src="/images/nota-do.png" alt="Nota Do" style={{ width: '100px' }} />
      <audio src="/audio/nota-do.mp3" controls />
    </div>
  );
}