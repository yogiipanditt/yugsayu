
import React from 'react';

const FLOWER_TYPES = [
  '🌸', '🌺', '🌹','❤️','💐','🥰', '🌷', '🌼', '🌻', '🥀', '💐'
];

const FlowerGarden: React.FC = () => {
  const flowers = Array.from({ length: 30 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 15}s`,
    duration: `${10 + Math.random() * 10}s`,
    size: `${15 + Math.random() * 25}px`,
    icon: FLOWER_TYPES[Math.floor(Math.random() * FLOWER_TYPES.length)],
  }));

  return (
    <div className="fixed inset-0 z-10 overflow-hidden pointer-events-none">
      {flowers.map((f) => (
        <div
          key={f.id}
          className="flower-particle"
          style={{
            left: f.left,
            top: '110vh',
            animationDelay: f.delay,
            animationDuration: f.duration,
            fontSize: f.size,
          }}
        >
          {f.icon}
        </div>
      ))}
    </div>
  );
};

export default FlowerGarden;
