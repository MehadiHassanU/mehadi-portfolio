import type { MetadataRoute } from "next";
import { issue, profile } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profile.name} — ${issue.title}`,
    short_name: "MH · Portfolio",
    description:
      "A personal portfolio set like a magazine: selected work, case studies, practice, and a letter. Computer Science, AI, Data & Business.",
    start_url: "/",
    display: "minimal-ui",
    background_color: "#F7F7F5",
    theme_color: "#252525",
    icons: [
      { src: "/icon", sizes: "64x64", type: "image/png" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
