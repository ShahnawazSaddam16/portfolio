"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Code2, Trophy } from "lucide-react";
import Image from "next/image";
import {
  SiNextdotjs,
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiTailwindcss,
  SiExpress,
  SiMysql,
  SiC,
  SiPython,
} from "react-icons/si";

const messages = [
  "Full Stack Developer",
  "Web Developer",
  "React-Native Developer",
  "Software Engineer",
];

const techs = [
  { name: "Next.js", Icon: SiNextdotjs, color: "#ffffff", bg: "#000000", code: "export default function Page()" },
  { name: "React", Icon: SiReact, color: "#61dafb", bg: "#0b1f2a", code: "const [state, setState] = useState()" },
  { name: "Node.js", Icon: SiNodedotjs, color: "#6cc24a", bg: "#0d1f12", code: "http.createServer(app)" },
  { name: "MongoDB", Icon: SiMongodb, color: "#00ed64", bg: "#001e2b", code: "db.users.find({ active: true })" },
  { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#38bdf8", bg: "#0f172a", code: 'className="flex gap-4"' },
  { name: "React-Native", Icon: SiReact, color: "#a78bfa", bg: "#1a1033", code: "<View><Text>Hello</Text></View>" },
  { name: "Express", Icon: SiExpress, color: "#e5e7eb", bg: "#18181b", code: 'app.get("/api", handler)' },
  { name: "SQL", Icon: SiMysql, color: "#f6a821", bg: "#0a2233", code: "SELECT * FROM projects;" },
  { name: "C Language", Icon: SiC, color: "#8fb4ff", bg: "#0c1638", code: "#include <stdio.h>" },
  { name: "Python", Icon: SiPython, color: "#ffd43b", bg: "#10243a", code: "def build(idea):" },
];

const drops = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2;
  const distance = i % 2 ? 150 : 115;
  return {
    x: Math.round(Math.cos(angle) * distance),
    y: Math.round(Math.sin(angle) * distance),
    r: i % 2 ? 4 : 7,
  };
});

const TechShowcase = () => {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const tech = techs[index];
  const { Icon } = tech;

  useEffect(() => {
    if (length < tech.name.length) {
      const typing = setTimeout(() => setLength(length + 1), length === 0 ? 800 : 80);
      return () => clearTimeout(typing);
    }
    const next = setTimeout(() => {
      setLength(0);
      setIndex((index + 1) % techs.length);
    }, 2000);
    return () => clearTimeout(next);
  }, [length, index, tech.name.length]);

  return (
    <div className="w-full max-w-[280px] sm:max-w-[340px] mx-auto lg:mr-0">
      <style>{`
        @keyframes tsRise { 0% { transform: translateY(170%) scale(.4); opacity: 0 } 70% { transform: translateY(-12%) scale(1.12); opacity: 1 } 85% { transform: translateY(4%) scale(.96) } 100% { transform: translateY(0) scale(1); opacity: 1 } }
        @keyframes tsRing { 0% { transform: scale(.3); opacity: .9 } 100% { transform: scale(1.8); opacity: 0 } }
        @keyframes tsDrop { 0% { transform: translate(0, 0) scale(1); opacity: 1 } 100% { transform: translate(var(--x), var(--y)) scale(0); opacity: 0 } }
        @keyframes tsSpin { to { transform: rotate(360deg) } }
        .ts-rise { animation: tsRise .8s cubic-bezier(.2,.8,.2,1) both }
        .ts-ring { transform-origin: 200px 200px; opacity: 0; animation: tsRing 1.1s ease-out .55s forwards }
        .ts-drop { opacity: 0; animation: tsDrop .9s ease-out .55s forwards }
        .ts-spin { transform-origin: 200px 200px; animation: tsSpin 24s linear infinite }
        @media (prefers-reduced-motion: reduce) { .ts-rise, .ts-spin { animation: none } .ts-ring, .ts-drop { display: none } }
      `}</style>

      <div
        className="relative w-full aspect-square rounded-3xl overflow-hidden border transition-colors duration-700"
        style={{ backgroundColor: tech.bg, borderColor: `${tech.color}40`, boxShadow: `0 24px 60px -24px ${tech.color}55` }}
      >
        <svg key={index} viewBox="0 0 400 400" className="absolute inset-0 w-full h-full" aria-hidden="true">
          <circle className="ts-spin" cx="200" cy="200" r="150" fill="none" stroke={tech.color} strokeOpacity="0.2" strokeDasharray="4 14" />
          {[0, 0.15, 0.3].map((delay) => (
            <circle
              key={delay}
              className="ts-ring"
              style={{ animationDelay: `${0.55 + delay}s` }}
              cx="200"
              cy="200"
              r="90"
              fill="none"
              stroke={tech.color}
              strokeWidth="3"
            />
          ))}
          {drops.map((drop, i) => (
            <circle
              key={i}
              className="ts-drop"
              style={{ "--x": `${drop.x}px`, "--y": `${drop.y}px` }}
              cx="200"
              cy="200"
              r={drop.r}
              fill={tech.color}
            />
          ))}
        </svg>

        <div key={tech.name} className="absolute inset-0 flex items-center justify-center pb-10">
          <Icon className="ts-rise w-1/3 h-1/3" style={{ color: tech.color }} role="img" aria-label={tech.name} />
        </div>

        <div className="absolute bottom-5 inset-x-4 text-center">
          <p className="text-xl sm:text-2xl font-semibold min-h-8 font-[family-name:var(--font-poppins)]" style={{ color: tech.color }}>
            {tech.name.slice(0, length)}
            <span className="animate-pulse ml-1">▌</span>
          </p>
          <p className="text-[11px] sm:text-xs text-gray-400 mt-1 truncate font-[family-name:var(--font-jetbrains-mono)]">
            {tech.code}
          </p>
        </div>
      </div>

      <p className="text-gray-500 text-xs mt-4 flex items-center justify-center gap-2 font-[family-name:var(--font-inter)]">
        <Code2 className="w-4 h-4" />
        Currently working with
      </p>
    </div>
  );
};

