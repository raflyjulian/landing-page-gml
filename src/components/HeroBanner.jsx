import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import banner1 from "../assets/poster.jpg";
import banner2 from "../assets/poster2.jpg";
import banner3 from "../assets/poster3.png";
import banner4 from "../assets/poster4.jpg";

export default function HeroBanner() {
  function NextArrow({ onClick }) {
    return (
      <div
        className="absolute top-1/2 right-2 md:right-6 -translate-y-1/2 z-20 cursor-pointer text-black bg-white bg-opacity-50 p-3 md:p-4 rounded-full hover:bg-opacity-75 shadow hover:shadow-md"
        onClick={onClick}
      >
        <FaArrowRight />
      </div>
    );
  }

  function PrevArrow({ onClick }) {
    return (
      <div
        className="absolute top-1/2 left-2 md:left-6 -translate-y-1/2 z-20 cursor-pointer text-black bg-white bg-opacity-50 p-3 md:p-4 rounded-full hover:bg-opacity-75 shadow hover:shadow-md"
        onClick={onClick}
      >
        <FaArrowLeft />
      </div>
    );
  }

  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 1280,
        settings: { arrows: true, slidesToShow: 1 },
      },
      {
        breakpoint: 1024,
        settings: { arrows: true, slidesToShow: 1 },
      },
      {
        breakpoint: 640,
        settings: { arrows: false, slidesToShow: 1 },
      },
    ],
  };

  const banners = [banner1, banner2, banner3, banner4];

  return (
    <div className="relative w-full flex flex-col items-center justify-start overflow-x-hidden">
      <h2 className="text-center font-bold text-2xl sm:text-3xl md:text-4xl px-4 md:px-0">
        Course Recommendation, News, and Hot Promo
      </h2>

      <Slider {...settings} className="w-full max-w-screen-2xl mt-4">
        {banners.map((banner, index) => (
          <div key={index} className="flex justify-center items-center">
            <img
              src={banner}
              alt={`banner-${index}`}
              className="w-full h-auto max-h-[400px] sm:max-h-[500px] md:max-h-[600px] object-contain rounded-3xl shadow-lg"
            />
          </div>
        ))}
      </Slider>
    </div>
  );
}
