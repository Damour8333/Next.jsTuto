import React, { useState } from 'react';

type Fragment = {
  id: number;
  x: number;
  y: number;
  content: string;
};

export default function InfiniteFieldPage() {
  // Exemples d’éléments plantés
  const [fragments] = useState<Fragment[]>([
    { id: 1, x: 50, y: 100, content: 'Image d’une forêt' },
    { id: 2, x: 300, y: 200, content: 'Fragment de texte poétique' },
    { id: 3, x: 150, y: 400, content: 'Son atmosphérique' },
  ]);

  return (
    <div
      style={{
        position: 'relative',
        width: '2000px',
        height: '2000px',
        background: '#e0f7fa',
        overflow: 'auto',
      }}
    >
      {fragments.map(frag => (
        <div
          key={frag.id}
          style={{
            position: 'absolute',
            left: frag.x,
            top: frag.y,
            padding: '0.5rem 1rem',
            background: '#fff',
            border: '1px solid #ccc',
            borderRadius: '4px',
          }}
        >
          {frag.content}
        </div>
      ))}
    </div>
  );
}