const Home_ = () => {
  const [text, setText] = useState("");
  const [msgIndex, setMsgIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = messages[msgIndex];
    const speed = isDeleting ? 40 : 80;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(current.slice(0, charIndex + 1));
        setCharIndex((prev) => prev + 1);
        if (charIndex + 1 === current.length) {
          setTimeout(() => setIsDeleting(true), 1200);
        }
      } else {
        setText(current.slice(0, charIndex - 1));
        setCharIndex((prev) => prev - 1);
        if (charIndex - 1 === 0) {
          setIsDeleting(false);
          setMsgIndex((prev) => (prev + 1) % messages.length);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, msgIndex]);

  return (
    <section className="min-h-screen flex items-center px-5 sm:px-8 lg:px-16 pt-24 pb-16 relative overflow-hidden">
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-14 lg:gap-12 items-center">
        <div className="min-w-0 flex flex-col items-center lg:items-start text-center lg:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-7">
            <div className="w-16 h-16 shrink-0 rounded-full overflow-hidden ring-1 ring-white/15 ring-offset-4 ring-offset-transparent">
              <Image
                src="/shahnawaz.jpeg"
                alt="Shahnawaz Saddam Butt"
                width={128}
                height={128}
                className="object-cover w-full h-full"
              />
            </div>
            <p className="min-h-6 text-sm sm:text-base font-medium text-cyan-300 font-[family-name:var(--font-jetbrains-mono)]">
              {text}
              <span className="animate-pulse ml-1">|</span>
            </p>
          </div>

          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-tight text-white font-[family-name:var(--font-poppins)]">
            Shahnawaz Saddam Butt
          </h1>

          <p className="mt-4 text-lg sm:text-xl text-gray-300 font-[family-name:var(--font-sora)]">
            Building beautiful and scalable digital solutions
          </p>

          <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-gray-400 font-[family-name:var(--font-inter)]">
            I create fast, fully responsive web applications with React, Next.js
            and full-stack development, focused on user experience and
            performance.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <Link
              href="/About"
              className="px-7 py-3 rounded-full bg-white text-slate-900 text-sm font-semibold hover:bg-cyan-100 transition-colors font-[family-name:var(--font-inter)]"
            >
              View My Work
            </Link>
            <Link
              href="/Contact"
              className="px-7 py-3 rounded-full border border-white/20 text-white text-sm font-semibold hover:border-cyan-400 hover:text-cyan-300 transition-colors font-[family-name:var(--font-inter)]"
            >
              Get In Touch
            </Link>
          </div>

          <div className="mt-10 pt-6 w-full max-w-xl border-t border-white/10 flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
            <Trophy className="w-6 h-6 shrink-0 text-amber-400" />
            <div className="sm:text-left">
              <p className="text-sm font-semibold text-gray-200">
                37th rank among 786 participants
              </p>
              <p className="text-xs text-gray-500">Hackathons and achievements</p>
            </div>
            <a
              href="https://devpost.com/software/ecotracker-p05z4d"
              target="_blank"
              rel="noopener noreferrer"
              className="sm:ml-auto inline-flex items-center gap-1 text-sm font-medium text-cyan-300 hover:text-cyan-200"
            >
              View Project <ArrowRight size={16} />
            </a>
          </div>
        </div>

        <TechShowcase />
      </div>
    </section>
  );
};

export default Home_;