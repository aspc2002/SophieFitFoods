import type { ReactNode } from "react";
import type { ColourKey } from "@/content/colours";

/** The signature four-colour plate, drawn as SVG so it stays sharp at any size. */

const C = 300;
const R = 218;
const GAP = 7;

type Corner = [x: -1 | 1, y: -1 | 1];
const corners: Record<ColourKey, Corner> = {
  carbs: [-1, -1],
  vegetables: [1, -1],
  fats: [-1, 1],
  protein: [1, 1],
};
const fills: Record<ColourKey, string> = {
  carbs: "var(--color-carbs)",
  vegetables: "var(--color-vegetables)",
  fats: "var(--color-fats)",
  protein: "var(--color-protein)",
};

function sector([x, y]: Corner, r: number, gap: number, c: number) {
  const edge = Math.sqrt(r * r - gap * gap);
  const sweep = x * y === 1 ? 1 : 0;
  const px = c + x * gap;
  const py = c + y * gap;
  return `M${px} ${py}L${c + x * edge} ${py}A${r} ${r} 0 0 ${sweep} ${px} ${c + y * edge}Z`;
}

/* ---------- Food drawings. Light falls from the top left. ---------- */

const Shadow = ({ d }: { d: string }) => <path d={d} transform="translate(6 9)" fill="#1b1f1c" opacity=".2" />;
const At = ({ x, y, r = 0, s = 1, children }: { x: number; y: number; r?: number; s?: number; children: ReactNode }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{children}</g>
);

function Bread() {
  const d = "M-42 48C-50 48-50 40-49 30L-47-8C-66-18-62-48-34-52C-14-58 14-58 34-52C62-48 66-18 47-8L49 30C50 40 50 48 42 48Z";
  return (
    <>
      <Shadow d={d} />
      <path d={d} fill="#8f5220" />
      <path d={d} fill="#efc88f" transform="scale(.87)" />
      <path d="M-30-40C-14-46 10-46 24-42" stroke="#fbe3ba" strokeWidth="5" strokeLinecap="round" fill="none" />
      {[[-22, -22, 20], [4, -28, -30], [26, -18, 50], [-28, 6, -20], [-4, 0, 70], [20, 8, 10], [-16, 26, 40], [10, 30, -40], [30, 28, 20]].map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx="4.6" ry="2.6" fill={i % 3 ? "#a86a2e" : "#6e4019"} transform={`rotate(${r} ${x} ${y})`} />
      ))}
    </>
  );
}

function Potato() {
  const d = "M-44 6C-50-20-24-36 4-34C32-34 52-16 46 8C42 30 14 36-10 34C-30 34-40 24-44 6Z";
  return (
    <>
      <Shadow d={d} />
      <path d={d} fill="#d6a058" />
      <path d="M-44 6C-40 24-30 34-10 34C14 36 42 30 46 8C36 22 10 24-8 22C-26 22-38 18-44 6Z" fill="#b57f3d" />
      <path d="M-28-14C-20-24-6-27 8-26" stroke="#f0c98c" strokeWidth="6" strokeLinecap="round" fill="none" />
      {[[-12, -4], [16, -12], [22, 8], [-24, 10], [2, 12]].map(([x, y]) => (
        <ellipse key={x} cx={x} cy={y} rx="3.4" ry="2" fill="#8d5f2a" />
      ))}
    </>
  );
}

function Oats() {
  const flakes = [[-26, 4, 20], [-10, -8, -30], [8, 2, 60], [24, -6, 10], [-18, 18, 70], [2, 18, -10], [20, 14, 40], [-2, 32, 25], [36, 8, -40], [-36, 18, 0]];
  return flakes.map(([x, y, r], i) => (
    <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
      <ellipse cx="2" cy="3" rx="11" ry="7.4" fill="#1b1f1c" opacity=".16" />
      <ellipse rx="11" ry="7.4" fill={i % 2 ? "#fff0cd" : "#f8dfae"} />
      <path d="M-7 0H7" stroke="#cf9d55" strokeWidth="1.5" strokeLinecap="round" />
    </g>
  ));
}

