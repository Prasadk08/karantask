import { MarqueeDemo } from "@/magic-ui/SliderPartner";
import React from "react";

const MiddleSection = () => {
  return (
    <section className="w-full py-24 bg-[#050505] text-white relative overflow-hidden">

      {/* 🔵 Dotted World Map Background */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "url('https://uploads-ssl.webflow.com/641d9bf137853298e3c9a503/6422ddb223e4aa3616fd3e53_map-dots.png')",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
        }}
      ></div>

      {/* CONTENT */}
      <div className="relative z-10 flex flex-col items-center text-center">

        {/* Heading */}
        <h2 className="text-4xl lg:text-5xl font-bold">
          Trusted by these
          <br />
          <span className="bg-gradient-to-r from-[#66d1ff] via-[#8f7aff] to-[#ff9852] bg-clip-text text-transparent">
            fine partners
          </span>
        </h2>

        {/* Button */}
        <button className="mt-6 px-8 py-3 border border-white/20 rounded-full hover:bg-white/10 transition text-lg">
          View all 80+ Clients
        </button>

        {/* LOGOS */}
        <div className="w-full mx-10">

          <MarqueeDemo/>
        </div>
      </div>
    </section>
  );
}


export default MiddleSection