import React from "react";

export const Mission = () => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-10 px-4 md:px-0">
      <div className="md:w-1/2 w-full">
        <h1 className="text-3xl md:text-[56px] font-semibold mb-2 md:mb-4">
          CDHX
        </h1>
        <h3 className="text-lg md:text-[28px] mb-4 md:mb-6">
          Centre of Digital and Human Transformation
        </h3>
        <p className="text-sm md:text-[20px] leading-relaxed">
          CDHX memiliki misi menjadi katalis perubahan dalam transformasi
          digital Indonesia dengan mengembangkan SDM dan pengelolaan SDM yang
          agile yang memenuhi kebutuhan talenta yang digital-savvy di tingkat
          operasional maupun strategis.
        </p>
      </div>

      <div className="md:w-1/2 w-full mt-4 md:mt-0">
        <div className="w-full aspect-video">
          <iframe
            className="w-full h-full rounded-lg shadow-lg"
            src="https://www.youtube.com/embed/lGLrZPA2bXc"
            title="YouTube video player"
            frameBorder="0"
            allow="autoplay; encrypted-media"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </div>
  );
};
