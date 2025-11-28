import React from "react";
import Slider from "react-slick";
import { expertsSlides } from "../data/expertsData";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import bg from "../assets/expertsbg.png";
import image from "../assets/experts.png";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";

export const Experts = () => {
  function NextArrow({ onClick }) {
    return (
      <div
        className="absolute top-1/2 -translate-y-1/2 right-2 p-2 bg-gray-300 rounded-full cursor-pointer z-10 opacity-0 group-hover:opacity-100"
        onClick={onClick}
      >
        <FaArrowRight size={18} />
      </div>
    );
  }

  function PrevArrow({ onClick }) {
    return (
      <div
        className="absolute top-1/2 -translate-y-1/2 left-2 p-2 bg-gray-300 rounded-full cursor-pointer z-10 opacity-0 group-hover:opacity-100"
        onClick={onClick}
      >
        <FaArrowLeft size={18} />
      </div>
    );
  }

  const settings = {
    infinite: true,
    dots: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

  return (
    <div className="flex flex-col md:flex-row justify-between items-start gap-0 md:gap-0 px-4 md:px-0">
      <div className="w-full md:w-2/3 relative group">
        <Slider {...settings}>
          {expertsSlides.map((slide, idx) => (
            <div key={idx} className="px-2">
              <div
                className="rounded-xl p-6 space-y-10 flex flex-col relative bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${bg})` }}
              >
                <div className="absolute inset-0 "></div>

                <div className="relative shadow-lg p-6 rounded-lg bg-white">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                    <div>
                      {slide.top.left.map((item, i) => (
                        <div key={i} className="mb-4">
                          <h3 className="font-semibold text-lg text-yellow-900">
                            {item.name}
                          </h3>
                          <p className="text-sm text-black">{item.role}</p>
                        </div>
                      ))}
                    </div>

                    <div>
                      {slide.top.right.map((item, i) => (
                        <div key={i} className="mb-4">
                          <h3 className="font-semibold text-lg text-yellow-900">
                            {item.name}
                          </h3>
                          <p className="text-sm text-black">{item.role}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="relative shadow-lg p-6 rounded-lg bg-white">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                    <div>
                      {slide.bottom.left.map((item, i) => (
                        <div key={i} className="mb-4">
                          <h3 className="font-semibold text-lg text-yellow-900">
                            {item.name}
                          </h3>
                          <p className="text-sm text-black">{item.role}</p>
                        </div>
                      ))}
                    </div>

                    <div>
                      {slide.bottom.right.map((item, i) => (
                        <div key={i} className="mb-4">
                          <h3 className="font-semibold text-lg text-yellow-900">
                            {item.name}
                          </h3>
                          <p className="text-sm text-black">{item.role}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      <div className="w-full md:w-1/3">
        <h1 className="font-ibara font-bold text-2xl md:text-4xl leading-tight mb-6">
          Learn from approved
          <br />
          experts at your own pace
        </h1>

        <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-6">
          Supported by 50+ faculty members with expertise in digital and people
          transformation.
        </p>

        <img src={image} alt="" />
      </div>
    </div>
  );
};
