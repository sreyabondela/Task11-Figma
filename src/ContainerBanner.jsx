import React from "react";
import BannerImage from "./assets/Banner.png";
import IconFacebook from "./assets/Socialicon1.svg";
import IconInstagram from "./assets/Socialicon2.svg";
import IconTwitter from "./assets/Socialicon3.svg";
import IconLinkedIn from "./assets/Socialicon4.svg";

export default function HeroBanner() {
  const socialIcons = [
    { src: IconFacebook, label: "Facebook", dark: true },
    { src: IconInstagram, label: "Instagram", dark: false },
    { src: IconTwitter, label: "Twitter", dark: false },
    { src: IconLinkedIn, label: "LinkedIn", dark: false },
  ];

  return (
    <section
      id="hero"
      className="w-full bg-white pt-20 pb-10 md:pt-28 md:pb-16 font-sora"
    >
      <div className="max-w-[1440px] mx-auto lg:px-20 px-6">
        {/* Desktop Layout */}
        <div className="hidden md:flex flex-row items-center justify-between gap-16">
          {/* Left Content */}
          <div className="w-full md:w-[600px] flex flex-col items-start gap-8">
            {/* Text Content */}
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="font-normal text-[48px] leading-[1.2] text-black">
                  Hello I’m
                </span>
                <span className="font-extrabold text-[48px] leading-[1.2] text-black">
                  Flora Sheen.
                </span>
              </div>

              <div className="flex flex-wrap items-baseline gap-2">
                <span className="font-extrabold text-[48px] leading-[1.2] text-black">
                  Frontend
                </span>
                <span
                  className="font-extrabold text-[48px] leading-[1.2] border-2 border-black px-3 rounded-md"
                  style={{
                    WebkitTextStroke: "2px black",
                    WebkitTextFillColor: "white",
                    paintOrder: "stroke fill",
                  }}
                >
                  Developer
                </span>
              </div>

              <div className="flex flex-wrap items-baseline gap-2">
                <span className="font-normal text-[48px] leading-[1.2] text-black">
                  Based In
                </span>
                <span className="font-extrabold text-[48px] leading-[1.2] text-black">
                  India.
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-[16px] leading-[1.6] text-[#71717A] max-w-[600px]">
              I’m Flora Sheen Lorem Ipsum is simply dummy text of the printing
              and typesetting industry. Lorem Ipsum has been the industry’s
              standard dummy text ever since the 1500s, when an unknown printer
              took a galley of type and scrambled it to specimen book.
            </p>

            {/* Social Buttons */}
            <div className="flex items-center gap-3">
              {socialIcons.map((icon, idx) => (
                <button
                  key={idx}
                  title={icon.label}
                  aria-label={icon.label}
                  className={`w-12 h-12 flex items-center justify-center border-2 rounded-md transition-all duration-300 ${
                    icon.dark
                      ? "bg-white border-black"
                      : "bg-white border-black hover:bg-gray-100"
                  }`}
                  onClick={() =>
                    console.log(`${icon.label} button clicked`)
                  } // You can replace with real link logic
                >
                  <img
                    src={icon.src}
                    alt={icon.label}
                    className="w-5 h-5 object-contain"
                    draggable="false"
                    style={{
                      filter: icon.dark ? "invert(1) brightness(2)" : "none",
                    }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="w-full md:w-[630px] flex justify-center md:justify-end">
            <img
              src={BannerImage}
              alt="Hero Banner"
              className="w-[630px] h-[630px] object-contain select-none"
              draggable="false"
            />
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="flex flex-col md:hidden items-center gap-6">
          {/* Image */}
          <div className="w-full flex justify-center">
            <img
              src={BannerImage}
              alt="Hero Banner"
              className="w-[280px] h-[280px] object-contain select-none"
              draggable="false"
            />
          </div>

          {/* Text */}
          <div className="w-full flex flex-col items-start gap-4">
            <div className="flex flex-col gap-1 w-full">
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="font-normal text-[20px] text-black">
                  Hello I’m
                </span>
                <span className="font-extrabold text-[20px] text-black">
                  Flora Sheen.
                </span>
              </div>

              <div className="flex flex-wrap items-baseline gap-2">
                <span className="font-extrabold text-[20px] text-black">
                  Frontend
                </span>
                <span
                  className="font-extrabold text-[20px]"
                  style={{
                    WebkitTextStroke: "1.5px black",
                    WebkitTextFillColor: "white",
                    paintOrder: "stroke fill",
                  }}
                >
                  Developer
                </span>
              </div>

              <div className="flex flex-wrap items-baseline gap-2">
                <span className="font-normal text-[16px] text-black">
                  Based In
                </span>
                <span className="font-extrabold text-[16px] text-black">
                  India.
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-[14px] leading-[1.6] text-[#71717A] w-full">
              I’m Flora Sheen Lorem Ipsum is simply dummy text of the printing
              and typesetting industry. Lorem Ipsum has been the industry’s
              standard dummy text ever since the 1500s.
            </p>

            {/* Social Buttons (Mobile) */}
            <div className="flex items-center gap-3 mt-2">
              {socialIcons.map((icon, idx) => (
                <button
                  key={idx}
                  title={icon.label}
                  aria-label={icon.label}
                  className={`w-10 h-10 flex items-center justify-center border-2 rounded-md transition-all duration-300 ${
                    icon.dark
                      ? "bg-white border-black"
                      : "bg-white border-black hover:bg-gray-100"
                  }`}
                  onClick={() =>
                    console.log(`${icon.label} button clicked`)
                  } // Replace with your navigation logic
                >
                  <img
                    src={icon.src}
                    alt={icon.label}
                    className="w-5 h-5 object-contain"
                    draggable="false"
                    style={{
                      filter: icon.dark ? "invert(1) brightness(2)" : "none",
                    }}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
