import React from "react";
import Slider from "react-slick";
import bg1 from "../assets/voluenteer/bg1.png";
import bg2 from "../assets/voluenteer/bg2.png";
import { voluenteers } from "../data/volunteersData";

export const Volunteer = () => {
  const colors = [
    "#B87C4C", "#44444E", "#222831", "#44444E", "#686D76",
    "#9BB4C0", "#44444E", "#222831", "#44444E", "#9BB4C0"
  ];

  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      {
        breakpoint: 768,
        settings: { slidesToShow: 1 },
      },
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 1200,
        settings: { slidesToShow: 3 },
      },
    ],
  };

  return (
    <div className="py-12">
      <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-10 px-6 md:px-10">
        <h1 className="font-ibara text-2xl md:text-5xl font-bold">Volunteer Board of Advisors</h1>
        <div className="hidden md:block w-1 bg-black h-16 md:h-20"></div>
        <p className="hidden md:block text-sm md:text-base text-gray-600 max-w-md">
          World class and Indonesian thought leaders and business practitioners.
          Get more benefit of CHDX course’s for you and your team
        </p>
      </div>

      <div
        className="rounded-lg relative px-6 md:px-16 py-8"
        style={{
          backgroundColor: "#F0FBFF",
          backgroundImage: `linear-gradient(rgba(214, 240, 255, 0.2), rgba(214, 240, 255, 0.2)), url(${bg1}), url(${bg2})`,
          backgroundSize: "40% auto, 40% auto",
          backgroundPosition: "top left, top right",
          backgroundRepeat: "no-repeat, no-repeat",
        }}
      >
        {/* Slider hanya tampil di mobile */}
        <div className="block md:hidden">
          <Slider {...settings}>
            {voluenteers.map((item, index) => {
              const bgColor = colors[index % colors.length];
              return (
                <div key={index} className="p-2">
                  <div className="relative rounded-lg overflow-hidden">
                    <img src={item.img} alt={item.name} className="w-full h-auto" />
                    <div className="absolute left-2 right-2 bottom-2 p-3 rounded-md flex flex-col justify-center" style={{ backgroundColor: bgColor }}>
                      <h3 className="font-semibold text-base text-white">{item.name}</h3>
                      <p className="text-xs text-white">{item.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </Slider>
        </div>

        <div className="hidden md:grid md:grid-cols-3 gap-8">
          {voluenteers.map((item, index) => {
            const bgColor = colors[index % colors.length];
            return (
              <div key={index} className="relative rounded-lg overflow-hidden">
                <img src={item.img} alt={item.name} className="w-full h-auto" />
                <div className="absolute left-4 right-4 bottom-4 p-4 rounded-md flex flex-col justify-center" style={{ backgroundColor: bgColor }}>
                  <h3 className="font-semibold text-lg text-white">{item.name}</h3>
                  <p className="text-sm text-white">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