function Broccoli() {
  const heads = [[-34, -6, 21], [-18, -28, 23], [10, -36, 24], [34, -14, 22], [0, -10, 25]];
  return (
    <>
      <g transform="translate(6 9)" opacity=".2">
        <path d="M-52-2A21 21 0 0 1-38-26A23 23 0 0 1-10-50A25 25 0 0 1 32-36A22 22 0 0 1 52 0L36 6L14 26V50C14 58-10 58-10 50V26L-34 8Z" fill="#1b1f1c" />
      </g>
      <path d="M-34 0L-10 26V50C-10 58 14 58 14 50V26L36-2Z" fill="#b8d987" />
      <path d="M4 20L4 55C10 55 14 53 14 50V26L36-2L24-4Z" fill="#8fbd62" />
      {heads.map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#0f5230" />)}
      {heads.map(([x, y, r]) => <circle key={x} cx={x - 4} cy={y - 5} r={r * 0.72} fill="#1f7344" />)}
      {heads.flatMap(([x, y], i) =>
        [[-10, -10], [0, -14], [-5, -2], [8, -6]].map(([a, b], j) => (
          <circle key={`${i}-${j}`} cx={x + a} cy={y + b} r="3.4" fill="#63b878" />
        )),
      )}
    </>
  );
}

function Tomato() {
  return (
    <>
      <circle cx="5" cy="7" r="38" fill="#1b1f1c" opacity=".2" />
      <circle r="38" fill="#cf3b28" />
      <circle r="32" fill="#f27a62" />
      {[0, 72, 144, 216, 288].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M-9-12C-13-24-6-28 0-28C6-28 13-24 9-12C6-8-6-8-9-12Z" fill="#d94a34" />
          <ellipse cx="-3" cy="-20" rx="1.8" ry="3" fill="#ffd98a" />
          <ellipse cx="4" cy="-17" rx="1.8" ry="3" fill="#ffd98a" />
        </g>
      ))}
      <path d="M-24-26A35 35 0 0 1-6-34" stroke="#ff9c86" strokeWidth="4" strokeLinecap="round" fill="none" />
    </>
  );
}

function Carrot() {
  return (
    <>
      <path d="M0-34C-6-56-22-60-26-74M0-34C0-58 2-66-2-82M0-34C6-54 20-58 24-70" stroke="#9ed67f" strokeWidth="8" strokeLinecap="round" fill="none" />
      <Shadow d="M-19-30C-10-40 10-40 19-30C20 0 8 40 0 62C-8 40-20 0-19-30Z" />
      <path d="M-19-30C-10-40 10-40 19-30C20 0 8 40 0 62C-8 40-20 0-19-30Z" fill="#f58f34" />
      <path d="M6-37C12-36 17-33 19-30C20 0 8 40 0 62C8 26 10-6 6-37Z" fill="#d8701b" />
      <path d="M-16-12H-4M-8 6H4M-9 22H-2" stroke="#c96214" strokeWidth="2.4" strokeLinecap="round" />
    </>
  );
}

function Leaf() {
  const d = "M0 50C-34 30-36-20 0-54C36-20 34 30 0 50Z";
  return (
    <>
      <Shadow d={d} />
      <path d={d} fill="#8fd08a" />
      <path d="M0 50C34 30 36-20 0-54Z" fill="#6bb870" />
      <path d="M0 66V-40M0-16L-15-26M0 4L-20-8M0 24L-17 12M0-16L15-26M0 4L20-8M0 24L17 12" stroke="#e1f5d6" strokeWidth="2.6" strokeLinecap="round" fill="none" />
    </>
  );
}

function Avocado() {
  const d = "M0-62C20-62 26-34 36-10C50 26 28 56 0 56C-28 56-50 26-36-10C-26-34-20-62 0-62Z";
  return (
    <>
      <Shadow d={d} />
      <path d={d} fill="#33491f" />
      <path d={d} fill="#a9c25b" transform="translate(0 -.5) scale(.9)" />
      <path d={d} fill="#f3f0b6" transform="translate(0 1) scale(.77)" />
      <circle cx="2" cy="20" r="21" fill="#4d2c14" />
      <circle cy="18" r="20" fill="#81502a" />
      <ellipse cx="-7" cy="10" rx="6" ry="4.5" fill="#b98455" transform="rotate(-35 -7 10)" />
    </>
  );
}

