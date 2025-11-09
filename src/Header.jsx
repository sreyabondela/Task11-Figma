
import React, { useState, useEffect } from "react";
import Logo from "./assets/Logo.svg";
import { FiDownload, FiMenu, FiX } from "react-icons/fi";
export default function Header() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  // show/hide header on scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > lastScrollY && currentY > 100) {
        setVisible(false);
      } else {
        setVisible(true);
      }
      setLastScrollY(currentY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [open]);
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
  const handleScrollTo = (id) => {
    const section = document.getElementById(id);
    if (!section) return;
    const headerOffset = 80;
    const elementPosition = section.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    setOpen(false);
  };
  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 bg-white shadow-sm transition-transform duration-300 ${
          visible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="max-w-[1440px] mx-auto flex items-center justify-between lg:px-20 px-6 py-4">
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => handleScrollTo("hero")}
            role="button"
            aria-label="Go to top / hero"
          >
            <img src={Logo} alt="Logo" className="w-25 h-25 scale-125 origin-left" />
          </div>
          <nav className="hidden md:flex gap-10 items-center text-black font-medium text-[16px]">
            <button onClick={() => handleScrollTo("about")} className="hover:text-gray-600 transition">About Me</button>
            <button onClick={() => handleScrollTo("skills")} className="hover:text-gray-600 transition">Skills</button>
            <button onClick={() => handleScrollTo("projects")} className="hover:text-gray-600 transition">Projects</button>
            <button onClick={() => handleScrollTo("contact")} className="hover:text-gray-600 transition">Contact</button>
          </nav>
          <div className="flex items-center gap-4">
            <a
              href="/sample_resume.pdf"
              download="sample_resume.pdf"
              className="hidden md:inline-flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-md font-semibold hover:bg-gray-800 transition text-[14px]"
              aria-label="Download resume"
            >
              <FiDownload />
              Resume
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              className="md:hidden p-2 border border-gray-300 rounded-md"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>
      {open && (
        <div className="fixed inset-0 bg-white z-40 md:hidden pt-20 overflow-y-auto">
          <div className="flex flex-col h-full px-6 py-8">
            <nav className="flex flex-col gap-8 text-black font-medium text-xl">
              <button onClick={() => handleScrollTo("about")} className="text-left py-3 border-b border-gray-200 hover:text-gray-600 transition">About Me</button>
              <button onClick={() => handleScrollTo("skills")} className="text-left py-3 border-b border-gray-200 hover:text-gray-600 transition">Skills</button>
              <button onClick={() => handleScrollTo("projects")} className="text-left py-3 border-b border-gray-200 hover:text-gray-600 transition">Projects</button>
              <button onClick={() => handleScrollTo("contact")} className="text-left py-3 border-b border-gray-200 hover:text-gray-600 transition">Contact</button>
            </nav>
            <div className="mt-auto pt-8">
              <a
                href="/sample_resume.pdf"
                download="sample_resume.pdf"
                onClick={() => setOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 bg-black text-white px-6 py-4 rounded-md font-semibold hover:bg-gray-800 transition"
              >
                <FiDownload /> Download Resume
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
