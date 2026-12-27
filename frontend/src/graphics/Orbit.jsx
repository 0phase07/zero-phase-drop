// Thin orbital ellipse with travelling dot (SMIL motion; static when reduced motion).
export function Orbit({ className = "", color = "currentColor", dot = "#08080A", rotate = -12, dur = 14, rx = 480, ry = 120 }) {
  const d = `M ${500 - rx} 150 a ${rx} ${ry} 0 1 0 ${rx * 2} 0 a ${rx} ${ry} 0 1 0 ${-rx * 2} 0`;
  return (
    <svg viewBox="0 0 1000 300" className={className} fill="none" aria-hidden="true" style={{ transform: `rotate(${rotate}deg)` }}>
      <path d={d} stroke={color} strokeWidth="1" vectorEffect="non-scaling-stroke" />
      <circle r="9" fill={dot}>
        <animateMotion dur={`${dur}s`} repeatCount="indefinite" path={d} />
      </circle>
    </svg>
  );
}

export function Crosshair({ className = "", color = "currentColor" }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path d="M20 0 V40 M0 20 H40" stroke={color} strokeWidth="1" vectorEffect="non-scaling-stroke" />
      <circle cx="20" cy="20" r="7" stroke={color} fill="none" strokeWidth="1" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
