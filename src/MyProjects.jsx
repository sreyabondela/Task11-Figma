import React from "react";
import Project1 from "./assets/profile-pic.png";
import Project2 from "./assets/mock-up.png";
import Project3 from "./assets/banner-mockup.png";
const projects = [
  {
    id: "p1",
    title: "Crypto Screener Application",
    number: "01",
    description:
      "I'm Flora Sheen Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to specimen book.",
    img: Project1,
  },
  {
    id: "p2",
    title: "Euphoria - Ecommerce (Apparels) Website Template",
    number: "02",
    description:
      "I'm Flora Sheen Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to specimen book.",
    img: Project2,
  },
  {
    id: "p3",
    title: "Blog Website Template",
    number: "03",
    description:
      "I'm Flora Sheen Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to specimen book.",
    img: Project3,
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="bg-black py-12 md:py-20">
      <div className="max-w-[1440px] mx-auto lg:px-20 px-6">
        <h2 className="text-4xl text-center mb-12 font-sora text-white">
          My <span className="font-[800]">Projects</span>
        </h2>
        {/* Project Cards */}
        <div className="max-w-[1200px] mx-auto space-y-16">
          {projects.map((p, idx) => {
            const imgFirst = idx % 2 === 0; // alternate layout on desktop
            return (
              <article
                key={p.id}
                className={`flex flex-col gap-10 items-center ${
                  imgFirst ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                {/* Image */}
                <div className="w-full lg:w-1/2 flex justify-center">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full max-w-[520px] rounded-xl object-cover shadow-lg"
                    draggable="false"
                  />
                </div>

                {/* Project Details */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center text-white px-2 lg:px-10">
                  <div
                    className="font-extrabold mb-4 text-[40px] md:text-[64px] leading-[1] text-white-600 font-sora"
                    style={{ letterSpacing: "-0.03em" }}
                  >
                    {p.number}
                  </div>
                  {/* Project Title */}
                  <h3
                    className="text-2xl md:text-3xl font-bold mb-4"
                    style={{ letterSpacing: "-0.02em" }}
                  >
                    {p.title}
                  </h3>
                  <p className="text-zinc-400 mb-6 text-[15px] md:text-[16px] leading-relaxed">
                    {p.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
