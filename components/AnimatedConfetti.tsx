
import React, { useEffect, useState, useCallback } from 'react';

interface ConfettiParticle {
  id: number;
  x: number;
  y: number;
  rotation: number;
  scale: number;
  opacity: number;
  color: string;
  velocityY: number;
  rotationSpeed: number;
}

const colors = ['#f9a8d4', '#c084fc', '#818cf8', '#fcd34d', '#6ee7b7']; // Pinks, purples, gold, teal

const createParticle = (id: number): ConfettiParticle => ({
  id,
  x: Math.random() * 100, // vw
  y: -10 - Math.random() * 20, // Start above screen
  rotation: Math.random() * 360,
  scale: Math.random() * 0.5 + 0.5,
  opacity: 1,
  color: colors[Math.floor(Math.random() * colors.length)],
  velocityY: Math.random() * 2 + 2, // pixels per frame
  rotationSpeed: Math.random() * 10 - 5,
});

const AnimatedConfetti: React.FC = () => {
  const [particles, setParticles] = useState<ConfettiParticle[]>([]);

  useEffect(() => {
    const initialParticles = Array.from({ length: 100 }, (_, i) => createParticle(i));
    setParticles(initialParticles);
  }, []);

  const updateParticles = useCallback(() => {
    setParticles(prevParticles =>
      prevParticles
        .map(p => ({
          ...p,
          y: p.y + p.velocityY,
          rotation: p.rotation + p.rotationSpeed,
          opacity: p.y > 80 ? p.opacity - 0.02 : p.opacity, // Start fading near bottom
        }))
        .filter(p => p.y < 120 && p.opacity > 0) // Remove if off-screen or faded
    );
  }, []);

  useEffect(() => {
    let animationFrameId: number;
    const animate = () => {
      updateParticles();
      animationFrameId = requestAnimationFrame(animate);
    };
    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [updateParticles]);

  // Re-populate if all particles are gone (for continuous effect if desired, but here it's one burst)
  // useEffect(() => {
  //   if (particles.length === 0) {
  //     // Optionally re-trigger if desired for a continuous effect, not for this one-shot
  //   }
  // }, [particles.length]);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map(p => (
        <div
          key={p.id}
          className="absolute w-2 h-3 rounded-sm" // Simple rectangle confetti
          style={{
            backgroundColor: p.color,
            left: `${p.x}vw`,
            top: `${p.y}vh`,
            transform: `rotate(${p.rotation}deg) scale(${p.scale})`,
            opacity: p.opacity,
            transition: 'opacity 0.5s linear' // Smooth fade out for opacity
          }}
        />
      ))}
    </div>
  );
};

export default AnimatedConfetti;
