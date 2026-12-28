export interface EngineeringProject {
  id: string;
  title: string;
  category: string;
  summary: string;
  highlight: string;
  stack: string[];
  repoUrl: string;
}

export const engineeringProjects: EngineeringProject[] = [
  {
    id: "clipflow-ai",
    title: "ClipFlow AI",
    category: "Applied AI · Video Systems",
    summary:
      "Local-first automated vertical video editor that finds highlights in long-form footage, reframes speakers to 9:16, and preserves word-level captions across cuts.",
    highlight: "Segment-based caption retiming + frame-accurate review workflow",
    stack: ["Python", "FastAPI", "React", "TypeScript", "Rust", "FFmpeg", "Whisper"],
    repoUrl: "https://github.com/Ayan645/clipflow-ai",
  },
  {
    id: "stremiow",
    title: "Stremiow",
    category: "Full-Stack · Media Client",
    summary:
      "Apple TV-inspired web client for the decentralized Stremio add-on ecosystem with Letterboxd list sync and inline browser playback.",
    highlight: "Server-side add-on resolution and catalog browsing",
    stack: ["Next.js", "TypeScript", "React", "Docker"],
    repoUrl: "https://github.com/Ayan645/stremiow",
  },
  {
    id: "transitlens-ai",
    title: "TransitLens AI",
    category: "Applied AI · Urban Mobility",
    summary:
      "Offline-first transit assistant supporting English, Hindi, and Marathi with transit sign analysis, multimodal routing, and GTFS/delay history.",
    highlight: "Deterministic offline fallback routing alongside Gemini vision",
    stack: ["Python", "FastAPI", "JavaScript", "SQLite", "Docker"],
    repoUrl: "https://github.com/Ayan645/TransitLens-AI",
  },
  {
    id: "project-unfiber",
    title: "Project Unfiber",
    category: "Systems · Android TV / ADB",
    summary:
      "Non-root debloat, telemetry reduction, and performance optimization toolkit for Jio AirFiber set-top boxes with a reversible restore script.",
    highlight: "Safe per-user package disablement with full backup & restore",
    stack: ["Bash", "ADB", "Android TV"],
    repoUrl: "https://github.com/Ayan645/Project-Unfiber",
  },
];
