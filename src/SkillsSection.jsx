// src/SkillsSection.jsx
import React, { useState } from "react";
/* your icons (keep file names as in your project) */
import IconGit from "./assets/icon-git.svg";
import IconJS from "./assets/icon-javscript.svg";
import IconSass from "./assets/icon-sass.svg";
import IconNest from "./assets/icon-nest.svg";
import IconStorybook from "./assets/icon-storybook.svg";
import IconSocket from "./assets/icon-socket.svg";

const SKILLS = [
  { id: "git-1", label: "Git", icon: IconGit },
  { id: "js", label: "Javascript", icon: IconJS },
  { id: "sass-1", label: "Sass/Scss", icon: IconSass },
  { id: "nest-1", label: "Nest.Js", icon: IconNest },
  { id: "storybook-1", label: "Storybook", icon: IconStorybook },
  { id: "nest-2", label: "Nest.Js", icon: IconNest },
  { id: "git-2", label: "Git", icon: IconGit },
  { id: "storybook-2", label: "Storybook", icon: IconStorybook },
  { id: "socket", label: "Socket.io", icon: IconSocket },
  { id: "sass-2", label: "Sass/Scss", icon: IconSass },
];

export default function SkillsSection() {
  // default active skill id
  const [active, setActive] = useState("js");

  return (
    <section id="skills" className="w-full bg-white py-12 md:py-20">
      <div className="max-w-[1440px] mx-auto lg:px-20 px-6">
        {/* Heading */}
        <div className="flex items-baseline justify-start md:justify-center gap-3 mb-8 md:mb-16">
          <h3
            className="font-sora text-[28px] md:text-[48px] font-normal leading-[1.2]"
            style={{ letterSpacing: "-0.02em" }}
          >
            My
          </h3>
          <h2
            className="font-sora text-[28px] md:text-[48px] font-extrabold leading-[1.2]"
            style={{ letterSpacing: "-0.02em" }}
          >
            Skills
          </h2>
        </div>

        {/* MOBILE GRID: only first 6 skills, 2 columns x 3 rows */}
        <div className="grid grid-cols-2 gap-4 md:hidden">
          {SKILLS.slice(0, 6).map((skill) => {
            const isActive = skill.id === active;
            return (
              <button
                key={skill.id}
                onClick={() => setActive(skill.id)}
                aria-pressed={isActive}
                className={`aspect-square flex flex-col items-center justify-center p-4 rounded-lg border-2 focus:outline-none transition-all duration-150
                  ${isActive ? "bg-black border-black text-white shadow-xl" : "bg-white border-black text-black"}
                  hover:shadow-lg`}
              >
                <img
                  src={skill.icon}
                  alt={skill.label}
                  draggable="false"
                  className={`w-10 h-10 object-contain mb-2 transition-filter duration-150 ${isActive ? "filter invert" : ""}`}
                />
                <div
                  className="text-[12px] font-semibold text-center"
                  style={{ letterSpacing: "-0.02em" }}
                >
                  {skill.label}
                </div>
              </button>
            );
          })}
        </div>

        {/* DESKTOP GRID: show all skills, 5 columns x 2 rows */}
        <div className="hidden md:grid grid-cols-5 gap-6 lg:gap-8 max-w-[1200px] mx-auto">
          {SKILLS.map((skill) => {
            const isActive = skill.id === active;
            return (
              <button
                key={skill.id}
                onClick={() => setActive(skill.id)}
                aria-pressed={isActive}
                className={`w-[186px] h-[186px] flex flex-col items-center justify-center p-6 rounded-lg border-2 focus:outline-none transition-transform transition-shadow duration-150
                  ${isActive ? "bg-black border-black text-white shadow-xl scale-[1.01]" : "bg-white border-black text-black"}
                  hover:shadow-lg hover:-translate-y-0.5`}
              >
                <img
                  src={skill.icon}
                  alt={skill.label}
                  draggable="false"
                  className={`w-14 h-14 object-contain mb-4 transition-filter duration-150 ${isActive ? "filter invert" : ""}`}
                />
                <div
                  className="text-[18px] md:text-[20px] font-bold text-center"
                  style={{ letterSpacing: "-0.02em" }}
                >
                  {skill.label}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
