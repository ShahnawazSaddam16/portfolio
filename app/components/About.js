"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

const items = [
  { date: "Early 2025", title: "Web foundations", desc: "Learned the basics of how websites are built and styled.", tags: ["HTML", "CSS"] },
  { date: "Spring 2025", title: "Logic and interactivity", desc: "Started building small interactive projects and learning how logic and code work together.", tags: ["Programming logic", "Mini projects"] },
  { date: "Mid 2025", title: "Full web applications", desc: "Built complete web applications with modern tools and real features like dashboards and authentication.", tags: ["Dashboards", "Authentication"] },
  { date: "Summer 2025", title: "Shipping to servers", desc: "Launched multiple real projects and ran them on my own Linux servers.", tags: ["Linux", "Deployment"] },
  { date: "Late 2025", title: "Production quality", desc: "Deepened focus on performance, Core Web Vitals and production-grade code quality.", tags: ["Performance", "Core Web Vitals"] },
  { date: "March 2026", title: "Hack for Humanity", desc: "Placed 37th out of 775 participants with EcoTracker, a solo-built waste classifier with gamified impact tracking.", tags: ["EcoTracker", "Solo build"] },
  { date: "June 2026", title: "Freelance debut", desc: "Completed my first client project and started my journey as a freelancer.", tags: ["Client work", "Freelancing"] },
  { date: "July 2026", title: "Retrieval-augmented generation", desc: "Worked on RAG, connecting language models to real documents for grounded answers.", tags: ["RAG", "Embeddings"] },
  { date: "August 2026", title: "Building systems", desc: "Moved from single features to designing and building complete systems.", tags: ["System design", "Architecture"] },
  { date: "September 2026", title: "Social media app", desc: "Built a social media application, bringing frontend and backend together.", tags: ["Social app", "Full stack"] },
  { date: "Now", title: "Discovering agentic AI", desc: "Exploring agents that plan, use tools and complete multi-step tasks.", tags: ["Agents", "Tool use"] },
  { date: "Next", title: "ML audio research", desc: "Building an end-to-end ML audio pipeline for speaker diarization and publishing original research.", tags: ["Speaker diarization", "Research"] },
];

const center = (box, child) => {
  if (!box || !child) return;
  box.scrollTo({ left: child.offsetLeft + child.offsetWidth / 2 - box.clientWidth / 2, behavior: "smooth" });
};

const LearningTimeline = () => {
  const [active, setActive] = useState(0);
  const railRef = useRef(null);
  const trackRef = useRef(null);
  const rootRef = useRef(null);
  const [auto, setAuto] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAuto(false);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || hovered || !visible) return;
    const timer = setTimeout(() => goTo((active + 1) % items.length), 3000);
    return () => clearTimeout(timer);
  }, [active, auto, hovered, visible]);

  useEffect(() => {
    center(railRef.current, railRef.current?.children[active]);
  }, [active]);

  const goTo = (i) => center(trackRef.current, trackRef.current?.children[i]);

  const handleScroll = () => {
    const track = trackRef.current;
    const middle = track.scrollLeft + track.clientWidth / 2;
    const distances = Array.from(track.children, (card) =>
      Math.abs(card.offsetLeft + card.offsetWidth / 2 - middle),
    );
    setActive(distances.indexOf(Math.min(...distances)));
  };

  const arrow =
    "w-11 h-11 flex items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-cyan-400 hover:text-cyan-300 disabled:opacity-30 disabled:pointer-events-none cursor-pointer";

  return (
    <div ref={rootRef} className="max-w-6xl mx-auto px-4 sm:px-8 pb-20">
      <div className="text-center mb-10">
        <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white font-[family-name:var(--font-poppins)]">
          Learning Timeline
        </h2>
        <p className="mt-3 text-sm sm:text-base text-gray-400">
          From my first web page to agentic AI
        </p>
      </div>

      <div ref={railRef} className="relative flex overflow-x-auto [scrollbar-width:none] pb-2">
        {items.map((item, i) => (
          <button
            key={item.date}
            type="button"
            onClick={() => goTo(i)}
            aria-current={active === i ? "step" : undefined}
            className="relative shrink-0 w-32 flex flex-col items-center gap-3 cursor-pointer"
          >
            <span className={`text-xs font-medium transition-colors ${active === i ? "text-white" : "text-gray-500"}`}>
              {item.date}
            </span>
            <svg viewBox="0 0 128 24" className="w-full h-6" aria-hidden="true">
              <line x1={i === 0 ? 64 : 0} y1="12" x2="64" y2="12" strokeWidth="2" className={i <= active ? "stroke-cyan-400" : "stroke-slate-700"} />
              <line x1="64" y1="12" x2={i === items.length - 1 ? 64 : 128} y2="12" strokeWidth="2" className={i < active ? "stroke-cyan-400" : "stroke-slate-700"} />
              {active === i && (
                <circle cx="64" cy="12" r="6" className="fill-none stroke-cyan-400 animate-ping origin-center" />
              )}
              <circle cx="64" cy="12" r="5" className={i <= active ? "fill-cyan-400" : "fill-slate-700"} />
            </svg>
          </button>
        ))}
      </div>

      <div
        ref={trackRef}
        onScroll={handleScroll}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onPointerDown={() => setHovered(true)}
        onPointerUp={(e) => e.pointerType !== "mouse" && setHovered(false)}
        onPointerCancel={() => setHovered(false)}
        className="relative flex gap-5 overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] py-6 px-[9%] sm:px-[calc(50%-190px)]"
      >
        {items.map((item, i) => (
          <article
            key={item.date}
            className={`shrink-0 snap-center w-[82%] sm:w-[380px] rounded-3xl border p-6 sm:p-8 flex flex-col transition-all duration-500 ${
              active === i
                ? "border-cyan-400/50 bg-slate-900 shadow-[0_20px_50px_-25px_rgba(34,211,238,0.6)]"
                : "border-white/10 bg-slate-900/50 opacity-40 scale-95"
            }`}
          >
            <p className="text-sm font-medium text-cyan-300">{item.date}</p>
            <h3 className="mt-2 text-xl sm:text-2xl font-semibold text-white">{item.title}</h3>
            <p className="mt-3 mb-6 text-sm leading-relaxed text-gray-400">{item.desc}</p>
            <ul className="mt-auto flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <li key={tag} className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-300">
                  {tag}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="flex items-center justify-center gap-5">
        <button type="button" onClick={() => goTo(active - 1)} disabled={active === 0} aria-label="Previous milestone" className={arrow}>
          <ChevronLeft size={20} />
        </button>
        <span className="text-sm text-gray-500 tabular-nums">
          {active + 1} of {items.length}
        </span>
        <button type="button" onClick={() => goTo(active + 1)} disabled={active === items.length - 1} aria-label="Next milestone" className={arrow}>
          <ChevronRight size={20} />
        </button>
        <button type="button" onClick={() => setAuto(!auto)} aria-label={auto ? "Pause auto scroll" : "Start auto scroll"} className={arrow}>
          {auto ? <Pause size={18} /> : <Play size={18} />}
        </button>
      </div>
    </div>
  );
};

export default LearningTimeline;