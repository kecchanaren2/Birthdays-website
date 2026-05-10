import { useEffect, useState } from 'react';

export function Confetti() {
  const [confetti, setConfetti] = useState([]);

  useEffect(() => {
    const colors = ['#FF69B4', '#FFB6C1', '#DDA0DD', '#87CEEB', '#FFD700', '#FF1493'];
    const pieces = [];

    for (let i = 0; i < 50; i++) {
      pieces.push({
        id: i,
        left: Math.random() * 100,
        animationDuration: 3 + Math.random() * 3,
        animationDelay: Math.random() * 2,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }

    setConfetti(pieces);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {confetti.map((piece) => (
        <div
          key={piece.id}
          className="absolute w-2 h-2 rounded-full animate-fall"
          style={{
            left: `${piece.left}%`,
            backgroundColor: piece.color,
            animationDuration: `${piece.animationDuration}s`,
            animationDelay: `${piece.animationDelay}s`,
            top: '-10px'
          }}
        />
      ))}
      <style>{`
        @keyframes fall {
          to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
        .animate-fall {
          animation: fall linear infinite;
        }
      `}</style>
    </div>
  );
}