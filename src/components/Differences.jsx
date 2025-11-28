import React from "react";
import { differences } from "../data/differencesData";

export const Differences = () => {
  

  return (
    <div className="py-12">
      <div className="flex items-center gap-4 mb-10 px-6 md:px-16">
        <h1 className="font-ibara text-4xl md:text-6xl font-bold">
          Impactful Differences
        </h1>

        <div className="hidden md:block w-1 bg-black h-20"></div>

        <p className="hidden md:block text-base text-gray-600">
          Become valuable expert. Explore your skills make it perfect
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 px-6 md:px-16">
        {differences.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center md:items-start text-center md:text-start hover:shadow-xl transition-shadow duration-300"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-16 h-16 mb-4 mt-5"
            />
            <h3 className="text-xl font-semibold mb-4">{item.title}</h3>
            <p className="text-gray-600">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
