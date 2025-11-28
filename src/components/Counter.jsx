import React from "react";
import piala from '../assets/Piala.png';

export const Counter = () => {
  const numbers = [1, 0, 4, 8, 9, 2];

  return (
    <div className="w-full relative py-16">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12">
        <h1 className="font-ibara text-3xl md:text-5xl font-bold mb-8 md:mb-14 text-gray-900 text-center md:text-left md:-translate-x-10">
          Providing free learning
        </h1>

        <h2 className="text-xl md:text-2xl font-semibold mb-6 text-center md:text-left">
          Total Participants
        </h2>

        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-12">
          
          <div className="flex gap-2">
            {numbers.map((num, idx) => (
              <div 
                key={idx} 
                className="bg-black text-white w-10 h-12 md:w-10 md:h-12 flex items-center justify-center rounded-lg text-2xl md:text-3xl font-bold shadow-lg"
              >
                {num}
              </div>
            ))}
          </div>

          <div className="relative w-24 h-24 md:w-32 md:h-32 flex items-center justify-center">
            <div className="absolute w-full h-full rounded-full border-4 border-blue-500 border-dashed flex items-center justify-center"></div>
            <img src={piala} alt="trophy" className="w-16 h-16 md:w-20 md:h-20 relative z-10" />
          </div>

          <p className="text-gray-700 text-base md:text-lg max-w-md text-center md:text-left">
            Assisting Indonesia underprivileged Talents by providing free learning to 100.000 Digital & HR talents
          </p>
        </div>
      </div>
    </div>
  );
};
