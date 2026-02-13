"use client";

import React, { useState, useEffect, useCallback, useRef } from 'react';

interface Particle {
  id: number;
  style: React.CSSProperties;
}

interface Blast {
  id: number;
  x: number;
  y: number;
}

const createParticleStyle = (): React.CSSProperties => {
  const angle = Math.random() * 2 * Math.PI;
  const radius = Math.random() * 100 + 50;
  const duration = Math.random() * 800 + 400; // 0.4s to 1.2s
  const delay = Math.random() * 100;
  const size = Math.random() * 16 + 8; // Adjusted for emoji size
  const finalX = Math.cos(angle) * radius;
  const finalY = Math.sin(angle) * radius;

  return {
    position: 'absolute',
    fontSize: `${size}px`,
    color: 'hsl(var(--primary))',
    textShadow: '0 0 8px hsl(var(--primary-hsl)), 0 0 15px hsl(var(--primary-hsl))',
    willChange: 'transform, opacity',
    transition: `transform ${duration}ms cubic-bezier(0.1, 1, 0.7, 1) ${delay}ms, opacity ${duration}ms ease-out ${delay}ms`,
    transform: 'scale(0.5)',
    opacity: 1,
    top: 0,
    left: 0,
    pointerEvents: 'none',
    // Custom properties to store final state for the animation trigger
    '--final-x': `${finalX}px`,
    '--final-y': `${finalY}px`,
  };
};

const BlastEffect = ({ x, y, onComplete }: { x: number; y: number; onComplete: () => void }) => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const particleData = Array.from({ length: 20 }, (_, id) => ({
      id,
      style: createParticleStyle(),
    }));

    setParticles(particleData);
    
    const animationTimeout = setTimeout(() => {
        setParticles(currentParticles => currentParticles.map(p => {
            const finalX = (p.style as any)['--final-x'];
            const finalY = (p.style as any)['--final-y'];
            return {
                ...p,
                style: {
                    ...p.style,
                    transform: `translate(${finalX}, ${finalY}) scale(0)`,
                    opacity: 0,
                }
            };
        }));
    }, 10);

    const removalTimeout = setTimeout(onComplete, 1500);

    return () => {
      clearTimeout(animationTimeout);
      clearTimeout(removalTimeout);
    };
  }, [onComplete]);

  return (
    <div style={{ position: 'fixed', top: y, left: x, zIndex: 9999 }}>
      {particles.map(({ id, style }) => (
        <div key={id} style={style}>
          ✨
        </div>
      ))}
    </div>
  );
};

export const ClickStarBlast = () => {
    const [blasts, setBlasts] = useState<Blast[]>([]);
    const blastIdCounter = useRef(0);

    const handleBlast = useCallback((e: MouseEvent) => {
        if ((e.target as HTMLElement).closest('button, a')) {
            return;
        }

        const newBlast: Blast = {
            id: blastIdCounter.current++,
            x: e.clientX,
            y: e.clientY,
        };
        setBlasts(current => [...current, newBlast]);
    }, []);

    useEffect(() => {
        document.addEventListener('click', handleBlast);
        return () => {
            document.removeEventListener('click', handleBlast);
        };
    }, [handleBlast]);

    const removeBlast = useCallback((id: number) => {
        setBlasts(current => current.filter(b => b.id !== id));
    }, []);

    return (
        <>
            {blasts.map(blast => (
                <BlastEffect key={blast.id} x={blast.x} y={blast.y} onComplete={() => removeBlast(blast.id)} />
            ))}
        </>
    );
};
