import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createFileRoute } from "@tanstack/react-router";
import { Modal, useModal } from "@/components/desk/Modal";
import { ambienceFor, useTimeOfDay, type TimeOfDay } from "@/components/desk/lighting";
import {
  PROJECTS,
  NOTEBOOKS,
  PAPERS,
  STICKIES,
  ACHIEVEMENTS,
  CONTACT,
  WEATHER,
} from "@/data/desk-content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bhavya's Desk — Interactive Portfolio" },
      {
        name: "description",
        content:
          "Step into Bhavya's workspace. Explore projects, notes, ideas and achievements by interacting with objects on a virtual desk.",
      },
      { property: "og:title", content: "Bhavya's Desk — Interactive Portfolio" },
      {
        property: "og:description",
        content: "An interactive portfolio you explore like a real workspace.",
      },
      { property: "og:url", content: "https://deskofbhavya.lovable.app/" },
    ],
    links: [
      { rel: "canonical", href: "https://deskofbhavya.lovable.app/" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Bhavya Chokshi",
          jobTitle: "Developer",
          url: "https://deskofbhavya.lovable.app/",
          sameAs: [
            "https://github.com/bhavyadevelops",
            "https://www.linkedin.com/in/bhavya-chokshi369",
          ],
        }),
      },
    ],
  }),
  component: Desk,
});

/* ------------------------------ Desk shell ------------------------------ */

