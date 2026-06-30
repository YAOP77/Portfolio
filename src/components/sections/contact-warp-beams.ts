export function generateContactWarpBeams(root: HTMLElement) {
  const sides = root.querySelectorAll<HTMLElement>(".contact-warp__side");

  sides.forEach((side) => {
    const beamCount = Math.floor(Math.random() * 5) + 1; // 1–5 per side like the reference

    for (let i = 0; i < beamCount; i++) {
      const beam = document.createElement("div");
      beam.className = "contact-warp__beam";
      beam.style.setProperty("--x", String(Math.floor(Math.random() * 20)));
      beam.style.setProperty("--ar", String(Math.floor(Math.random() * 10) + 1));
      beam.style.setProperty("--hue", String(Math.floor(Math.random() * 360)));
      beam.style.setProperty("--speed", String(1 + Math.random() * 3));
      beam.style.setProperty("--delay", String(Math.random() * 5));
      side.appendChild(beam);
    }
  });
}
