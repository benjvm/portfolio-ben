// Pen marks share a single stroke so they can be used on both papers.
const drawings = {
  rays: "M5 24 15 26 M10 8 Q15 12 20 18 M26 4 27 13",
  cloud:
    "M9 24C1 25 0 14 7 14C6 8 10 5 15 7C19 1 28 6 26 14C34 15 31 25 25 24Q17 23 9 24ZM6 27l5 -1m1 1 6 -1",
  case: "M3 11 Q9 9 28 10 L29 26 Q21 27 4 26Z M10 9 C10 3 12 4 20 4 Q22 4 21 9 M4 15 Q15 19 28 15 M14 16L14 20L18 20L18 16 M7 23L7 21",
  folder:
    "M3 10 L3 6 Q7 5 13 6 L16 10 L28 10 L29 25 Q18 27 3 26 Z M4 13 Q13 12 28 13 M12 18 L14 20 L12 22 M17 22 L21 22",
  camera:
    "M3 10 L9 10L11 6 Q15 5 20 6 L22 10 29 10 Q28 15 29 26 Q14 27 3 26 Z M21 18 C21 11 11 11 11 18 C11 25 21 24 21 18 M24 13h1 M27 6l2 -3 M23 4l0 -2",
  heart: "M16 28C12 24 1 17 2 10C3 3 12 3 16 11C19 3 27 2 29 9C31 15 21 25 16 28Z M6 10Q6 8 8 8",
  picture:
    "M3 5Q17 4 29 5L29 27L3 27Z M4 22L11 15L17 21L21 17L29 24 M20 11a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
  code: "M9 10L2 16L9 22M22 9L30 15L23 22M19 4Q15 16 12 28",
};

export function Sketch({ kind }: { kind: keyof typeof drawings }) {
  return (
    <svg className={`sketch ${kind}`} aria-hidden="true" viewBox="0 0 32 32" width={32} height={32}>
      <path d={drawings[kind]} />
    </svg>
  );
}

export function Flight() {
  return (
    <svg
      className="sketch flight"
      aria-hidden="true"
      width="207"
      height="106"
      viewBox="0 0 207 106"
    >
      <path
        className="trail"
        d="M5 76 C30 85 77 91 87 59 C95 32 54 38 66 64 C77 89 114 75 140 51"
      />
      <g className="plane">
        <path d="M127 33 Q154 24 194 9 Q183 34 174 61 L152 45 L143 58 L144 40 Z" />
        <path d="M144 40 Q162 28 191 11 L152 45 M143 57 L152 45 L155 47" />
        <path
          className="hatching"
          d="M148 43L147 49L155 39L149 43L163 32L157 36L173 23 M170 52L175 46 M172 55L174 53"
        />
      </g>
      <path
        className="sparkle"
        d="M105 16Q105 25 99 26Q105 26 106 34Q107 27 113 25Q106 24 105 16ZM186 73Q185 78 182 79Q186 79 187 84Q187 79 191 78Q187 78 186 73Z"
      />
    </svg>
  );
}
