import React from "react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import MiddleSection from "../components/MiddleSection";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-[#050505] text-white">
      <Navbar />
      <HeroSection />
      <MiddleSection />
    </div>
  );
}
