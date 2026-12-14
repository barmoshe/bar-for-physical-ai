import { gearPaths } from "./gear-shape";

const PATHS = gearPaths();

/**
 * The banner gear as line art (Noa's coral banner): the union's outline only.
 * Drawn twice: a wide stroke in the line colour, then the fill in the ground
 * colour on top, so overlapping parts merge into one silhouette.
 */
export function GearLine({ className, line = "#0b0b0b", ground = "#ec7a68", width = 0.05 }: { className?: string; line?: string; ground?: string; width?: number }) {
  return (
    <svg viewBox="-3.2 -3.2 6.4 6.4" className={className} aria-hidden="true" focusable="false">
      <g fill={line} stroke={line} strokeWidth={width * 2} strokeLinejoin="round" fillRule="evenodd">
        {PATHS.map((d, i) => <path key={i} d={d} />)}
      </g>
      <g fill={ground} fillRule="evenodd">
        {PATHS.map((d, i) => <path key={i} d={d} />)}
      </g>
    </svg>
  );
}

/** The same gear filled, for the static fallback when WebGL is not there. */
export function GearSolid({ className, fill = "#e9553f" }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="-3.2 -3.2 6.4 6.4" className={className} aria-hidden="true" focusable="false">
      <g fill={fill} fillRule="evenodd">
        {PATHS.map((d, i) => <path key={i} d={d} />)}
      </g>
    </svg>
  );
}
