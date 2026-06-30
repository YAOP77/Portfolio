export type ProjectCardMotion = {
  zIndex: number;
  retreatStrength: number;
  isRetreat: boolean;
  scale: number;
  translateY: number;
  translateX: number;
};

export function getProjectCardMotion(offset: number): ProjectCardMotion {
  const abs = Math.abs(offset);
  const isRetreat = offset > 0.08;
  const retreatStrength = Math.min(1, abs * 0.62);
  const zIndex = Math.round(120 - abs * 14);
  const scale = Math.max(0.82, 1 - abs * 0.07);
  const translateY = offset * 48;
  const translateX = -abs * 12;

  return {
    zIndex,
    retreatStrength,
    isRetreat,
    scale,
    translateY,
    translateX,
  };
}

export function getProjectCardTransform(
  motion: ProjectCardMotion,
  entranceShift: number,
): string {
  return `translate3d(${motion.translateX}px, calc(-50% + ${motion.translateY + entranceShift}px), 0) scale(${motion.scale})`;
}

export function readPinnedProgress(container: HTMLElement, count: number): number {
  if (count <= 1) return 0;

  const rect = container.getBoundingClientRect();
  const scrollable = container.offsetHeight - window.innerHeight;
  if (scrollable <= 0) return 0;

  const scrolled = Math.max(0, -rect.top);
  const raw = scrolled / scrollable;
  return Math.max(0, Math.min(count - 1, raw * (count - 1)));
}

export function getDisplayProgress(continuous: number, count: number): number {
  if (count <= 1) return 0;
  return Math.max(0, Math.min(count - 1, Math.round(continuous)));
}
