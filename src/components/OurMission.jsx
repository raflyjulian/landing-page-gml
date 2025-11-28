import React from "react";
import img from "../assets/ourmissiondeskop.png";

export const OurMission = () => {
  return (
    <div className="w-full relative">
      <img
        src={img}
        alt="Our Mission"
        className="w-full h-auto object-cover"
      />

      <div className="absolute inset-0 bg-[#AEDEFC]/30 flex items-center">
        <div className="px-6 md:px-12 lg:px-24 max-w-3xl">
          <h1 className="font-ibara text-3xl md:text-5xl font-bold mb-4">
            Our Mission
          </h1>
          <h3 className="font-ibara text-lg md:text-2xl leading-relaxed">
            Our mission is to be an impactful catalyst of change in Indonesia’s
            digital transformation by developing agile human resources & HR
            management that fulfill the needs of digital-savvy talents at
            operational and strategic levels.
          </h3>
        </div>
      </div>
    </div>
  );
};
