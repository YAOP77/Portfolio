/** Clip-path SVG pour le portrait (section À propos) */
export function AboutPortraitClip() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={0}
      height={0}
      className="absolute block"
      aria-hidden
    >
      <defs>
        <clipPath id="about-portrait-clip" clipPathUnits="objectBoundingBox">
          <path d="M0.5,0H0.8645A0.1355,0.1355,0,0,1,1,0.1355V0.7A0.1,0.1,0,0,1,0.9,0.8H0.8A0.1,0.1,0,0,0,0.7,0.9V0.9A0.1,0.1,0,0,1,0.6,1H0.1412A0.1412,0.1412,0,0,1,0,0.8588V0.4A0.1,0.1,0,0,1,0.1,0.3H0.1A0.1,0.1,0,0,0,0.2,0.2V0.1A0.1,0.1,0,0,1,0.3,0" />
        </clipPath>
      </defs>
    </svg>
  );
}
