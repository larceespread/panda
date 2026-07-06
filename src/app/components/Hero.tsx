"use client";

import { ChevronDown } from "lucide-react";
import Image from "next/image";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image - Full visible with NO dimming */}
      <div className="absolute inset-0 w-full h-full">
        {/* Desktop Image */}
        <Image
          src="/homeBanner.png"
          alt="Panda Construction Background"
          fill
          sizes="100vw"
          className="object-cover object-center hidden md:block"
          priority
          quality={100}
        />
        {/* Mobile Image */}
        <Image
          src="/homeBannerPortrait.png"
          alt="Panda Construction Background"
          fill
          sizes="100vw"
          className="object-cover object-center block md:hidden"
          priority
          quality={100}
        />
      </div>

      {/* Text Shadow for readability without dimming */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20"></div>

      <div className="container-custom relative z-10 w-full px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[calc(100vh-5rem)]">
          {/* Left Content */}
          <div className="text-white [text-shadow:_0_2px_10px_rgba(0,0,0,0.5)]">
            <div className="inline-block bg-primary/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold mb-4 sm:mb-6 shadow-lg">
              Quality Construction Essentials
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-4 sm:mb-6">
              Building Excellence
              <span className="block text-primary">With PANDA</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-white/90 mb-6 sm:mb-8 max-w-lg">
              Premium Skim Coat, Tile Adhesive, and Waterproofing solutions
              engineered to elevate your construction standards.
            </p>
            <div className="flex flex-wrap gap-3 sm:gap-4">
              <a
                href="/products"
                className="bg-primary hover:bg-primary/90 text-white px-6 py-3 sm:px-8 sm:py-3 rounded-lg font-semibold transition-all duration-300 inline-block text-sm sm:text-base shadow-lg"
              >
                Explore Products
              </a>
              <a
                href="/about"
                className="bg-white/90 backdrop-blur-sm hover:bg-white text-secondary px-6 py-3 sm:px-8 sm:py-3 rounded-lg font-semibold transition-all duration-300 inline-block text-sm sm:text-base shadow-lg"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2 text-white opacity-60 animate-bounce">
          <ChevronDown size={24} className="sm:w-6 sm:h-6 md:w-8 md:h-8" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
