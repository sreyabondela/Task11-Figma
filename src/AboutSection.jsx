// src/AboutSection.jsx
import React from "react";
import GroupImg from "./assets/Group.png"; // framed group illustration

export default function AboutSection() {
  return (
    <section id="about" className="w-full bg-white py-20">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-20 flex flex-col lg:flex-row items-center gap-10">
        {/* Left framed image (desktop) */}
        <div className="w-full lg:w-1/2">
          <div className="relative max-w-[520px] mx-auto lg:mx-0">
            <div className="rounded-lg border-4 border-black p-6">
              <img
                src={GroupImg}
                alt="About illustration"
                className="block w-full h-auto object-contain select-none"
                draggable="false"
              />
            </div>
          </div>
        </div>

        {/* Right text block */}
        <div className="w-full lg:w-1/2">
          <h2 className="text-4xl md:text-5xl font-sora font-[800] mb-6">
            About <span className="font-[800]">Me</span>
          </h2>

          <div className="text-zinc-600 space-y-6 leading-7">
            <p>
              I'm a passionate, self-proclaimed designer who specializes in full
              stack development (React.js & Node.js). I am very enthusiastic
              about bringing the technical and visual aspects of digital
              products to life. User experience, pixel perfect design, and
              writing clear, readable, highly performant code matters to me.
            </p>

            <p>
              I began my journey as a web developer in 2015, and since then,
              I've continued to grow and evolve as a developer, taking on new
              challenges and learning the latest technologies along the way.
              Now, in my early thirties, 7 years after starting my web
              development journey, I'm building cutting-edge web applications
              using modern technologies such as Next.js, TypeScript, NestJS,
              Tailwind CSS, Supabase and much more.
            </p>

            <p>
              When I'm not in full-on developer mode, you can find me hovering
              around on Twitter or Indie Hackers, witnessing the journey of
              early startups or enjoying some free time. You can follow me on
              Twitter where I share tech-related bites and build in public, or
              you can follow me on GitHub.
            </p>

            <div className="flex gap-6 mt-6 text-sm text-zinc-500">
              <div>Started in 2015</div>
              <div>•</div>
              <div>Full-stack / Design</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
