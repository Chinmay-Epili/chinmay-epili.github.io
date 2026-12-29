import { type ReactNode, useEffect, useRef, useState } from 'react';

interface SpotlightTiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glowColor?: string;
  glowOpacity?: number;
  disabled?: boolean;
}

export function SpotlightTiltCard({
  children,
  className = '',
  maxTilt = 4.5,
  glowColor = 'rgba(0, 229, 255, 0.14)',
  glowOpacity = 1,
  disabled = false,
}: SpotlightTiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [canTilt, setCanTilt] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [transform, setTransform] = useState('');
  const [spot, setSpot] = useState({ x: 50, y: 50 });

  useEffect(() => {
    if (disabled || typeof window === 'undefined') {
      setCanTilt(false);
      return;
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const fine = window.matchMedia('(pointer: fine)');
    const update = () => setCanTilt(fine.matches && !reduced.matches);
    update();
    reduced.addEventListener('change', update);
    fine.addEventListener('change', update);
    return () => {
      reduced.removeEventListener('change', update);
      fine.removeEventListener('change', update);
    };
  }, [disabled]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canTilt || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const clampedX = Math.max(0, Math.min(1, px));
    const clampedY = Math.max(0, Math.min(1, py));
    const rotateY = (clampedX - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - clampedY) * maxTilt * 2;

    setSpot({ x: clampedX * 100, y: clampedY * 100 });
    setTransform(
      `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(0)`,
    );
  };

  const handlePointerEnter = () => {
    if (!canTilt) return;
    setIsHovered(true);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    setTransform('');
  };

  return (
    <div
      ref={ref}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        canTilt
          ? {
              transform: transform || 'perspective(900px) rotateX(0deg) rotateY(0deg)',
              transition: isHovered
                ? 'transform 140ms cubic-bezier(0.22, 1, 0.36, 1)'
                : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
              transformStyle: 'preserve-3d',
            }
          : undefined
      }
      className={`relative will-change-transform ${className}`}
    >
      {canTilt && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-20"
          style={{
            opacity: isHovered ? glowOpacity : 0,
            background: `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, ${glowColor}, rgba(139, 92, 246, 0.08) 38%, transparent 70%)`,
          }}
        />
      )}
      {children}
    </div>
  );
}
