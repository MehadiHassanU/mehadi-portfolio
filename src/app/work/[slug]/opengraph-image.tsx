import { ImageResponse } from "next/og";
import { getProjectBySlug, getProjectSummaries } from "@/lib/projects";
import { profile } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const CHARCOAL = "#252525";
const SLATE = "#5C5C5C";
const COOL = "#8A8A8A";
const SILVER = "#C7C7C7";
const PAPER = "#F7F7F5";
const RED = "#D52B1E";

/**
 * Per-project social card, set from the same palette as the site:
 * registration bar, discipline/year folio, title, subtitle, tech.
 * Satori needs explicit display:flex on multi-child containers.
 */
export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const summary = getProjectSummaries().find((p) => p.slug === slug);
  const meta = project?.meta;

  const title = meta?.title ?? "Project";
  const subtitle = meta?.subtitle ?? "";
  const discipline = meta?.discipline ?? meta?.category ?? "Project";
  const year = meta?.year ?? "";
  const tech = (meta?.tech ?? []).slice(0, 5).join(" · ").toUpperCase();
  const number = summary?.number ?? "";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: PAPER,
          padding: "64px 72px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 14, height: 14, background: RED }} />
          <div style={{ fontSize: 22, letterSpacing: 6, textTransform: "uppercase", color: SLATE }}>
            {number} / {discipline} · {year}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.02, letterSpacing: -2, color: CHARCOAL }}>
            {title}
          </div>
          <div style={{ fontSize: 36, fontWeight: 500, marginTop: 18, color: RED }}>{subtitle}</div>
          {tech && (
            <div style={{ fontSize: 20, letterSpacing: 3, marginTop: 26, color: COOL }}>{tech}</div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: `2px solid ${SILVER}`,
            paddingTop: 24,
            fontSize: 22,
            color: SLATE,
          }}
        >
          <span>{profile.name}</span>
          <span style={{ color: COOL }}>{profile.institution} · GPA 4.92</span>
        </div>

        <div
          style={{
            position: "absolute",
            right: 40,
            bottom: 90,
            fontSize: 220,
            fontWeight: 700,
            color: PAPER,
            WebkitTextStroke: `2px ${SILVER}`,
            lineHeight: 1,
          }}
        >
          {number}
        </div>
      </div>
    ),
    size
  );
}
