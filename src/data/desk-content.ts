// Static placeholder content for Bhavya's Desk MVP (phase 1).
// Replace later via admin/Lovable Cloud.

export type Project = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  tech: string[];
  year: string;
  github?: string;
  demo?: string;
};

export const PROJECTS: Project[] = [
  {
    id: "aura-os",
    name: "Aura OS",
    tagline: "An experimental spatial operating system.",
    description:
      "A research prototype exploring how a desktop OS could feel less like a tool and more like a quiet room — focused, ambient, intentional.",
    problem:
      "Modern operating systems treat every app the same. Context, focus and tactility are lost in a sea of identical windows.",
    solution:
      "A compositor that arranges work by intention, not by window count. Apps fade, lean and breathe based on what you're doing.",
    tech: ["Rust", "WebGPU", "TypeScript", "Tauri"],
    year: "2024",
    github: "https://github.com/bhavya/aura-os",
    demo: "https://aura-os.bhavya.desk",
  },
  {
    id: "kanso",
    name: "Kanso",
    tagline: "A writing surface that disappears.",
    description:
      "A long-form editor designed around silence. No toolbars, no menus — just the page, the margin, and the words.",
    problem: "Most editors compete with the writer for attention.",
    solution:
      "A minimal canvas with keyboard-first commands and a parchment-grade typesetter built on a custom layout engine.",
    tech: ["React", "TanStack Start", "Rust (WASM)", "Tailwind"],
    year: "2024",
    demo: "https://kanso.bhavya.desk",
  },
  {
    id: "field-notes",
    name: "Field Notes",
    tagline: "A second brain for moving thoughts.",
    description:
      "A capture tool optimised for walks, trains and bad lighting. Voice, text, photo — same inbox, same graph.",
    problem: "Capture tools assume you're at a desk. You rarely are when ideas arrive.",
    solution:
      "An offline-first PWA with whisper-tier transcription and an editor that forgives wet thumbs.",
    tech: ["React", "Web Audio", "IndexedDB", "WhisperX"],
    year: "2023",
    github: "https://github.com/bhavya/field-notes",
  },
];

export type Page = { id: string; title: string; body: string };
export type Book = { id: string; title: string; subtitle: string; pages: Page[] };

export const NOTEBOOKS: Book[] = [
  {
    id: "field-notes",
    title: "Field Notes",
    subtitle: "Vol. III — 2024",
    pages: [
      {
        id: "intent",
        title: "Designing with intent",
        body:
          "The best interfaces feel like they were left there by someone who used them. They have wear. They have a shape. They are not a grid of buttons.\n\nIntent is a kind of restraint — the willingness to leave space empty so the work can speak.",
      },
      {
        id: "spatial",
        title: "The future of spatial UI",
        body:
          "We keep flattening the world into rectangles. But thought is not a rectangle. The next decade of UI is about depth, proximity, ambient state — interfaces that breathe with the room.",
      },
      {
        id: "systems",
        title: "Minimalist systems",
        body:
          "A system is minimal not when it has few parts, but when every part is load-bearing. Remove anything that does not hold weight.",
      },
    ],
  },
];

export type Paper = { id: string; title: string; body: string; tags: string[]; pinned: boolean };

export const PAPERS: Paper[] = [
  {
    id: "p1",
    title: "On finishing things",
    body:
      "A project is not done when it stops being interesting. It is done when someone else can use it without you in the room.",
    tags: ["craft", "shipping"],
    pinned: true,
  },
  {
    id: "p2",
    title: "A note on portfolios",
    body:
      "Recruiters don't read portfolios. They scan them. So a portfolio is a room — what's the first thing they see, pick up, remember?",
    tags: ["meta"],
    pinned: false,
  },
  {
    id: "p3",
    title: "Quiet tools",
    body: "I want to build software the way good furniture is built. Not loud. Just correct.",
    tags: ["philosophy"],
    pinned: false,
  },
];

export type StickyNote = { id: string; label: string; text: string; tone: "amber" | "rose" | "mint" };

export const STICKIES: StickyNote[] = [
  { id: "s1", label: "Building", text: "A second-brain CLI for terminal nerds.", tone: "amber" },
  { id: "s2", label: "Learning", text: "WebGPU, type theory, French.", tone: "mint" },
  { id: "s3", label: "Focus", text: "Ship Kanso v1 before the new year.", tone: "rose" },
];

export type Achievement = { id: string; title: string; caption: string };

export const ACHIEVEMENTS: Achievement[] = [
  { id: "a1", title: "​JunoHub AI Bootcamp Top 10", caption: "​​​​​​" },
  { id: "a2", title: "​My Career Mentor Certificate", caption: "Vadodara · 2025" },
  { id: "a3", title: "Hack the North", caption: "Grand prize · 2023" },
  { id: "a4", title: "GSoC Mentor", caption: "Rust Foundation · 2023" },
];

export const CONTACT = {
  email: "bhavyadevelops@gmail.com",
  github: "https://github.com/bhavyadevelops",
  linkedin: "https://linkedin.com/in/bhavya-chokshi369",
  resume: "/resume.pdf",
};

export const WEATHER = {
  city: "Vadodara",
  tempC: 21,
  condition: "Clear",
};