function Olive() {
  return (
    <>
      <ellipse cx="4" cy="6" rx="23" ry="17" fill="#1b1f1c" opacity=".2" />
      <ellipse rx="23" ry="17" fill="#66782a" />
      <path d="M-22 5C-14 14 14 14 22 5C18 14 8 17 0 17C-8 17-18 14-22 5Z" fill="#4c5b1c" />
      <circle cx="13" cy="-1" r="6" fill="#d9472f" />
      <path d="M-14-7C-9-11-3-12 2-12" stroke="#a5b85c" strokeWidth="4" strokeLinecap="round" fill="none" />
    </>
  );
}

function Almond() {
  const d = "M0-28C14-14 18 4 13 16C9 26-9 26-13 16C-18 4-14-14 0-28Z";
  return (
    <>
      <Shadow d={d} />
      <path d={d} fill="#a65d2b" />
      <path d="M0-28C14-14 18 4 13 16C11 22 5 24 0 24Z" fill="#874719" />
      <path d="M-6-8C-9 2-8 10-6 16M1-14V17M7-6C9 2 9 10 6 16" stroke="#d6945c" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    </>
  );
}

function OilDish() {
  return (
    <>
      <circle cx="5" cy="8" r="42" fill="#1b1f1c" opacity=".18" />
      <circle r="42" fill="#fffdf7" />
      <circle r="33" fill="#c98d05" />
      <circle cx="-1" cy="-1" r="31" fill="#e3a90f" />
      <path d="M-20-12A24 24 0 0 1 2-23" stroke="#fbe08a" strokeWidth="6" strokeLinecap="round" fill="none" />
      <circle cx="10" cy="9" r="4" fill="#f4cb4b" />
      <circle cx="0" cy="15" r="2.4" fill="#f4cb4b" />
    </>
  );
}

function Salmon() {
  const d = "M-64 10C-66-16-50-34-20-36C14-40 52-34 64-14C70-4 66 16 54 26C30 36-30 38-50 32C-60 28-64 22-64 10Z";
  return (
    <>
      <Shadow d={d} />
      <path d={d} fill="#8d9aa3" />
      <path d="M-64 8C-66-16-50-34-20-36C14-40 52-34 64-14C68-6 66 8 58 15C30 25-30 27-50 21C-60 18-63 15-64 8Z" fill="#f78f6d" />
      {["M-46-24C-38-10-38 8-46 21", "M-26-34C-14-14-14 6-24 24", "M-2-36C10-16 10 6 0 24", "M22-35C32-16 32 4 24 22", "M44-29C52-14 52 2 46 18"].map((p) => (
        <path key={p} d={p} stroke="#ffd3c2" strokeWidth="4" strokeLinecap="round" fill="none" />
      ))}
    </>
  );
}

function Egg() {
  const d = "M0-42C24-42 36-10 36 10C36 32 20 44 0 44C-20 44-36 32-36 10C-36-10-24-42 0-42Z";
  return (
    <>
      <Shadow d={d} />
      <path d={d} fill="#fffdf8" />
      <path d="M36 10C36 32 20 44 0 44C-20 44-34 34-36 14C-26 34 24 38 36 10Z" fill="#dfe3e4" />
      <circle cy="9" r="20" fill="#ee9f1d" />
      <circle cx="-1" cy="7" r="17.5" fill="#fbbd35" />
      <path d="M-11 0A13 13 0 0 1-1-6" stroke="#ffe7a1" strokeWidth="4" strokeLinecap="round" fill="none" />
    </>
  );
}

function Yoghurt() {
  return (
    <>
      <circle cx="5" cy="8" r="40" fill="#1b1f1c" opacity=".2" />
      <circle r="40" fill="#5b8fb9" />
      <circle r="34" fill="#fffdf8" />
      <path d="M-22 6C-22-16 14-24 20-2C24 16-6 20-8 4C-8-4 4-6 6 1" stroke="#dfd9cb" strokeWidth="4" strokeLinecap="round" fill="none" />
      {[[12, 16], [20, 8], [6, 21]].map(([x, y]) => (
        <g key={x}><circle cx={x} cy={y} r="6.5" fill="#3f4a80" /><circle cx={x - 2} cy={y - 2} r="1.8" fill="#97a2d6" /></g>
      ))}
    </>
  );
}

