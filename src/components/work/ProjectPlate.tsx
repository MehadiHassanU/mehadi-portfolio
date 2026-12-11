import type { CSSProperties, ReactNode } from "react";
import type { Discipline } from "@/lib/projects";

export interface PlateData {
  slug: string;
  number: string;
  title: string;
  discipline: Discipline;
  year: string;
}

const ink = "var(--swiss-charcoal)";
const red = "var(--swiss-red)";
const faint = "var(--silver-gray)";

function Box({ x, y, w, h, label, sub }: { x: number; y: number; w: number; h: number; label: string; sub?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={ink} strokeWidth="1.5" />
      <text x={x + w / 2} y={y + h / 2 - (sub ? 2 : -4)} textAnchor="middle" fontFamily="var(--font-plex-mono)" fontSize="12" letterSpacing="1.5" fill={ink}>
        {label}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 15} textAnchor="middle" fontFamily="var(--font-plex-mono)" fontSize="8.5" letterSpacing="1" fill={ink} opacity="0.55">
          {sub}
        </text>
      )}
    </g>
  );
}

function Arrow({ x1, y1, x2, y2, label }: { x1: number; y1: number; x2: number; y2: number; label?: string }) {
  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={ink} strokeWidth="1.25" className="plate-draw" />
      <polygon points={`${x2},${y2} ${x2 - 6},${y2 - 3} ${x2 - 6},${y2 + 3}`} fill={ink} transform={`rotate(${Math.atan2(y2 - y1, x2 - x1) * (180 / Math.PI)} ${x2} ${y2})`} />
      {label && (
        <text x={midX} y={midY - 6} textAnchor="middle" fontFamily="var(--font-plex-mono)" fontSize="8.5" letterSpacing="0.5" fill={ink} opacity="0.6">
          {label}
        </text>
      )}
    </g>
  );
}