function Desk() {
  const [tod, setTod] = useTimeOfDay();
  const ambience = ambienceFor(tod);

  const laptop = useModal();
  const notebook = useModal();
  const paper = useModal();
  const phone = useModal();
  const wall = useModal();
  const guestbook = useModal();

  const [activePaperId, setActivePaperId] = useState(PAPERS[0].id);
  const activePaper = PAPERS.find((p) => p.id === activePaperId) ?? PAPERS[0];

  return (
    <main
      className={`relative min-h-screen w-full overflow-hidden ${ambience.bg} text-foreground selection:bg-amber-glow/30`}
    >
      <div className={`pointer-events-none fixed inset-0 ${ambience.wash}`} />
      <div
        className={`pointer-events-none fixed top-0 left-1/4 size-[28rem] rounded-full blur-[120px] ${ambience.glow}`}
      />

      {/* Top meta strip — replaces the navbar with a quiet signature */}
      <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between px-8 py-6 sm:px-12">
        <div className="flex flex-col">
          <span className="font-display text-lg italic text-foreground">​</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            ​
          </span>
        </div>
        <div className="flex items-center gap-4">
          <WeatherChip />
          <LightingToggle tod={tod} setTod={setTod} />
        </div>
      </header>

      {/* The desk stage */}
      <div className="desk-perspective relative flex min-h-screen w-full items-center justify-center px-6 py-24 sm:px-12">
        <div className="desk-surface wood-grain relative aspect-[16/9] w-full max-w-6xl rounded-2xl border-t border-white/5 shadow-[var(--shadow-deep)]">
          {/* Achievement wall — polaroids floating off the top-left edge */}
          <button
            onClick={wall.onOpen}
            aria-label="Open achievement wall"
            className="group absolute -top-20 -left-6 flex gap-3 -rotate-6 transition-transform duration-500 hover:-translate-y-1 sm:-left-10"
          >
            {ACHIEVEMENTS.slice(0, 3).map((a, i) => (
              <Polaroid key={a.id} title={a.title} caption={a.caption} rotate={[-4, 3, -2][i] ?? 0} />
            ))}
          </button>

          {/* Laptop — primary projects hub, dead center */}
          <button
            onClick={laptop.onOpen}
            aria-label="Open projects on laptop"
            className="group absolute left-1/2 top-1/2 w-3/5 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
          >
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.4, ease: [0.2, 0, 0.2, 1] }}
              className="aspect-video rounded-xl border border-white/10 bg-zinc-900 p-3 shadow-2xl"
            >
              <div className="relative flex h-full flex-col overflow-hidden rounded-lg bg-ink">
                <div className="flex items-center gap-1.5 border-b border-white/5 p-3">
                  <span className="size-2 rounded-full bg-red-500/50" />
                  <span className="size-2 rounded-full bg-amber-500/50" />
                  <span className="size-2 rounded-full bg-green-500/50" />
                  <span className="ml-4 font-mono text-[10px] uppercase tracking-widest text-slate-500">
                    portfolio.projects.v1
                  </span>
                </div>
                <div className="flex flex-1 flex-col items-center justify-center px-6 py-8 text-center">
                  <h1 className="mb-2 font-display text-3xl italic text-white">
                    Bhavya's Desk — Interactive Portfolio
                  </h1>
                  <p className="max-w-xs text-sm font-light text-slate-400">
                    An interactive portal into a creative process — projects, notes and quiet ideas.
                  </p>
                  <div className="mt-7 flex gap-3">
                    <span className="rounded-full border border-white/10 px-4 py-1.5 text-[11px] font-medium text-slate-200 transition-colors group-hover:bg-white/5">
                      View Work
                    </span>
                    <span className="rounded-full bg-amber-glow px-4 py-1.5 text-[11px] font-bold text-ink">
                      Open laptop
                    </span>
                  </div>
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent" />
              </div>
            </motion.div>
          </button>

          {/* Notebook — bottom-left */}
          <button
            onClick={notebook.onOpen}
            aria-label="Open notebook"
            className="group absolute -bottom-2 left-4 w-60 sm:w-64"
          >
            <motion.div
              whileHover={{ rotate: -4, y: -4 }}
              initial={{ rotate: -8 }}
              animate={{ rotate: -8 }}
              transition={{ duration: 0.5, ease: [0.2, 0, 0.2, 1] }}
              className="flex h-72 flex-col overflow-hidden rounded-r-lg border-l-[12px] border-amber-900 bg-stone-900 shadow-2xl"
            >
              <div className="paper-rule flex-1 bg-parchment p-6">
                <h2 className="mb-4 font-display text-xl font-bold text-ink">
                  {NOTEBOOKS[0].title}
                </h2>
                <ul className="space-y-3">
                  {NOTEBOOKS[0].pages.map((p, i) => (
                    <li
                      key={p.id}
                      className="border-b border-ink/10 pb-1 text-xs font-medium text-ink/70"
                    >
                      {String(i + 1).padStart(2, "0")}. {p.title}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </button>

          {/* Scattered papers — bottom-right */}
          <div className="absolute -right-6 bottom-4 w-72">
            {PAPERS.slice(0, 3).map((p, i) => (
              <button
                key={p.id}
                onClick={() => {
                  setActivePaperId(p.id);
                  paper.onOpen();
                }}
                aria-label={`Open paper: ${p.title}`}
                className="group absolute inset-x-0"
                style={{
                  transform: `rotate(${[12, 4, -6][i]}deg) translateY(${i * 6}px)`,
                  zIndex: 3 - i,
                }}
              >
                <motion.div
                  whileHover={{ y: -6, rotate: [8, 2, -3][i] }}
                  transition={{ duration: 0.4, ease: [0.2, 0, 0.2, 1] }}
                  className="rounded-sm bg-white p-5 text-left shadow-xl"
                >
                  <p className="font-display text-sm italic leading-snug text-ink">
                    "{p.body.slice(0, 90)}{p.body.length > 90 ? "…" : ""}"
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500">
                      {p.title}
                    </span>
                    {p.pinned && (
                      <span className="size-2 rounded-full bg-amber-glow" aria-label="pinned" />
                    )}
                  </div>
                </motion.div>
              </button>
            ))}
          </div>

          {/* Phone — top right, slightly rotated */}
          <button
            onClick={phone.onOpen}
            aria-label="Open contact phone"
            className="group absolute right-16 top-8"
          >
            <motion.div
              initial={{ rotate: 15 }}
              whileHover={{ rotate: 0, y: -4 }}
              transition={{ duration: 0.6, ease: [0.2, 0, 0.2, 1] }}
              className="h-60 w-30 sm:h-64 sm:w-32 rounded-[28px] border-[4px] border-zinc-800 bg-zinc-950 p-2 shadow-2xl"
            >
              <div className="relative flex h-full w-full flex-col items-center justify-end overflow-hidden rounded-[22px] bg-gradient-to-b from-ink to-black p-4">
                <span className="font-display text-xs italic text-amber-glow">contact</span>
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-500">
                  tap to open
                </span>
              </div>
            </motion.div>
          </button>

          {/* Sticky notes — middle-top, fanned */}
          <div className="absolute right-1/3 top-2 flex gap-2">
            {STICKIES.map((s, i) => (
              <motion.div
                key={s.id}
                whileHover={{ rotate: 0, y: -4 }}
                initial={{ rotate: [-6, 4, -3][i] }}
                animate={{ rotate: [-6, 4, -3][i] }}
                transition={{ duration: 0.4, ease: [0.2, 0, 0.2, 1] }}
                className={`flex size-24 flex-col items-center justify-center rounded-sm p-2 text-center shadow-md ${
                  s.tone === "amber"
                    ? "bg-amber-200 text-amber-900"
                    : s.tone === "mint"
                      ? "bg-emerald-100 text-emerald-900"
                      : "bg-rose-100 text-rose-900"
                }`}
              >
                <span className="font-mono text-[9px] font-bold uppercase tracking-widest">
                  {s.label}
                </span>
                <span className="mt-1 font-display text-[11px] italic leading-tight">
                  {s.text}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Coffee mug — bottom center, ambient detail */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
            <div className="flex size-20 items-center justify-center rounded-full bg-stone-900 shadow-[inset_-8px_-8px_16px_rgba(0,0,0,0.5),12px_20px_30px_rgba(0,0,0,0.4)]">
              <div className="flex size-14 items-center justify-center rounded-full border-2 border-stone-700/60 bg-zinc-900">
                <div className="size-9 rounded-full bg-[oklch(0.18_0.04_30)] shadow-inner" />
              </div>
            </div>
          </div>

          {/* Guestbook prompt — discreet bottom-right */}
          <button
            onClick={guestbook.onOpen}
            className="absolute bottom-10 right-6 font-mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground transition-colors hover:text-amber-glow"
          >
            Leave a note →
          </button>
        </div>
      </div>

      {/* Bottom hint */}
      <div className="pointer-events-none fixed bottom-6 left-0 right-0 z-10 text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground/70">
          ​
        </p>
      </div>

      {/* Modals */}
      <Modal open={laptop.open} onClose={laptop.onClose} title="Projects" maxWidth="max-w-4xl">
        <ProjectsModal />
      </Modal>
      <Modal open={notebook.open} onClose={notebook.onClose} title="Field Notes" maxWidth="max-w-4xl">
        <NotebookModal />
      </Modal>
      <Modal open={paper.open} onClose={paper.onClose} title={activePaper.title} maxWidth="max-w-xl">
        <PaperModal paper={activePaper} />
      </Modal>
      <Modal open={phone.open} onClose={phone.onClose} title="Contact" maxWidth="max-w-sm">
        <PhoneModal />
      </Modal>
      <Modal open={wall.open} onClose={wall.onClose} title="Achievements" maxWidth="max-w-3xl">
        <AchievementsModal />
      </Modal>
      <Modal open={guestbook.open} onClose={guestbook.onClose} title="Leave a note" maxWidth="max-w-md">
        <GuestbookModal />
      </Modal>
    </main>
  );
}

/* ------------------------------ Sub-bits ------------------------------ */

function Polaroid({ title, caption, rotate = 0 }: { title: string; caption: string; rotate?: number }) {
  return (
    <motion.div
      style={{ rotate }}
      whileHover={{ y: -6, rotate: 0 }}
      transition={{ duration: 0.4, ease: [0.2, 0, 0.2, 1] }}
      className="border border-neutral-300 bg-neutral-100 p-2 pb-6 shadow-xl"
    >
      <div className="flex size-20 items-center justify-center bg-stone-200">
        <span className="font-display text-2xl italic text-stone-500">★</span>
      </div>
      <p className="mt-2 text-center text-[10px] font-medium text-zinc-700">{title}</p>
      <p className="text-center text-[8px] font-mono uppercase tracking-widest text-zinc-400">
        {caption}
      </p>
    </motion.div>
  );
}

function WeatherChip() {
  return (
    <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur-md">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="size-3.5 text-amber-glow">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5" strokeLinecap="round" />
      </svg>
      <span className="font-mono text-[10px] uppercase tracking-widest text-foreground">
        {WEATHER.city} · {WEATHER.tempC}°
      </span>
    </div>
  );
}

const TODS: TimeOfDay[] = ["morning", "afternoon", "evening", "night"];
const TOD_GLYPH: Record<TimeOfDay, string> = {
  morning: "☀",
  afternoon: "◐",
  evening: "✦",
  night: "☾",
};

function LightingToggle({ tod, setTod }: { tod: TimeOfDay; setTod: (t: TimeOfDay) => void }) {
  return (
    <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 backdrop-blur-md">
      {TODS.map((t) => (
        <button
          key={t}
          onClick={() => setTod(t)}
          aria-label={`Set lighting: ${t}`}
          className={`flex size-7 items-center justify-center rounded-full text-xs transition ${
            tod === t ? "bg-amber-glow text-ink" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {TOD_GLYPH[t]}
        </button>
      ))}
    </div>
  );
}

/* ------------------------------ Modals ------------------------------ */

function ProjectsModal() {
  const [activeId, setActiveId] = useState(PROJECTS[0].id);
  const active = PROJECTS.find((p) => p.id === activeId) ?? PROJECTS[0];
  return (
    <div className="grid grid-cols-1 md:grid-cols-[200px_1fr]">
      <aside className="border-b border-white/5 p-6 md:border-b-0 md:border-r">
        <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          Selected work
        </p>
        <ul className="space-y-1">
          {PROJECTS.map((p) => (
            <li key={p.id}>
              <button
                onClick={() => setActiveId(p.id)}
                className={`w-full rounded-md px-3 py-2 text-left text-sm transition ${
                  activeId === p.id
                    ? "bg-amber-glow/10 text-amber-glow"
                    : "text-foreground/80 hover:bg-white/5"
                }`}
              >
                <div className="font-medium">{p.name}</div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  {p.year}
                </div>
              </button>
            </li>
          ))}
        </ul>
      </aside>
      <AnimatePresence mode="wait">
        <motion.section
          key={active.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="p-8"
        >
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.25em] text-amber-glow">
            {active.tech.join(" · ")}
          </p>
          <h2 className="font-display text-4xl text-foreground">{active.name}</h2>
          <p className="mt-2 font-display text-lg italic text-muted-foreground">{active.tagline}</p>
          <p className="mt-6 leading-relaxed text-foreground/85">{active.description}</p>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                Problem
              </p>
              <p className="mt-2 text-sm leading-relaxed text-foreground/80">{active.problem}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                Solution
              </p>
              <p className="mt-2 text-sm leading-relaxed text-foreground/80">{active.solution}</p>
            </div>
          </div>

          <div className="mt-8 flex gap-3">
            {active.demo && (
              <a
                href={active.demo}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-amber-glow px-4 py-2 text-xs font-bold text-ink transition hover:bg-white"
              >
                Live demo →
              </a>
            )}
            {active.github && (
              <a
                href={active.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-foreground transition hover:bg-white/5"
              >
                Source code
              </a>
            )}
          </div>
        </motion.section>
      </AnimatePresence>
    </div>
  );
}

function NotebookModal() {
  const book = NOTEBOOKS[0];
  const [pageIdx, setPageIdx] = useState(0);
  const page = book.pages[pageIdx];
  return (
    <div className="grid grid-cols-1 md:grid-cols-2">
      <div className="paper-rule bg-parchment p-10 text-ink">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/50">
          {book.title} · {book.subtitle}
        </p>
        <h3 className="mt-3 font-display text-3xl font-bold">{page.title}</h3>
        <AnimatePresence mode="wait">
          <motion.p
            key={page.id}
            initial={{ opacity: 0, rotateY: -8 }}
            animate={{ opacity: 1, rotateY: 0 }}
            exit={{ opacity: 0, rotateY: 8 }}
            transition={{ duration: 0.45, ease: [0.2, 0, 0.2, 1] }}
            className="mt-6 whitespace-pre-line font-display text-lg italic leading-relaxed text-ink/85"
          >
            {page.body}
          </motion.p>
        </AnimatePresence>
      </div>
      <div className="flex flex-col bg-stone-900/40 p-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          Pages
        </p>
        <ul className="mt-4 space-y-2">
          {book.pages.map((p, i) => (
            <li key={p.id}>
              <button
                onClick={() => setPageIdx(i)}
                className={`w-full rounded-md px-3 py-2 text-left text-sm transition ${
                  i === pageIdx
                    ? "bg-amber-glow/10 text-amber-glow"
                    : "text-foreground/75 hover:bg-white/5"
                }`}
              >
                <span className="font-mono text-[10px] text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="ml-3 font-display italic">{p.title}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-4">
          <button
            onClick={() => setPageIdx((i) => Math.max(0, i - 1))}
            disabled={pageIdx === 0}
            className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground transition hover:text-amber-glow disabled:opacity-30"
          >
            ← Previous
          </button>
          <span className="font-mono text-[10px] text-muted-foreground">
            {pageIdx + 1} / {book.pages.length}
          </span>
          <button
            onClick={() => setPageIdx((i) => Math.min(book.pages.length - 1, i + 1))}
            disabled={pageIdx === book.pages.length - 1}
            className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground transition hover:text-amber-glow disabled:opacity-30"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}

function PaperModal({ paper }: { paper: (typeof PAPERS)[number] }) {
  return (
    <div className="bg-parchment p-10 text-ink">
      <div className="flex items-start justify-between">
        <h3 className="font-display text-3xl font-bold">{paper.title}</h3>
        {paper.pinned && (
          <span className="rounded-full bg-amber-glow/30 px-2 py-1 font-mono text-[9px] uppercase tracking-widest text-amber-900">
            Pinned
          </span>
        )}
      </div>
      <p className="mt-6 font-display text-xl italic leading-relaxed text-ink/85">
        {paper.body}
      </p>
      <div className="mt-8 flex flex-wrap gap-2">
        {paper.tags.map((t) => (
          <span
            key={t}
            className="rounded-full border border-ink/15 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-ink/60"
          >
            #{t}
          </span>
        ))}
      </div>
    </div>
  );
}

function PhoneModal() {
  const items = [
    { label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { label: "GitHub", value: "@bhavyadevelops", href: CONTACT.github },
    { label: "LinkedIn", value: "/in/bhavya-chokshi369", href: CONTACT.linkedin },
    { label: "Résumé", value: "Download PDF", href: CONTACT.resume },
  ];
  return (
    <div className="bg-ink p-8">
      <div className="mx-auto max-w-xs">
        <div className="mb-6 text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-amber-glow">
            Now reaching
          </p>
          <h3 className="mt-2 font-display text-2xl italic text-white">Bhavya</h3>
        </div>
        <ul className="space-y-2">
          {items.map((i) => (
            <li key={i.label}>
              <a
                href={i.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/5 bg-white/5 px-4 py-3 transition hover:border-amber-glow/40 hover:bg-white/10"
              >
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  {i.label}
                </span>
                <span className="text-sm text-foreground">{i.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function AchievementsModal() {
  return (
    <div className="p-10">
      <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
        The wall
      </p>
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
        {ACHIEVEMENTS.map((a, i) => (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, y: 12, rotate: [-3, 2, -1, 3][i] ?? 0 }}
            animate={{ opacity: 1, y: 0, rotate: [-3, 2, -1, 3][i] ?? 0 }}
            transition={{ duration: 0.35, delay: i * 0.05 }}
            whileHover={{ y: -4, rotate: 0 }}
            className="border border-neutral-300 bg-neutral-100 p-3 pb-8 shadow-xl"
          >
            <div className="flex aspect-square items-center justify-center bg-stone-200">
              <span className="font-display text-3xl italic text-stone-500">★</span>
            </div>
            <p className="mt-3 text-center text-xs font-semibold text-zinc-800">{a.title}</p>
            <p className="text-center font-mono text-[9px] uppercase tracking-widest text-zinc-500">
              {a.caption}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function GuestbookModal() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <div className="p-8">
      <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
        Guestbook
      </p>
      <h3 className="mt-2 font-display text-2xl italic">Leave a note on the desk</h3>
      <p className="mt-2 text-sm text-muted-foreground">
        Currently a preview — notes aren't saved yet.
      </p>
      {submitted ? (
        <p className="mt-8 rounded-md bg-amber-glow/10 p-4 text-sm text-amber-glow">
          Thanks for stopping by.
        </p>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="mt-6 space-y-3"
        >
          <input
            required
            maxLength={60}
            placeholder="Your name"
            className="w-full rounded-md border border-white/10 bg-white/5 px-4 py-2 text-sm outline-none placeholder:text-muted-foreground focus:border-amber-glow"
          />
          <textarea
            required
            maxLength={280}
            rows={3}
            placeholder="A short note…"
            className="w-full resize-none rounded-md border border-white/10 bg-white/5 px-4 py-2 text-sm outline-none placeholder:text-muted-foreground focus:border-amber-glow"
          />
          <button
            type="submit"
            className="rounded-full bg-amber-glow px-4 py-2 text-xs font-bold text-ink transition hover:bg-white"
          >
            Pin it to the desk
          </button>
        </form>
      )}
    </div>
  );
}