function Cheese() {
  return (
    <>
      <path d="M-40 4L30-26C40-16 42-4 42 6V26L-40 30Z" fill="#1b1f1c" opacity=".24" transform="translate(5 8)" />
      <path d="M-40 4L30-26C39-18 42-6 42 4Z" fill="#fffbea" />
      <path d="M-40 4H42V26L-40 30Z" fill="#fdeeb9" />
      <circle cx="-14" cy="16" r="6" fill="#d9a441" /><circle cx="12" cy="13" r="4.5" fill="#d9a441" /><circle cx="28" cy="19" r="5" fill="#d9a441" />
      <ellipse cx="18" cy="-9" rx="6" ry="3" fill="#ecd48e" />
    </>
  );
}

function CottageCheese() {
  const curds = [[-16, -12, 8], [0, -18, 9], [15, -11, 8], [-21, 3, 8], [-6, -2, 10], [11, 3, 9], [22, 5, 7], [-13, 15, 9], [4, 17, 9], [18, 16, 7]];
  return (
    <>
      <circle cx="5" cy="8" r="40" fill="#1b1f1c" opacity=".2" />
      <circle r="40" fill="#f4b860" />
      <circle r="34" fill="#e3ddcf" />
      {curds.map(([x, y, r]) => (
        <g key={`${x}${y}`}><circle cx={x + 1.5} cy={y + 2} r={r} fill="#cfc7b4" /><circle cx={x} cy={y} r={r} fill="#fffdf8" /></g>
      ))}
      <path d="M-4 3C-10-6-2-13 5-11C7-4 3 2-4 3Z" fill="#4f9b57" />
    </>
  );
}

function Tofu() {
  return (
    <>
      <path d="M-24-8L6 8L38-6V28L8 44L-24 28Z" fill="#1b1f1c" opacity=".2" transform="translate(5 7)" />
      <path d="M0-30L32-16L0 0L-32-16Z" fill="#fffaf0" />
      <path d="M-32-16L0 0V36L-32 20Z" fill="#f3e4c4" />
      <path d="M32-16L0 0V36L32 20Z" fill="#dcc79c" />
      <path d="M-22 2L-14 6M-24 12L-12 18M8 8L16 4M12 22L24 16" stroke="#c4a870" strokeWidth="2.2" strokeLinecap="round" />
    </>
  );
}

function Bean() {
  const d = "M-19-3C-19-15-6-17 1-12C6-9 11-15 17-9C24-1 14 15-2 14C-13 13-19 6-19-3Z";
  return (
    <>
      <Shadow d={d} />
      <path d={d} fill="#8a2f2b" />
      <path d="M-12-5C-11-9-6-10-2-8" stroke="#cf7a6c" strokeWidth="3.4" strokeLinecap="round" fill="none" />
    </>
  );
}

const food: Record<ColourKey, ReactNode> = {
  carbs: (
    <>
      <At x={128} y={256} r={-14} s={0.72}><Potato /></At>
      <At x={255} y={120} s={0.72}><Oats /></At>
      <At x={178} y={182} r={-12} s={0.88}><Bread /></At>
      <At x={252} y={196} s={0.86}><Yoghurt /></At>
      <At x={196} y={262} r={-20} s={0.86}><Bean /></At>
      <At x={234} y={270} r={24} s={0.86}><Bean /></At>
      <At x={270} y={256} r={-46} s={0.86}><Bean /></At>
    </>
  ),
  vegetables: (
    <>
      <At x={458} y={238} r={38} s={0.84}><Leaf /></At>
      <At x={342} y={176} r={-10} s={0.92}><Carrot /></At>
      <At x={358} y={256} s={0.74}><Tomato /></At>
      <At x={414} y={190} r={6} s={0.98}><Broccoli /></At>
    </>
  ),
  fats: (
    <>
      <At x={256} y={350} s={0.78}><OilDish /></At>
      <At x={114} y={340} r={-18} s={0.86}><Olive /></At>
      <At x={122} y={378} r={26} s={0.86}><Olive /></At>
      <At x={242} y={424} r={-22} s={0.86}><Almond /></At>
      <At x={272} y={424} r={28} s={0.86}><Almond /></At>
      <At x={247} y={478} s={0.84}><Cheese /></At>
      <At x={186} y={402} r={18} s={0.98}><Avocado /></At>
    </>
  ),
  protein: (
    <>
      <At x={444} y={348} s={0.9} r={-6}><Salmon /></At>
      <At x={348} y={358} r={-14} s={0.86}><Egg /></At>
      <At x={352} y={450} s={0.84}><CottageCheese /></At>
      <At x={420} y={424} s={0.94}><Tofu /></At>
    </>
  ),
};