/** One schematic per project — drawn, not photographed. Captions say so. */
function Diagram({ slug }: { slug: string }): ReactNode {
  switch (slug) {
    case "apparelsync":
      return (
        <g>
          <Box x={24} y={52} w={96} h={54} label="POS" sub="SCAN · CART" />
          <Box x={152} y={52} w={96} h={54} label="INVENTORY" sub="LIVE SYNC" />
          <Box x={280} y={52} w={96} h={54} label="CRM" sub="LOYALTY" />
          <Box x={152} y={150} w={96} h={54} label="INVOICE" sub="PDF · VAT" />
          <Arrow x1={120} y1={79} x2={152} y2={79} label="sale" />
          <Arrow x1={248} y1={79} x2={280} y2={79} label="customer" />
          <Arrow x1={328} y1={106} x2={216} y2={150} label="history" />
          <Arrow x1={152} y1={177} x2={72} y2={106} label="stock" />
          <text x={200} y={238} textAnchor="middle" fontFamily="var(--font-plex-mono)" fontSize="9" letterSpacing="2" fill={red}>
            ONE TRANSACTION LOOP
          </text>
        </g>
      );
    case "branch-predictor":
      return (
        <g>
          <Box x={36} y={104} w={64} h={44} label="00" sub="STRONGLY NT" />
          <Box x={128} y={104} w={64} h={44} label="01" sub="WEAKLY NT" />
          <Box x={220} y={104} w={64} h={44} label="10" sub="WEAKLY T" />
          <Box x={312} y={104} w={64} h={44} label="11" sub="STRONGLY T" />
          <Arrow x1={100} y1={118} x2={128} y2={118} label="taken" />
          <Arrow x1={192} y1={118} x2={220} y2={118} label="taken" />
          <Arrow x1={284} y1={118} x2={312} y2={118} label="taken" />
          <Arrow x1={312} y1={140} x2={284} y2={140} label="not taken" />
          <Arrow x1={220} y1={140} x2={192} y2={140} />
          <Arrow x1={128} y1={140} x2={100} y2={140} />
          <text x={200} y={76} textAnchor="middle" fontFamily="var(--font-plex-mono)" fontSize="9" letterSpacing="2" fill={red}>
            2-BIT SATURATING COUNTER
          </text>
          <text x={200} y={196} textAnchor="middle" fontFamily="var(--font-plex-mono)" fontSize="9" letterSpacing="1.5" fill={ink} opacity="0.55">
            PREDICT THE TOP BIT — GSHARE ≈94% ON SPEC TRACES
          </text>
        </g>
      );
    case "diamond-price-predictor":
      return (
        <g>
          <polygon points="150,52 250,52 282,104 200,168 118,104" fill="none" stroke={ink} strokeWidth="1.5" className="plate-draw" />
          <polyline points="150,52 200,104 250,52 200,168 150,52" fill="none" stroke={faint} strokeWidth="1" />
          <line x1="118" y1="104" x2="282" y2="104" stroke={faint} strokeWidth="1" />
          <line x1="60" y1="212" x2="344" y2="212" stroke={ink} strokeWidth="1.25" />
          <line x1="60" y1="52" x2="60" y2="212" stroke={ink} strokeWidth="1.25" />
          <circle cx="118" cy="168" r="3.5" fill={red} />
          <circle cx="212" cy="114" r="3.5" fill={red} />
          <circle cx="304" cy="64" r="3.5" fill={red} />
          <text x="344" y="232" textAnchor="end" fontFamily="var(--font-plex-mono)" fontSize="9" letterSpacing="1.5" fill={ink} opacity="0.6">CARAT →</text>
          <text x="52" y="48" textAnchor="end" fontFamily="var(--font-plex-mono)" fontSize="9" letterSpacing="1.5" fill={ink} opacity="0.6" transform="rotate(-90 52 48)">PRICE</text>
          <text x="200" y="196" textAnchor="middle" fontFamily="var(--font-plex-mono)" fontSize="9" letterSpacing="1.5" fill={ink} opacity="0.55">SIZE DOMINATES GRADING</text>
        </g>
      );
    case "graph-analysis":
      return (
        <g stroke={ink} strokeWidth="1.25">
          <line x1="92" y1="72" x2="196" y2="52" className="plate-draw" />
          <line x1="92" y1="72" x2="128" y2="168" className="plate-draw" />
          <line x1="92" y1="72" x2="262" y2="148" className="plate-draw" />
          <line x1="196" y1="52" x2="306" y2="84" className="plate-draw" />
          <line x1="196" y1="52" x2="262" y2="148" className="plate-draw" />
          <line x1="128" y1="168" x2="262" y2="148" className="plate-draw" />
          <line x1="306" y1="84" x2="156" y2="212" className="plate-draw" />
          <line x1="262" y1="148" x2="156" y2="212" className="plate-draw" />
          {[
            [92, 72], [196, 52], [306, 84], [128, 168], [262, 148], [156, 212],
          ].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="13" fill="var(--swiss-white)" stroke={i === 0 ? red : ink} strokeWidth="1.5" />
              <circle cx={cx} cy={cy} r="3" fill={i === 0 ? red : ink} stroke="none" />
            </g>
          ))}
          <text x="200" y="252" textAnchor="middle" fontFamily="var(--font-plex-mono)" fontSize="9" letterSpacing="1.5" fill={ink} opacity="0.55" stroke="none">
            BFS · DFS · DIJKSTRA · PAGERANK
          </text>
        </g>
      );
    case "hotel-management":
      return (
        <g>
          {[0, 1, 2, 3].map((row) => (
            <g key={row}>
              <text x="56" y={86 + row * 36} textAnchor="end" fontFamily="var(--font-plex-mono)" fontSize="10" letterSpacing="1" fill={ink} opacity="0.6">
                {["101", "102", "103", "104"][row]}
              </text>
              <rect x="66" y={68 + row * 36} width="280" height="18" fill="none" stroke={faint} strokeWidth="1" />
            </g>
          ))}
          <rect x="66" y="68" width="112" height="18" fill={ink} opacity="0.85" className="plate-bar" />
          <rect x="202" y="104" width="84" height="18" fill="none" stroke={red} strokeWidth="1.5" className="plate-bar" />
          <rect x="110" y="140" width="140" height="18" fill={ink} opacity="0.55" className="plate-bar" />
          <rect x="66" y="176" width="196" height="18" fill="none" stroke={ink} strokeWidth="1.25" className="plate-bar" />
          <text x="200" y="236" textAnchor="middle" fontFamily="var(--font-plex-mono)" fontSize="9" letterSpacing="1.5" fill={red}>
            OVERLAPS REJECTED IN DATE LOGIC
          </text>
        </g>
      );
    case "contact-management":
      return (
        <g>
          <text x="36" y="92" fontFamily="var(--font-plex-mono)" fontSize="11" letterSpacing="1.5" fill={ink}>HEAD</text>
          <Box x={92} y={66} w={84} h={46} label="CONTACT" sub="NODE 01" />
          <Box x={212} y={66} w={84} h={46} label="CONTACT" sub="NODE 02" />
          <Box x={332} y={66} w={52} h={46} label="NULL" />
          <Arrow x1={64} y1={89} x2={92} y2={89} />
          <Arrow x1={176} y1={89} x2={212} y2={89} label="next" />
          <Arrow x1={296} y1={89} x2={332} y2={89} label="next" />
          <line x1="66" y1="152" x2="340" y2="152" stroke={faint} strokeWidth="1" strokeDasharray="4 4" />
          <text x="200" y="180" textAnchor="middle" fontFamily="var(--font-plex-mono)" fontSize="9" letterSpacing="1.5" fill={ink} opacity="0.55">
            LINKED LIST · BINARY FILE · HAND-MANAGED MEMORY
          </text>
        </g>
      );
    case "child-malnutrition-prediction":
      return (
        <g>
          {[
            ["FEATURE A", 248], ["FEATURE B", 196], ["FEATURE C", 154], ["FEATURE D", 96], ["FEATURE E", 58],
          ].map(([label, w], i) => (
            <g key={label as string}>
              <text x="120" y={84 + i * 32} textAnchor="end" fontFamily="var(--font-plex-mono)" fontSize="10" letterSpacing="1" fill={ink} opacity="0.65">
                {label}
              </text>
              <rect x="132" y={70 + i * 32} width={w as number} height="14" fill={i === 0 ? red : ink} opacity={i === 0 ? 1 : 0.75 - i * 0.1} className="plate-bar" />
            </g>
          ))}
          <text x="200" y="244" textAnchor="middle" fontFamily="var(--font-plex-mono)" fontSize="9" letterSpacing="1.5" fill={ink} opacity="0.55">
            ONGOING RESEARCH — ILLUSTRATIVE, NOT RESULTS
          </text>
        </g>
      );
    default:
      return (
        <g>
          <text x="200" y="140" textAnchor="middle" fontFamily="var(--font-plex-mono)" fontSize="11" letterSpacing="2" fill={ink} opacity="0.6">
            SCHEMATIC
          </text>
        </g>
      );
  }
}

