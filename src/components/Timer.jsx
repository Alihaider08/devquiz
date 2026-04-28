import { useEffect, useRef } from 'react';

export default function Timer({ duration, onTimeout, key: timerKey }) {
  const ringRef = useRef(null);
  const circumference = 2 * Math.PI * 45; // r=45 → ~283

  useEffect(() => {
    if (!ringRef.current) return;

    // Reset animation
    ringRef.current.style.animation = 'none';
    // Force reflow
    ringRef.current.getBoundingClientRect();
    ringRef.current.style.animation = `timerShrink ${duration}s linear forwards`;

    const timeout = setTimeout(onTimeout, duration * 1000);
    return () => clearTimeout(timeout);
  }, [timerKey]);

  return (
    <div className="relative w-16 h-16 flex items-center justify-center">
      <svg width="64" height="64" viewBox="0 0 100 100">
        {/* Background ring */}
        <circle
          cx="50" cy="50" r="45"
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="6"
        />
        {/* Timer ring */}
        <circle
          ref={ringRef}
          cx="50" cy="50" r="45"
          fill="none"
          stroke="#63ffb4"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset="0"
          className="timer-ring"
          style={{
            animationDuration: `${duration}s`,
            animationName: 'timerShrink',
            animationTimingFunction: 'linear',
            animationFillMode: 'forwards',
          }}
        />
      </svg>
      <span
        className="absolute font-mono text-sm font-semibold"
        style={{ color: '#63ffb4' }}
      >
        {duration}s
      </span>
    </div>
  );
}
