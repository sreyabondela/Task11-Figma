// src/App.jsx
import React from "react";
import Header from "./Header";
import ContainerBanner from "./ContainerBanner";
import SkillsSection from "./SkillsSection";
import Experience from "./Experience";
import AboutSection from "./AboutSection";
import MyProjects from "./MyProjects";
import Testimonials from "./Testimonials";
import ContactForm from "./ContactForm";
import Footer from "./Footer";
import "./App.css";

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sora text-black">
      <Header />
      <main>
        <ContainerBanner />
        <SkillsSection />
        <Experience />
        <AboutSection />
        <MyProjects />
        <Testimonials/>
        <ContactForm/>
      </main>
      <Footer/>
    </div>
  );
}