const rimLabels: Record<ColourKey, { path: string; ink: string; text: string }> = {
  carbs: { path: "M49 300A251 251 0 0 1 300 49", ink: "var(--color-carbs-ink)", text: "Carbohydrates" },
  vegetables: { path: "M300 49A251 251 0 0 1 551 300", ink: "var(--color-vegetables-ink)", text: "Vegetables" },
  fats: { path: "M37 300A263 263 0 0 0 300 563", ink: "var(--color-fats-ink)", text: "Healthy fats" },
  protein: { path: "M300 563A263 263 0 0 0 563 300", ink: "var(--color-protein-ink)", text: "Protein" },
};

const keys: ColourKey[] = ["carbs", "vegetables", "fats", "protein"];

interface PlateProps {
  className?: string;
  /** Colour to bring forward. The others soften. */
  active?: ColourKey | null;
  /** Wrap each section, for example in a link. */
  wrap?: (key: ColourKey, children: ReactNode) => ReactNode;
  decorative?: boolean;
  /** Needed when a page shows more than one plate. */
  id?: string;
}

export function Plate({ className, active = null, wrap, decorative, id = "plate" }: PlateProps) {
  const label =
    "The Sophie FitFoods four-colour plate: orange for carbohydrates, green for vegetables, yellow for healthy fats and blue for protein.";
  return (
    <svg
      viewBox="0 0 600 600"
      className={className}
      {...(decorative ? { "aria-hidden": true } : { role: wrap ? "group" : "img", "aria-label": label })}
    >
      <defs>
        <radialGradient id={`${id}-shade`} cx=".5" cy=".5" r=".5">
          <stop offset=".78" stopColor="#4d463a" stopOpacity=".34" />
          <stop offset="1" stopColor="#4d463a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-rim`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#f1ece0" />
        </linearGradient>
        {keys.map((k) => <path key={k} id={`${id}-${k}`} d={rimLabels[k].path} />)}
      </defs>
      <ellipse cx="306" cy="314" rx="292" ry="286" fill={`url(#${id}-shade)`} />
      <circle cx={C} cy={C} r="284" fill={`url(#${id}-rim)`} stroke="#e4ddcd" strokeWidth="1.5" />
      <circle cx={C} cy={C} r="229" fill="#fffefb" stroke="#e6dfcf" strokeWidth="2" />
      {keys.map((k) => {
        const [x, y] = corners[k];
        const inner = (
          <g
            className="plate-sector"
            style={{
              transform: active === k ? `translate(${x * 7}px, ${y * 7}px)` : undefined,
              opacity: active && active !== k ? 0.45 : 1,
            }}
          >
            <path d={sector(corners[k], R, GAP, C)} fill={fills[k]} stroke={fills[k]} strokeWidth="6" strokeLinejoin="round" />
            {food[k]}
          </g>
        );
        return <g key={k}>{wrap ? wrap(k, inner) : inner}</g>;
      })}
      {keys.map((k) => (
        <text key={k} fill={rimLabels[k].ink} className="plate-label" aria-hidden="true">
          <textPath href={`#${id}-${k}`} startOffset="50%" textAnchor="middle">{rimLabels[k].text}</textPath>
        </text>
      ))}
    </svg>
  );
}

/** Small plate symbol. On recipes, only the colours in the dish are filled in. */
export function PlateMark({ className, show = keys, title }: { className?: string; show?: ColourKey[]; title?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}>
      <circle cx="24" cy="24" r="23" fill="#fff" stroke="#ddd6c6" strokeWidth="1" />
      {keys.map((k) => (
        <path key={k} d={sector(corners[k], 18, 1.4, 24)} fill={show.includes(k) ? fills[k] : "#e9e4d8"} />
      ))}
    </svg>
  );
}
