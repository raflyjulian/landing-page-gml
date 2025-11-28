import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import { articles } from "../data/articlesData";


export const Articles = () => {
  

  function NextArrow({ onClick }) {
    return (
      <div
        className="absolute top-1/2 -translate-y-1/2 right-2 p-2 sm:p-3 bg-gray-300 rounded-full cursor-pointer z-10 hover:bg-gray-400 transition opacity-0 group-hover:opacity-100"
        onClick={onClick}
      >
        <FaArrowRight size={20} />
      </div>
    );
  }

  function PrevArrow({ onClick }) {
    return (
      <div
        className="absolute top-1/2 -translate-y-1/2 left-2 p-2 sm:p-3 bg-gray-300 rounded-full cursor-pointer z-10 hover:bg-gray-400 transition opacity-0 group-hover:opacity-100"
        onClick={onClick}
      >
        <FaArrowLeft size={20} />
      </div>
    );
  }

  const settings = {
    infinite: true,
    dots: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2, slidesToScroll: 1 },
      },
      {
        breakpoint: 640, 
        settings: { slidesToShow: 1, slidesToScroll: 1 }, 
      },
    ],
  };

  return (
    <div className="px-4 md:px-12 overflow-x-hidden">
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold">
          ARTICLES & NEWS
        </h1>
        <p className="text-lg sm:text-xl">and get new insights today</p>
      </div>

      <div className="relative group">
        <Slider {...settings}>
          {articles.map((article, index) => (
            <div key={index} className="px-2 sm:px-4">
              <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-[220px] sm:h-[250px] md:h-[280px] object-cover"
                />
                <div className="p-4">
                  <div className="text-[#8cbbcc] text-lg sm:text-xl mb-2">
                    {article.status}
                  </div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-semibold mb-2 hover:underline">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base md:text-lg mb-4">
                    {article.description}
                  </p>
                  <a
                    href={article.link}
                    className="text-blue-600 font-medium underline text-sm sm:text-base"
                  >
                    {article.link !== "#" ? article.link : "Read More"}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      <div className="flex justify-center mt-10">
        <a className="text-[#8cbbcc] text-base sm:text-lg md:text-xl font-bold" href="#">
          See All Articles...
        </a>
      </div>
    </div>
  );
};
