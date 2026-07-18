"use client";

import { useEffect, useState } from "react";
import { organizeThought } from "@/lib/api-organizer";
import { clearThought, loadThought, saveThought } from "@/lib/storage";
import type { SavedThought } from "@/lib/thought";

type Screen = "night" | "resting" | "morning";

const MAX_LENGTH = 1000;

function Mark({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] ${dark ? "text-[#4e4966]" : "text-white/55"}`}>
      <span className={`grid size-7 place-items-center rounded-full border ${dark ? "border-[#423d5a]/20 bg-white/45" : "border-white/15 bg-white/[0.04]"}`}>
        <svg viewBox="0 0 24 24" className="size-3.5" fill="none" aria-hidden="true">
          <path d="M16.8 15.7A7.8 7.8 0 0 1 8.3 7.2a7.8 7.8 0 1 0 8.5 8.5Z" fill="currentColor" />
        </svg>
      </span>
      Outside the Box
    </div>
  );
}

function NightScreen({ onSaved }: { onSaved: (thought: SavedThought) => void }) {
  const [value, setValue] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isCaptureOpen, setIsCaptureOpen] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!value.trim() || isSaving) return;

    setIsSaving(true);
    setError(null);

    try {
      const organized = await organizeThought(value);
      const thought: SavedThought = {
        id: crypto.randomUUID(),
        originalThought: value,
        createdAt: new Date().toISOString(),
        organized,
      };
      saveThought(thought);
      setIsSaved(true);
      window.setTimeout(() => onSaved(thought), 900);
    } catch (organizeError) {
      setError(organizeError instanceof Error ? organizeError.message : "We couldn’t organize this thought. Please try again.");
      setIsSaving(false);
    }
  }

  if (isSaved) {
    return (
      <main className="grid min-h-dvh place-items-center bg-black px-6 text-white">
        <p className="saved-fade text-sm tracking-[0.08em] text-white/55">Saved.</p>
      </main>
    );
  }

  return (
    <main
      className="min-h-dvh bg-black px-5 text-white sm:px-8"
      onClick={() => setIsCaptureOpen(true)}
      onKeyDown={(event) => {
        if (!isCaptureOpen && (event.key === "Enter" || event.key === " ")) setIsCaptureOpen(true);
      }}
      role={isCaptureOpen ? undefined : "button"}
      tabIndex={isCaptureOpen ? undefined : 0}
    >
      {!isCaptureOpen ? (
        <div className="grid min-h-dvh place-items-center">
          <p className="tap-cue text-center text-xs tracking-[0.05em] text-white/20">Tap anywhere to capture a thought</p>
        </div>
      ) : (
        <section className="capture-reveal mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center py-10" onClick={(event) => event.stopPropagation()}>
          <h1 className="max-w-sm text-2xl font-normal tracking-[-0.02em] text-white/85 sm:text-3xl">
            This might matter tomorrow.
          </h1>
          <form onSubmit={handleSubmit} className="mt-9">
            <div className="border-b border-white/20 focus-within:border-white/55">
              <label htmlFor="night-thought" className="sr-only">Your nighttime thought</label>
              <textarea
                id="night-thought"
                value={value}
                maxLength={MAX_LENGTH}
                rows={6}
                onChange={(event) => setValue(event.target.value)}
                placeholder="Type whatever is on your mind…"
                className="min-h-44 w-full resize-none bg-transparent py-4 text-base leading-7 text-white outline-none placeholder:text-white/20"
                autoFocus
              />
              <div className="flex items-center justify-between pb-3">
                <span className="text-[11px] tabular-nums text-white/25">{value.length} / {MAX_LENGTH}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={!value.trim() || isSaving}
              className="mt-6 flex h-13 w-full items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-black transition hover:bg-white/90 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-20"
            >
              {isSaving ? "Saving…" : "Save"}
            </button>
            {error && <p role="alert" className="mt-3 text-center text-xs text-red-300/80">{error}</p>}
          </form>
        </section>
      )}
    </main>
  );
}

function RestingScreen({ onPreview, onNew }: { onPreview: () => void; onNew: () => void }) {
  return (
    <main className="min-h-dvh bg-black px-5 text-white sm:px-8">
      <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-end pb-8">
        <button onClick={onPreview} className="h-12 w-full rounded-full border border-white/15 text-sm text-white/55 transition hover:border-white/30 hover:text-white/80 active:scale-[0.99]">
          Preview morning
        </button>
        <button onClick={onNew} className="mt-2 px-5 py-2 text-xs text-white/20 transition hover:text-white/45">Start over</button>
      </div>
    </main>
  );
}

function MorningScreen({ thought, onNew }: { thought: SavedThought; onNew: () => void }) {
  const date = new Intl.DateTimeFormat("en", { month: "long", day: "numeric" }).format(new Date(thought.createdAt));

  return (
    <main className="morning-glow min-h-dvh px-5 py-6 text-[#25233a] sm:px-8">
      <div className="mx-auto flex min-h-[calc(100dvh-3rem)] w-full max-w-md flex-col">
        <header className="flex items-center justify-between">
          <Mark dark />
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6a647f]">{date}</span>
        </header>

        <section className="screen-rise flex flex-1 flex-col py-12">
          <div className="mb-8 flex items-center gap-3 text-[#d27d4d]">
            <svg viewBox="0 0 48 48" className="size-10" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <circle cx="24" cy="24" r="7" fill="currentColor" stroke="none" />
              <path d="M24 5v6M24 37v6M5 24h6M37 24h6M10.6 10.6l4.2 4.2M33.2 33.2l4.2 4.2M37.4 10.6l-4.2 4.2M14.8 33.2l-4.2 4.2" />
            </svg>
            <span className="text-xs font-bold uppercase tracking-[0.2em]">Good morning</span>
          </div>

          <h1 className="font-serif text-[3.35rem] leading-[0.98] tracking-[-0.03em] sm:text-6xl">{thought.organized.title}</h1>

          <div className="mt-9 border-l-2 border-[#9a8fe0] pl-5">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#7a738e]">The thought, made clearer</p>
            <p className="text-lg leading-8 text-[#37334d]">{thought.organized.cleanedUpThought}</p>
          </div>

          <div className="mt-8 rounded-[1.6rem] border border-white/70 bg-white/55 p-5 shadow-[0_18px_50px_rgba(65,51,91,0.08)] backdrop-blur-sm">
            <div className="mb-3 flex items-center gap-2 text-[#756ac1]">
              <span className="grid size-7 place-items-center rounded-full bg-[#e9e4ff] text-sm" aria-hidden="true">→</span>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em]">One next step</p>
            </div>
            <p className="text-base font-semibold leading-6 text-[#2d2a43]">{thought.organized.oneNextStep}</p>
          </div>

          <section className="mt-7 border-t border-[#39334f]/10 pt-5">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#716b82]">
              Your original nighttime thought
            </h2>
            <p className="mt-4 whitespace-pre-wrap rounded-2xl bg-[#302c46]/[0.055] p-4 text-sm italic leading-6 text-[#656074]">“{thought.originalThought}”</p>
          </section>

          <button onClick={onNew} className="mt-8 h-12 w-full rounded-full border border-[#322d48]/15 text-sm font-bold text-[#39354e] transition hover:bg-white/40 active:scale-[0.99]">Leave a new thought tonight</button>
        </section>
      </div>
    </main>
  );
}

export function ThoughtFlow() {
  const [screen, setScreen] = useState<Screen>("night");
  const [thought, setThought] = useState<SavedThought | null>(null);

  useEffect(() => {
    const restore = window.setTimeout(() => {
      const saved = loadThought();
      if (saved) {
        setThought(saved);
        setScreen("resting");
      }
    }, 0);

    return () => window.clearTimeout(restore);
  }, []);

  function handleSaved(saved: SavedThought) {
    setThought(saved);
    setScreen("resting");
  }

  function handleNew() {
    clearThought();
    setThought(null);
    setScreen("night");
  }

  if (screen === "resting" && thought) {
    return <RestingScreen onPreview={() => setScreen("morning")} onNew={handleNew} />;
  }

  if (screen === "morning" && thought) {
    return <MorningScreen thought={thought} onNew={handleNew} />;
  }

  return <NightScreen onSaved={handleSaved} />;
}
