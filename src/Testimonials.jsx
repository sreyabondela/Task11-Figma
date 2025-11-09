/// src/Testimonials.jsx
import React, { useState } from "react";
import Icon1 from "./assets/Ellipse3.svg";
import Icon2 from "./assets/Ellipse2.svg";
import Icon3 from "./assets/Ellipse3.svg";
import QuoteIcon from "./assets/comma.svg";

const testimonials = [
  {
    id: 1,
    name: "Evren Shah",
    role: "Designer",
    text: "I recently had to jump on 10+ different calls across eight different countries to find the right owner.",
    icon: Icon1,
  },
  {
    id: 2,
    name: "Flora Sheen",
    role: "Designer",
    text: "I recently had to jump on 10+ different calls across eight different countries to find the right owner.",
    icon: Icon2,
  },
  {
    id: 3,
    name: "Flora Sheen",
    role: "Designer",
    text: "I recently had to jump on 10+ different calls across eight different countries to find the right owner.",
    icon: Icon3,
  },
];

export default function Testimonials() {
  const [activeCard, setActiveCard] = useState(null);

  const toggleActive = (id) => {
    setActiveCard((prev) => (prev === id ? null : id));
  };

  return (
    <section className="w-full bg-white py-[60px] px-[80px]">
      <div className="max-w-[1280px] mx-auto flex flex-col items-center gap-10">
        {/* Heading */}
        <div className="flex items-center gap-3">
          <h3 className="text-[48px] leading-[56px] tracking-[-0.02em] font-sora font-normal text-black">
            My
          </h3>
          <h2 className="text-[48px] leading-[56px] tracking-[-0.02em] font-sora font-extrabold text-black">
            Testimonials
          </h2>
        </div>

        {/* Cards */}
        <div className="flex flex-wrap justify-center gap-10">
          {testimonials.map((t) => {
            const isActive = activeCard === t.id;

            return (
              <div
                key={t.id}
                onClick={() => toggleActive(t.id)}
                className={`relative w-[370px] h-[398px] rounded-[20px] cursor-pointer 
                  flex flex-col items-center justify-center p-10 gap-6 transition-all duration-300
                  shadow-[0px_6px_8px_-6px_rgba(24,39,75,0.12),_0px_8px_16px_-6px_rgba(24,39,75,0.08)]
                  ${isActive ? "bg-black text-white scale-105" : "bg-white text-black"}
                `}
              >
                {/* Avatar + quote bubble */}
                <div className="relative w-[96px] h-[96px]">
                  <img
                    src={t.icon}
                    alt={t.name}
                    className={`w-[96px] h-[96px] object-cover rounded-full border ${
                      isActive ? "border-white" : "border-black"
                    }`}
                    draggable="false"
                  />
                  {/* Quote bubble */}
                  <img
                    src={QuoteIcon}
                    alt="Quote Icon"
                    className={`absolute w-[30px] h-[30px] right-[0px] bottom-[0px] ${
                      isActive ? "invert" : ""
                    }`}
                  />
                </div>

                {/* Text */}
                <p
                  className={`text-center text-[16px] leading-[20px] max-w-[290px] tracking-[0.02em] ${
                    isActive ? "text-white/90" : "text-[#404040]"
                  }`}
                >
                  {t.text}
                </p>

                {/* Divider */}
                <div
                  className={`w-[120px] h-[2px] ${
                    isActive ? "bg-white" : "bg-black"
                  }`}
                ></div>

                {/* Name */}
                <h4
                  className={`font-sora text-[20px] leading-[24px] font-semibold tracking-[-0.02em] ${
                    isActive ? "text-white" : "text-[#404040]"
                  }`}
                >
                  {t.name}
                </h4>

                {/* Role */}
                <p
                  className={`text-[16px] leading-[20px] font-semibold tracking-[-0.02em] ${
                    isActive ? "text-white/80" : "text-[#71717A]"
                  }`}
                >
                  {t.role}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
