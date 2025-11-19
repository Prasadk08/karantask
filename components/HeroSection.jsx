import React from 'react'

const HeroSection = () => {
  return (
    <>      {/* HERO SECTION */}
      <section className="flex flex-col items-center justify-center mt-4">
        
        {/* Outer Card */}
        <div className="w-[90%] lg:w-[80%] bg-[#0a0a0a] rounded-3xl p-10 border border-white/10 
                        shadow-[0_0_80px_rgba(0,0,0,0.6)] relative overflow-hidden">

          {/* 🎥 Background Video */}
          <video
            src="https://framerusercontent.com/assets/A8rjOGJUJUnrnkjXZtMPe71AYo.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-90"
          ></video>

          {/* Text Content */}
          <div className="relative z-10 text-center py-24">

            <h1 className="text-6xl lg:text-7xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-[#66d1ff] to-[#8f7aff] bg-clip-text text-transparent">
                shaping your
              </span>
            </h1>

            <h1 className="text-6xl lg:text-7xl font-bold mt-2 leading-tight">
              <span className="bg-gradient-to-r from-[#ff9852] via-[#ff8a47] to-[#63d8f9] bg-clip-text text-transparent">
                intentions
              </span>
            </h1>

            <button className="mt-10 px-8 py-3 border border-white/20 rounded-full hover:bg-white/10 transition">
              DesignAR is now Intent
            </button>

          </div>

        </div>
      </section></>
  )
}

export default HeroSection;