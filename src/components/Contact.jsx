import React from "react";
import bg from "../assets/back_contact.png";
import bgmobile from "../assets/back_contact_mobile.png";

export const Contact = () => {
  return (
    <div className="relative py-10 md:py-14 px-6 md:px-0 mb-5 overflow-hidden">
      <div className="absolute inset-0 bg-[#222831]"></div>
      <div
        className="absolute inset-0 hidden md:block bg-center bg-no-repeat bg-cover"
        style={{
          backgroundImage: `url(${bg})`,
          opacity: 0.25,
        }}
      ></div>
      <div
        className="absolute inset-0 md:hidden bg-center bg-no-repeat bg-cover"
        style={{
          backgroundImage: `url(${bgmobile})`,
          opacity: 0.25,
        }}
      ></div>
      <div className="relative z-10 flex flex-col items-center gap-8 md:gap-10">
        <h1 className="text-white font-bold text-3xl md:text-5xl text-center">
          Boost your knowledge
        </h1>

        <h1 className="text-white font-bold text-3xl md:text-5xl text-center">
          Upgrade you and your team capabilities
        </h1>

        <button
          className="text-lg md:text-2xl px-6 md:px-8 py-3 bg-white border border-gray-300 
          text-black font-bold hover:bg-gray-100 shadow hover:shadow-md transition"
        >
          <a href="#">Contact Us</a>
        </button>
      </div>

    </div>
  );
};
