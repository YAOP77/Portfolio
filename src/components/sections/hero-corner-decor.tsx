"use client";

import { memo, useCallback, useEffect, useRef, useState } from "react";

// ── Grille gauche (escalier) ────────────────────────────────────────────────

const NUM_COLS = 6;
const NUM_ROWS = 9;

const COL_RANGE: [number, number][] = [
  [0, 8], [1, 8], [2, 8], [3, 8], [4, 7], [5, 6],
];

const allCells: { col: number; row: number }[] = [];
for (let col = 0; col < NUM_COLS; col++) {
  const [start, end] = COL_RANGE[col];
  for (let row = start; row <= end; row++) {
    allCells.push({ col, row });
  }
}

const LEFT_COUNT = allCells.length; // 36

const CELL_STYLES: React.CSSProperties[] = allCells.map(({ col, row }) => ({
  position: "absolute",
  left:     `${(col / NUM_COLS) * 100}%`,
  top:      `${(row / NUM_ROWS) * 100}%`,
  width:    `${(1 / NUM_COLS) * 100}%`,
  height:   `${(1 / NUM_ROWS) * 100}%`,
  overflow: "hidden",
}));

// ── Ligne droite (2 cellules) ────────────────────────────────────────────────

const RIGHT_COLS = 2;

const RIGHT_CELL_STYLES: React.CSSProperties[] = Array.from(
  { length: RIGHT_COLS },
  (_, col) => ({
    position: "absolute",
    left:     `${(col / RIGHT_COLS) * 100}%`,
    top:      "0%",
    width:    `${(1 / RIGHT_COLS) * 100}%`,
    height:   "100%",
    overflow: "hidden",
  })
);

// ── Pool commun ──────────────────────────────────────────────────────────────

const TOTAL = LEFT_COUNT + RIGHT_COLS; // 38

const HOLD_MS  = 800;
const OUT_MS   = 620;
const PAUSE_MS = 120;
const IN_EASE  = "cubic-bezier(0.33,1,0.52,1)";
const OUT_EASE = "cubic-bezier(0.4,0,0.15,1)";

function pickRandom(exclude: number): number {
  let idx: number;
  do { idx = Math.floor(Math.random() * TOTAL); }
  while (idx === exclude);
  return idx;
}

// ── Cellule ──────────────────────────────────────────────────────────────────

type CellProps = {
  cellStyle: React.CSSProperties;
  index: number;
  isVisible: boolean;
};

const Cell = memo(function Cell({ cellStyle, index, isVisible }: CellProps) {
  return (
    <div
      data-ci={index}
      className="border border-foreground/[0.09]"
      style={{
        ...cellStyle,
        borderColor: isVisible ? "rgba(0,122,61,0.80)" : undefined,
        transition:  "border-color 0.3s ease",
      }}
    >
      <div
        style={{
          position:        "absolute",
          width:           "300%",
          height:          "300%",
          borderRadius:    "50%",
          left:            "-150%",
          top:             "-50%",
          backgroundColor: "rgba(0,80,33,0.28)",
          transform:       isVisible ? "scale(1)" : "scale(0)",
          transition:      isVisible
            ? `transform 0.88s ${IN_EASE}`
            : `transform ${OUT_MS}ms ${OUT_EASE}`,
          pointerEvents: "none",
        }}
      />
    </div>
  );
});

// ── Composant principal ───────────────────────────────────────────────────────

export function HeroDecor() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [shown,     setShown]     = useState(true);

  const r = useRef({
    active:  0,
    hovered: null as number | null,
    timers:  [] as ReturnType<typeof setTimeout>[],
  });

  const schedule = (fn: () => void, ms: number) => {
    r.current.timers.push(setTimeout(fn, ms));
  };

  const clearAll = useCallback(() => {
    r.current.timers.forEach(clearTimeout);
    r.current.timers = [];
  }, []);

  const startCycle = useCallback(() => {
    clearAll();
    const loop = () => {
      schedule(() => {
        if (r.current.hovered !== null) return;
        setShown(false);
        schedule(() => {
          const next = pickRandom(r.current.active);
          r.current.active = next;
          setActiveIdx(next);
          setShown(true);
          schedule(loop, HOLD_MS);
        }, OUT_MS + PAUSE_MS);
      }, HOLD_MS);
    };
    loop();
  }, [clearAll]);

  useEffect(() => {
    startCycle();
    return clearAll;
  }, [startCycle, clearAll]);

  const handleOver = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const target = (e.target as HTMLElement).closest("[data-ci]") as HTMLElement | null;
    if (!target) return;
    const i = parseInt(target.dataset.ci ?? "-1", 10);
    if (i < 0 || i === r.current.hovered) return;
    clearAll();
    r.current.hovered = i;
    r.current.active  = i;
    setActiveIdx(i);
    setShown(true);
  }, [clearAll]);

  const handleOut = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const related = e.relatedTarget as HTMLElement | null;
    if (related && e.currentTarget.contains(related)) return;
    r.current.hovered = null;
    startCycle();
  }, [startCycle]);

  const handleOverRight = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const target = (e.target as HTMLElement).closest("[data-ci]") as HTMLElement | null;
    if (!target) return;
    const localI = parseInt(target.dataset.ci ?? "-1", 10);
    if (localI < 0) return;
    const i = LEFT_COUNT + localI;
    if (i === r.current.hovered) return;
    clearAll();
    r.current.hovered = i;
    r.current.active  = i;
    setActiveIdx(i);
    setShown(true);
  }, [clearAll]);

  // Résolution : index gauche vs droite
  const leftActive  = activeIdx < LEFT_COUNT ? activeIdx : -1;
  const rightActive = activeIdx >= LEFT_COUNT ? activeIdx - LEFT_COUNT : -1;

  return (
    <>
      {/* Grille gauche — escalier */}
      <div
        className="absolute left-0 top-0 z-0 w-[52%] overflow-hidden sm:w-[36%]"
        style={{ aspectRatio: `${NUM_COLS} / ${NUM_ROWS}` }}
        onMouseOver={handleOver}
        onMouseOut={handleOut}
      >
        {allCells.map((_, i) => (
          <Cell
            key={i}
            index={i}
            cellStyle={CELL_STYLES[i]}
            isVisible={i === leftActive && shown}
          />
        ))}
      </div>

      {/* Ligne droite — 2 cellules, hover partagé avec le pool commun */}
      <div
        className="absolute right-0 top-[62%] z-0 w-[20%] overflow-hidden sm:w-[12%]"
        style={{ aspectRatio: `${RIGHT_COLS} / 1` }}
        onMouseOver={handleOverRight}
        onMouseOut={handleOut}
      >
        {RIGHT_CELL_STYLES.map((style, i) => (
          <Cell
            key={i}
            index={i}
            cellStyle={style}
            isVisible={i === rightActive && shown}
          />
        ))}
      </div>
    </>
  );
}

// Aliases pour compatibilité avec hero.tsx
export { HeroDecor as HeroCornerDecor };
export function HeroRightDecor() { return null; }
