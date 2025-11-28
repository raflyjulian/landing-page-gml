import React from "react";
import image from "../assets/curriculum.png";

export const Curriculum = () => {
  return (
    <div>
      <div className="flex flex-row justify-between items-center px-4 md:px-0 mb-5">
        <h1 className="font-ibara font-bold text-3xl md:text-5xl">
          Our Curriculum
        </h1>

        <a
          className="text-lg md:text-2xl px-4 md:px-6 py-2 rounded-md bg-white border border-gray-300 
               text-black font-bold hover:bg-gray-100 shadow hover:shadow-md transition"
          href="#"
        >
          More Detail
        </a>
      </div>

      <div className="mt-10">
        <img src={image} alt="curriculum image" />
      </div>
    </div>
  );
};
