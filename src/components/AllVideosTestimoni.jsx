import React, { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaArrowLeft, FaArrowRight, FaPlay, FaTimes } from "react-icons/fa";

export const AllVideosTestimoni = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);

  function convertToEmbed(url) {
    if (url.includes("youtu.be/")) {
      return url.replace("youtu.be/", "www.youtube.com/embed/");
    }
    return url;
  }

  const allVideos = [
    {
      video: "https://youtu.be/gFu20q9c_u0",
      poster:
        "https://qubisa.azureedge.net/premiumclass/testimony/images/pelatihan-training-effective-training-delivery-testimoni-one-gml.jpg",
    },
    {
      video: "https://youtu.be/5x-MD_ClV4w",
      poster:
        "https://qubisa.azureedge.net/premiumclass/testimony/images/pelatihan-training-strategic-corporate-culture-and-change-management-testimoni-one-gml.jpg",
    },
    {
      video: "https://youtu.be/sphPk3IXyc8",
      poster:
        "https://qubisa.azureedge.net/premiumclass/testimony/images/ikuti-pelatihan-certified-human-resources-professional-for-senior-executives-chrpe-one-gml.jpg",
    },
    {
      video: "https://youtu.be/4CmhcbmwNqU",
      poster:
        "https://qubisa.azureedge.net/premiumclass/testimony/images/ikuti-training-pelatihan-certified-foundation-human-resources-professional-cfhp-one-gml.jpg",
    },
    {
      video: "https://youtu.be/8MM1_HuBlRU",
      poster:
        "https://qubisa.azureedge.net/premiumclass/testimony/images/ikuti-pelatihan-mental-health-as-a-core-competency-one-gml.jpg",
    },
  ];
  function NextArrow({ onClick }) {
    return (
      <div
        className="absolute -bottom-12 left-1/2 translate-x-12 cursor-pointer 
      text-white bg-black bg-opacity-40 p-3 rounded-full hover:bg-opacity-60 shadow
        md:translate-x-20 lg:translate-x-24"
        onClick={onClick}
      >
        <FaArrowRight size={20} />
      </div>
    );
  }

  function PrevArrow({ onClick }) {
    return (
      <div
        className="absolute -bottom-12 left-1/2 -translate-x-12 cursor-pointer 
      text-white bg-black bg-opacity-40 p-3 rounded-full hover:bg-opacity-60 shadow
        md:-translate-x-20 lg:-translate-x-24"
        onClick={onClick}
      >
        <FaArrowLeft size={20} />
      </div>
    );
  }

  var settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 640,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <div className="relative w-full flex flex-col items-center justify-start">
      <h1 className="text-center text-[40px] mb-10">
        Video Testimoni Peserta Pelatihan
      </h1>

      <div className="relative w-full px-12 ">
        <Slider {...settings}>
          {allVideos.map((item, index) => (
            <div
              key={index}
              className="relative px-3 cursor-pointer group"
              onClick={() => setSelectedVideo(item.video)}
            >
              <img
                src={item.poster}
                className="w-full h-64 md:h-72 lg:h-64 object-cover rounded-xl shadow-lg"
                alt=""
              />

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-red-600  p-6 rounded-full ">
                  <FaPlay className="text-white text-3xl" />
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
      {selectedVideo && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-[9999]">
          <div className="relative w-[95%] max-w-3xl bg-[#111] rounded-xl overflow-hidden ">
            {/* Header */}
            <div className="w-full bg-white text-black py-4 px-6 flex justify-between items-center">
              <h2 className="text-xl font-semibold">Testimoni</h2>
              <button
                className="text-black text-2xl hover:opacity-80"
                onClick={() => setSelectedVideo(null)}
              >
                <FaTimes />
              </button>
            </div>

            <iframe
              className="w-full h-[220px] sm:h-[300px] md:h-[400px] lg:h-[500px]"
              src={convertToEmbed(selectedVideo) + "?autoplay=1"}
              title="YouTube video player"
              frameBorder="0"
              allow="autoplay; encrypted-media"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
};
