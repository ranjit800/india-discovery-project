"use client"

import HeroSection from '@/components/HeropageComponents/HeroSection';
import HorizontalScrollSection from '@/components/HeropageComponents/HorizontalScrollSection';
import TextRevealSection from '@/components/HeropageComponents/TextRevealSection';
import ThemeExplorer from '@/components/HeropageComponents/ThemeExplorer';
import React from 'react';

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <HorizontalScrollSection/>
      <TextRevealSection/>
      <ThemeExplorer/>
      


 
      {/* ===== YEH TEMPORARY CONTENT ADD KAREIN ===== */}
      <div className="h-screen bg-gray-900 p-10">
        <h2 className="text-4xl text-white text-center">
          More Content Will Go Here
        </h2>
        <p className="text-white text-center mt-4">
          (This section makes the page scrollable so the parallax effect works)
        </p>
      </div>

      <div className="h-screen bg-red-900 p-10">
        <h2 className="text-4xl text-white text-center">
          More Content Will Go Here
        </h2>
        <p className="text-white text-center mt-4">
          (This section makes the page scrollable so the parallax effect works)
        </p>
      </div>
      {/* ============================================== */}

    </div>
  );
}