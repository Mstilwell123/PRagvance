const CURVES = Array.from({ length: 46 }, (_, i) => ({
  opacity: Number((0.3 + i * 0.012).toFixed(3)),
  d: `M-10 ${20 + i * 5} C350 ${-45 + i * 14} 470 ${565 - i * 6} 815 ${255 + i * 2} S1110 ${-175 + i * 13} 1460 ${142 + i * 6}`,
}));

export default function WebsiteBuilderWave() {
  return (
    <svg
      className="wb-wave"
      aria-hidden="true"
      viewBox="0 -40 1440 432"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="wb-flow" gradientUnits="userSpaceOnUse" x2="1440">
          <stop stopColor="#379aff" />
          <stop offset=".35" stopColor="#52baff" />
          <stop offset=".57" stopColor="#ffe1a1" />
          <stop offset="1" stopColor="#edb348" />
        </linearGradient>
      </defs>
      {CURVES.map((curve) => (
        <path
          key={curve.d}
          fill="none"
          stroke="url(#wb-flow)"
          opacity={curve.opacity}
          d={curve.d}
        />
      ))}
    </svg>
  );
}
