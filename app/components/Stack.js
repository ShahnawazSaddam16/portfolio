"use client";
import React, { useState } from "react";
import { FaNodeJs, FaReact, FaPython, FaCss3Alt } from "react-icons/fa";
import {
  SiHtml5,
  SiTailwindcss,
  SiJavascript,
  SiTypescript,
  SiNextdotjs,
  SiExpo,
  SiExpress,
  SiScikitlearn,
  SiC,
  SiCplusplus,
  SiNumpy,
  SiPandas,
  SiDocker,
  SiNginx,
  SiGithub,
  SiMongodb,
  SiMysql,
} from "react-icons/si";

const categories = [
  {
    title: "Frontend",
    text: "Interfaces for the web and mobile",
    groups: [
      {
        label: "Website",
        wide: true,
        skills: [
          { name: "Next.js", Icon: SiNextdotjs, color: "#ffffff" },
          { name: "React", Icon: FaReact, color: "#22d3ee" },
          { name: "TypeScript", Icon: SiTypescript, color: "#3b82f6" },
          { name: "JavaScript", Icon: SiJavascript, color: "#facc15" },
          { name: "Tailwind", Icon: SiTailwindcss, color: "#38bdf8" },
          { name: "HTML", Icon: SiHtml5, color: "#f97316" },
          { name: "CSS", Icon: FaCss3Alt, color: "#60a5fa" },
        ],
      },
      {
        label: "Mobile app",
        skills: [
          { name: "React Native", Icon: FaReact, color: "#a78bfa" },
          { name: "Expo", Icon: SiExpo, color: "#ffffff" },
          { name: "NativeWind", Icon: SiTailwindcss, color: "#38bdf8" },
        ],
      },
    ],
  },
  {
    title: "Backend",
    text: "APIs, programming and data tools",
    groups: [
      {
        label: "Server",
        skills: [
          { name: "Node.js", Icon: FaNodeJs, color: "#22c55e" },
          { name: "Express", Icon: SiExpress, color: "#e5e7eb" },
        ],
      },
      {
        label: "Languages and data",
        wide: true,
        skills: [
          { name: "Python", Icon: FaPython, color: "#facc15" },
          { name: "C", Icon: SiC, color: "#60a5fa" },
          { name: "C++", Icon: SiCplusplus, color: "#3b82f6" },
          { name: "Scikit-learn", Icon: SiScikitlearn, color: "#f97316" },
          { name: "NumPy", Icon: SiNumpy, color: "#60a5fa" },
          { name: "Pandas", Icon: SiPandas, color: "#a5b4fc" },
        ],
      },
    ],
  },
  {
    title: "DevOps",
    text: "Shipping and running applications",
    groups: [
      {
        label: "Deployment and version control",
        skills: [
          { name: "Docker", Icon: SiDocker, color: "#38bdf8" },
          { name: "Nginx", Icon: SiNginx, color: "#22c55e" },
          { name: "GitHub", Icon: SiGithub, color: "#ffffff" },
        ],
      },
    ],
  },
  {
    title: "Database",
    text: "Storing and querying data",
    groups: [
      {
        label: "Databases",
        skills: [
          { name: "MongoDB", Icon: SiMongodb, color: "#22c55e" },
          { name: "MySQL", Icon: SiMysql, color: "#60a5fa" },
        ],
      },
    ],
  },
];

const Skills = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  return (
    <section id="skills" className="py-20 px-5 max-w-5xl mx-auto">
      <style>{`
        @keyframes skProgress { from { transform: scaleX(0) } to { transform: scaleX(1) } }
        @keyframes skIn { from { opacity: 0; transform: translateY(14px) } to { opacity: 1; transform: translateY(0) } }
        .sk-progress { transform-origin: left; animation: skProgress 5s linear forwards }
        .sk-in { animation: skIn .6s cubic-bezier(.22,1,.36,1) both }
        @media (prefers-reduced-motion: reduce) { .sk-progress, .sk-in { animation: none } }
      `}</style>

      <div className="text-center mb-10">
        <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight text-white font-[family-name:var(--font-poppins)]">
          Tech Stack
        </h2>
        <p className="mt-3 text-gray-400 text-sm sm:text-base font-[family-name:var(--font-inter)]">
          Technologies and tools I use to build scalable solutions
        </p>
      </div>

      <div
        onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        className="rounded-3xl border border-white/10 bg-slate-900/60 backdrop-blur-xl p-4 sm:p-8"
      >
        <div className="grid grid-cols-4 gap-2 sm:gap-4">
          {categories.map((category, i) => (
            <button
              key={category.title}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={active === i}
              className={`pt-1 text-left text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                active === i ? "text-white" : "text-gray-500 hover:text-gray-300"
              }`}
            >
              <span className="block h-0.5 mb-3 rounded-full bg-white/10 overflow-hidden">
                {active === i && (
                  <span
                    className="sk-progress block h-full bg-cyan-400"
                    style={{ animationPlayState: paused ? "paused" : "running" }}
                    onAnimationEnd={() => setActive((i + 1) % categories.length)}
                  />
                )}
              </span>
              {category.title}
            </button>
          ))}
        </div>

        <div className="grid mt-8">
          {categories.map((category, i) => (
            <div
              key={category.title}
              className={`[grid-area:1/1] min-w-0 ${active === i ? "visible" : "invisible"}`}
            >
              <p className={`mb-5 text-sm text-gray-400 ${active === i ? "sk-in" : ""}`}>
                {category.text}
              </p>
              <div className={`grid gap-4 ${category.groups.length > 1 ? "md:grid-cols-5" : ""}`}>
                {category.groups.map((group, g) => (
                  <div
                    key={group.label}
                    className={`rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5 ${
                      category.groups.length > 1 ? (group.wide ? "md:col-span-3" : "md:col-span-2") : ""
                    } ${active === i ? "sk-in" : ""}`}
                    style={{ animationDelay: `${g * 0.12}s` }}
                  >
                    <h3 className="mb-4 text-sm font-semibold text-cyan-300 font-[family-name:var(--font-poppins)]">
                      {group.label}
                    </h3>
                    <ul className="flex flex-wrap gap-2 sm:gap-3">
                      {group.skills.map(({ name, Icon, color }, s) => (
                        <li
                          key={name}
                          className={active === i ? "sk-in" : ""}
                          style={{ animationDelay: `${0.15 + g * 0.12 + s * 0.05}s` }}
                        >
                          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/60 px-3 py-2 sm:px-4 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-400/50">
                            <Icon className="text-lg shrink-0" style={{ color }} aria-hidden="true" />
                            <span className="text-xs sm:text-sm text-gray-200 font-[family-name:var(--font-inter)]">
                              {name}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;