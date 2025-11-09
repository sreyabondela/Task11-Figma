// src/Contact.jsx
import React, { useState } from "react";
import IconFb from "./assets/Socialicon1.svg";
import IconDribble from "./assets/Socialicon2.svg";
import IconTwitter from "./assets/Socialicon3.svg";
import IconLinked from "./assets/Socialicon4.svg";
export default function Contact(props) {
  // safe defaults applied here
  const defaultOnSubmit = (form) => {
    console.log("Contact form submitted (default handler):", form);
    return Promise.resolve();
  };
  const { onSubmit = defaultOnSubmit } = props;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    website: "",
    message: "",
  });
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const socialIcons = [
    { src: IconFb, label: "Facebook", link: "#" },
    { src: IconDribble, label: "Instagram", link: "#" },
    { src: IconTwitter, label: "Twitter", link: "#" },
    { src: IconLinked, label: "LinkedIn", link: "#" },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((s) => ({ ...s, [name]: value }));
  };

  const validateEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).toLowerCase());

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (!formData.name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!validateEmail(formData.email)) {
      setError("Please enter a valid email.");
      return;
    }
    if (!formData.message.trim()) {
      setError("Please write a short message.");
      return;
    }

    setSending(true);
    try {
      // support async onSubmit handlers
      await Promise.resolve(onSubmit(formData));
      setSuccess(true);
      setFormData({ name: "", email: "", website: "", message: "" });
    } catch (err) {
      setError("Something went wrong. Please try again.");
      console.error(err);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="w-full bg-white font-sora px-6 py-12 md:py-20">
      <div className="max-w-6xl w-full mx-auto">
        {/* Mobile layout (stacked) */}
        <div className="flex flex-col md:hidden gap-8">
          <form onSubmit={handleSubmit} className="space-y-4 w-full">
            <label className="sr-only" htmlFor="name-mobile">Your name</label>
            <input
              id="name-mobile"
              name="name"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-zinc-300 rounded-lg px-4 py-3 text-sm placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-black"
            />

            <label className="sr-only" htmlFor="email-mobile">Email</label>
            <input
              id="email-mobile"
              name="email"
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-zinc-300 rounded-lg px-4 py-3 text-sm placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-black"
            />

            <label className="sr-only" htmlFor="website-mobile">Website</label>
            <input
              id="website-mobile"
              name="website"
              placeholder="Your website (If exists)"
              value={formData.website}
              onChange={handleChange}
              className="w-full border border-zinc-300 rounded-lg px-4 py-3 text-sm placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-black"
            />

            <label className="sr-only" htmlFor="message-mobile">Message</label>
            <textarea
              id="message-mobile"
              name="message"
              rows={5}
              placeholder="How can I help?*"
              value={formData.message}
              onChange={handleChange}
              className="w-full border border-zinc-300 rounded-lg px-4 py-3 text-sm placeholder-zinc-500 resize-none focus:outline-none focus:ring-2 focus:ring-black"
            />

            {error && <div className="text-red-600 text-sm">{error}</div>}
            {success && <div className="text-green-600 text-sm">Message sent — thanks!</div>}

            <button
              type="submit"
              disabled={sending}
              className="w-full bg-black text-white rounded-lg px-6 py-3 text-sm font-semibold hover:bg-gray-800 transition"
            >
              {sending ? "Sending..." : "Get In Touch"}
            </button>
          </form>

          {/* Social icons — mobile: square buttons with black icon inside white square */}
          <div className="flex items-center justify-center gap-3">
            {socialIcons.map((icon, idx) => (
              <a
                key={idx}
                href={icon.link}
                title={icon.label}
                aria-label={icon.label}
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 flex items-center justify-center rounded-md border-2 border-black bg-white hover:shadow-md transition-all duration-200"
              >
                <img
                  src={icon.src}
                  alt={icon.label}
                  className="w-6 h-6 object-contain"
                  draggable="false"
                  style={{ filter: "brightness(0)" }} // ensure visible black icon
                />
              </a>
            ))}
          </div>

          {/* Text (mobile) */}
          <div className="flex flex-col gap-4 text-center">
            <h2 className="text-[28px] font-extrabold leading-tight text-black">
              Let's <span className="italic">talk</span> for<br/>Something special
            </h2>

            <p className="text-[13px] leading-[1.6] text-zinc-600 max-w-md mx-auto">
              I seek to push the limits of creativity to create highly engaging,
              user-friendly, and memorable interactive experiences.
            </p>

            <div className="font-semibold text-black text-[14px]">
              <div>Youremail@Gmail.Com</div>
              <div className="mt-2">8053345267</div>
            </div>
          </div>
        </div>

        {/* Desktop layout (two-column) */}
        <div className="hidden md:grid grid-cols-2 gap-12 items-start">
          <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
            <label className="block text-sm font-medium text-zinc-700">Name</label>
            <input
              name="name"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-zinc-300 rounded px-3 py-2 text-sm placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-black"
            />

            <label className="block text-sm font-medium text-zinc-700">Email</label>
            <input
              name="email"
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-zinc-300 rounded px-3 py-2 text-sm placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-black"
            />

            <label className="block text-sm font-medium text-zinc-700">Website</label>
            <input
              name="website"
              placeholder="Your website (if exists)"
              value={formData.website}
              onChange={handleChange}
              className="w-full border border-zinc-300 rounded px-3 py-2 text-sm placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-black"
            />

            <label className="block text-sm font-medium text-zinc-700">Message</label>
            <textarea
              name="message"
              rows={6}
              placeholder="How can I help?"
              value={formData.message}
              onChange={handleChange}
              className="w-full border border-zinc-300 rounded px-3 py-2 text-sm placeholder-zinc-500 resize-none focus:outline-none focus:ring-1 focus:ring-black"
            />

            {error && <div className="text-red-600 text-sm">{error}</div>}
            {success && <div className="text-green-600 text-sm">Message sent — thanks!</div>}

            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center justify-center bg-black text-white rounded px-5 py-2 text-sm font-medium hover:bg-gray-800 transition"
              >
                {sending ? "Sending..." : "Get In Touch"}
              </button>

              {/* Social icons — desktop */}
              <div className="flex items-center gap-2">
                {socialIcons.map((icon, idx) => (
                  <a
                    key={idx}
                    href={icon.link}
                    title={icon.label}
                    aria-label={icon.label}
                    target="_blank"
                    rel="noreferrer"
                    className="w-12 h-12 flex items-center justify-center rounded-md border-2 border-black bg-white hover:shadow-md transition-all duration-200"
                  >
                    <img
                      src={icon.src}
                      alt={icon.label}
                      className="w-6 h-6 object-contain"
                      draggable="false"
                      style={{ filter: "brightness(0)" }}
                    />
                  </a>
                ))}
              </div>
            </div>
          </form>

          {/* Right column content */}
          <aside className="flex flex-col justify-start items-start">
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-black">
              Let's talk for
              <span className="block">Something special</span>
            </h2>

            <p className="mt-4 max-w-xl text-zinc-600">
              I seek to push the limits of creativity to create highly engaging,
              user-friendly, and memorable interactive experiences.
            </p>

            <div className="mt-6 font-semibold text-black">
              <div className="text-lg">Youremail@gmail.com</div>
              <div className="mt-2 text-lg">1234567890</div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
