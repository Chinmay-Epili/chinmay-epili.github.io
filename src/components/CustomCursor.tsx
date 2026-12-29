import { useEffect, useState } from 'react';
import { motion, useMotionValue } from 'framer-motion';

type CursorMode = 'arrow' | 'hand' | 'text';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('arrow');
  const [pressed, setPressed] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || reducedMotion) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (target?.closest('input[type="text"], input[type="email"], input[type="url"], input[type="search"], input:not([type]), textarea')) {
        setMode('text');
      } else if (target?.closest('a, button, select, [role="button"], [role="tab"], label')) {
        setMode('hand');
      } else {
        setMode('arrow');
      }
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown, { passive: true });
    window.addEventListener('mouseup', handleUp, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [cursorX, cursorY]);

  if (!enabled) return null;

  const hotspotOffset =
    mode === 'hand'
      ? { x: -13, y: -3 }
      : mode === 'text'
        ? { x: -12, y: -12 }
        : { x: -4, y: -3 };

  return (
    <div aria-hidden="true" className="print-hidden pointer-events-none fixed inset-0 z-[95]">
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.88 : 1,
          translateX: hotspotOffset.x,
          translateY: hotspotOffset.y,
        }}
        transition={{ duration: 0.08, ease: 'easeOut' }}
        className="fixed top-0 left-0 will-change-transform drop-shadow-[0_0_8px_rgba(34,211,238,0.65)]"
      >
        {mode === 'arrow' && (
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="ceArrowGrad" x1="3" y1="2" x2="22" y2="23" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0B1324" />
                <stop offset="1" stopColor="#16213A" />
              </linearGradient>
              <linearGradient id="ceArrowStroke" x1="3" y1="2" x2="22" y2="23" gradientUnits="userSpaceOnUse">
                <stop stopColor="#22D3EE" />
                <stop offset="1" stopColor="#A78BFA" />
              </linearGradient>
            </defs>
            <path
              d="M4.5 3.2L22.2 12.6C23.1 13.1 22.9 14.4 21.9 14.6L14.4 16.2L11.2 23.1C10.8 24 9.5 23.9 9.2 22.9L3.6 4.4C3.4 3.5 3.7 2.8 4.5 3.2Z"
              fill="url(#ceArrowGrad)"
              stroke="url(#ceArrowStroke)"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <circle cx="6.2" cy="5.8" r="1.4" fill="#67E8F9" />
          </svg>
        )}

        {mode === 'hand' && (
          <svg
            width="30"
            height="30"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="ceHandGrad" x1="7" y1="3" x2="25" y2="28" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0E172B" />
                <stop offset="1" stopColor="#1B1938" />
              </linearGradient>
              <linearGradient id="ceHandStroke" x1="6" y1="3" x2="26" y2="28" gradientUnits="userSpaceOnUse">
                <stop stopColor="#22D3EE" />
                <stop offset="1" stopColor="#A78BFA" />
              </linearGradient>
            </defs>
            <path
              d="M11.6 15.6V6.2C11.6 4.8 12.7 3.8 14 3.8C15.3 3.8 16.4 4.8 16.4 6.2V12.5H17.8C18.8 12.5 19.6 13.1 19.9 13.9C20.3 13.5 20.9 13.2 21.6 13.2C22.8 13.2 23.8 14.1 24 15.2C24.4 14.9 24.9 14.7 25.5 14.7C26.7 14.7 27.6 15.7 27.6 16.9V20.9C27.6 25.1 24.3 28.4 20.1 28.4H16.2C13.6 28.4 11.2 27.1 9.8 24.9L6.5 19.6C5.8 18.5 6.2 17.1 7.3 16.4C8.4 15.7 9.8 16.1 10.6 17.1L11.6 18.4V15.6Z"
              fill="url(#ceHandGrad)"
              stroke="url(#ceHandStroke)"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M16.4 12.5V16.8M20.2 13.9V17.4M24 15.2V18.1"
              stroke="#67E8F9"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeOpacity="0.65"
            />
          </svg>
        )}

        {mode === 'text' && (
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9 4H15M9 20H15M12 4V20"
              stroke="#22D3EE"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        )}
      </motion.div>
    </div>
  );
}
