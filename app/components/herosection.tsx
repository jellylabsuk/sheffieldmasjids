"use client";

import { Navigation } from "./Navigation";

interface HeroProps {
  PrayerName?: string;
  PrayerTime?: string;
}

export default function HeroSection({ PrayerName, PrayerTime }: HeroProps) {
  return (
    <section
      className="relative w-full md:min-h-[70vh] min-h-[50vh] flex items-center flex-col justify-center px-2"
      style={{
        backgroundImage: "url('/assets/27600.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Navigation */}
      {/* <div className="absolute top-0 left-0 w-full z-50">
        <Navigation />
      </div> */}

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50 pointer-events-none" />

      {/* Content */}
      <div className="relative container mx-auto flex flex-col justify-center items-center text-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-4 text-white">
          "Indeed, prayer prohibits immorality and wrongdoing."
        </h1>
        <p className="text-base md:text-lg text-gray-200 mb-4">
          — Quran 29:45
        </p>

        {/* Optional next prayer display */}
        {PrayerName && PrayerTime && (
          <div className="mt-3 bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-lg border border-white/30">
            <span className="font-semibold">{PrayerName}</span>: {PrayerTime}
          </div>
        )}
      </div>
    </section>
  );
}