interface ProjectPlateProps {
  project: PlateData;
  variant?: "card" | "hero" | "thumb";
  /** Set the shared-element name (index + case-study cover pair). */
  shared?: boolean;
  className?: string;
}

/**
 * A generated cover plate for a project: grid field, schematic diagram,
 * outlined index numeral, red registration mark, printed caption.
 * Server-rendered SVG; hover animates the drawing via CSS.
 */
export function ProjectPlate({ project, variant = "card", shared = false, className = "" }: ProjectPlateProps) {
  const vtStyle = shared
    ? ({
        viewTransitionName: `project-${project.slug}`,
        viewTransitionClass: "vt-shared",
      } as CSSProperties)
    : undefined;

  return (
    <figure
      className={`project-plate swiss-frame relative overflow-hidden bg-swiss ${className}`}
      style={vtStyle}
      aria-label={`Schematic plate for ${project.title}`}
    >
      <div className="relative" style={{ aspectRatio: variant === "hero" ? "16 / 9" : "4 / 3" }}>
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `linear-gradient(var(--cool-gray) 1px, transparent 1px), linear-gradient(90deg, var(--cool-gray) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
          aria-hidden="true"
        />
        <svg
          viewBox="0 0 400 260"
          preserveAspectRatio="xMidYMid meet"
          className="absolute inset-0 h-full w-full p-4 sm:p-6"
          role="img"
          aria-hidden="true"
        >
          <Diagram slug={project.slug} />
        </svg>
        <span
          aria-hidden="true"
          className="absolute bottom-1 right-3 select-none font-display text-[88px] font-medium leading-none text-charcoal/10 sm:text-[120px]"
        >
          {project.number}
        </span>
        {variant !== "thumb" && (
          <span
            aria-hidden="true"
            className="absolute left-4 top-4 font-mono text-[10px] uppercase tracking-[0.2em] text-slate"
          >
            Fig. {project.number} — Schematic
          </span>
        )}
      </div>
      {variant !== "thumb" && (
        <figcaption className="flex items-center justify-between gap-3 border-t border-silver px-4 py-3">
          <span className="truncate font-mono text-[10px] uppercase tracking-[0.18em] text-slate">
            {project.title} · {project.discipline}
          </span>
          <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-slate">
            {project.year}
          </span>
        </figcaption>
      )}
    </figure>
  );
}
