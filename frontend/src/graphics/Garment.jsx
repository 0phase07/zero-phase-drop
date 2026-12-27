const P = {
  tee: ["M60 32 L84 22 Q100 36 116 22 L140 32 L176 62 L156 86 L140 74 L141 192 L59 192 L60 74 L44 86 L24 62 Z", "M84 22 Q100 44 116 22"],
  hoodie: ["M62 50 L82 38 Q100 52 118 38 L138 50 L166 120 L172 178 L154 180 L146 112 L145 196 L55 196 L54 112 L46 180 L28 178 L34 120 Z", "M82 38 Q76 10 100 8 Q124 10 118 38 Q100 52 82 38 Z", "M72 142 H128 L134 170 H66 Z", "M94 50 L92 82 M106 50 L108 82", "M55 186 H145"],
  crew: ["M62 46 L84 36 Q100 46 116 36 L138 46 L166 120 L172 178 L154 180 L146 112 L145 196 L55 196 L54 112 L46 180 L28 178 L34 120 Z", "M84 36 Q100 54 116 36", "M55 186 H145 M30 168 L48 170 M152 170 L170 168"],
  jacket: ["M62 44 L84 30 L100 40 L116 30 L138 44 L166 118 L172 178 L154 180 L146 112 L145 198 L55 198 L54 112 L46 180 L28 178 L34 118 Z", "M100 40 V198", "M84 30 L78 14 H122 L116 30", "M64 120 H86 M114 120 H136", "M55 186 H145"],
  pants: ["M60 18 H140 L152 202 H112 L100 74 L88 202 H48 Z", "M60 32 H140", "M66 60 Q76 70 90 62 M134 60 Q124 70 110 62", "M52 140 H78 M122 140 H148"],
  shorts: ["M56 52 H144 L156 146 H110 L100 96 L90 146 H44 Z", "M56 66 H144", "M66 90 Q76 100 90 92 M134 90 Q124 100 110 92"],
  cap: ["M48 122 Q50 62 100 58 Q150 62 152 122 Z", "M48 122 Q100 134 170 120 Q184 132 160 140 Q100 150 46 130 Z", "M100 58 V122 M74 66 Q80 96 78 124 M126 66 Q120 96 122 124", "M97 56 h6 v4 h-6 z"],
  bag: ["M52 82 H148 L156 196 H44 Z", "M78 82 Q78 36 100 36 Q122 36 122 82", "M44 180 H156"],
};

const TONES = {
  cobalt: { bg: "#3170F5", stroke: "#FFFFFF", text: "rgba(255,255,255,.85)", dot: "rgba(255,255,255,.28)" },
  ink: { bg: "#111115", stroke: "#FFFFFF", text: "rgba(255,255,255,.75)", dot: "rgba(49,112,245,.55)" },
  silver: { bg: "#C9CCD3", stroke: "#08080A", text: "rgba(8,8,10,.7)", dot: "rgba(8,8,10,.22)" },
  paper: { bg: "#F2F1EC", stroke: "#3170F5", text: "rgba(8,8,10,.6)", dot: "rgba(49,112,245,.3)" },
};
export const tone = (t) => TONES[t] || TONES.ink;

export function Garment({ type = "tee", color = "#fff", back = false, className = "", strokeWidth = 1.2 }) {
  const paths = P[type] || P.tee;
  return (
    <svg viewBox="0 0 200 210" className={className} fill="none" aria-hidden="true" style={back ? { transform: "scaleX(-1)" } : undefined}>
      {paths.map((d, i) => (
        <path key={i} d={d} stroke={color} strokeWidth={strokeWidth} vectorEffect="non-scaling-stroke" strokeLinejoin="round" strokeLinecap="round" opacity={i === 0 ? 1 : back ? 0.35 : 0.7} />
      ))}
    </svg>
  );
}
