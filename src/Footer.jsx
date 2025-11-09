import React from "react";
import Logo from "./assets/logo1.svg";
export default function Footer() {
  return (
    <footer className="w-full bg-black text-white">
      <div className="max-w-[1440px] mx-auto py-6 px-4 lg:px-20">
        <div className="max-w-[1280px] mx-auto w-full flex items-center justify-between">
          <div className="flex items-center gap-3 w-[140px] h-[40px]">
            <div className="w-[39.91px] h-[40px] flex items-center justify-center relative">
              <img src={Logo} alt="Logo" className="w-[28px] h-[28px] object-contain" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-sora font-bold text-[20px] leading-[24px] -tracking-[0.02em] capitalize">
                Personal
              </span>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2 w-[181px]">
            <span className="text-[16px] leading-[20px] font-sora font-semibold text-white text-right">
              © 2024-2025 Personal
            </span>
            <span className="text-[16px] leading-[20px] font-sora font-semibold text-white text-right">
              Made In Figma
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
