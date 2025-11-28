import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

export default function VideoTestimoni() {
  const testimonials = [
    {
      name: "Dr. R. Mahelan Prabantarikso (Direktur Utama PT Asuransi Jiwasraya)",
      text: "Saya merekomendasikan program pelatihan CDHX yang dirancang dengan mempertimbangkan kebutuhan user, update dengan kondisi terkini, serta mudah untuk diaplikasikan.",
      photo:
        "https://qubisa.azureedge.net/other/cdhx/dr-r-mahelan-prabantarikso.png",
    },
    {
      name: "Karya Bakti Kaban (HRD & Legal Director LP3I)",
      text: "Pelatihan yang dibawakan CDHX untuk semua modul dan kurikulum yang disampaikan selalu yang terbaru, praktis, dan nyata ada di lapangan saat ini.",
      photo: "https://qubisa.azureedge.net/other/cdhx/karya-bakti-kaban.png",
    },
    {
      name: "Vincent Henry Richard Hilliard (Director of HR, GS, Internal Audit & Compliance - PT MNC Land Tbk)",
      text: "CDHX dibangun dengan luar biasa untuk menjawab tantangan mempersiapkan HR kekinian, yang bisa mendukung perkembangan digitalisasi, bersama para pakar dan praktisi.",
      photo:
        "https://qubisa.azureedge.net/other/cdhx/vincent-henry-richard-hilliard.png",
    },
  ];

  function NextArrow({ onClick }) {
    return (
      <div
        className="absolute top-1/2 right-2 md:right-6 -translate-y-1/2 z-20 cursor-pointer text-white bg-black bg-opacity-40 p-2 md:p-3 rounded-full hover:bg-opacity-60 shadow"
        onClick={onClick}
      >
        <FaArrowRight size={20} />
      </div>
    );
  }

  function PrevArrow({ onClick }) {
    return (
      <div
        className="absolute top-1/2 left-2 md:left-6 -translate-y-1/2 z-20 cursor-pointer text-white bg-black bg-opacity-40 p-2 md:p-3 rounded-full hover:bg-opacity-60 shadow"
        onClick={onClick}
      >
        <FaArrowLeft size={20} />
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
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 1 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="flex flex-col md:flex-row justify-between gap-6 md:gap-10 items-center px-4 md:px-0 overflow-x-hidden">
      <div className="md:w-1/2 w-full">
        <video
          poster="https://onegml.com/assets/web/testimoni/cdhx/cover.jpg"
          controls
          className="w-full h-auto rounded-xl shadow-lg"
        >
          <source
            src={"https://onegml.com/assets/web/testimoni/cdhx/video.mp4"}
            type="video/mp4"
          />
        </video>
      </div>

      <div className="md:w-1/2 w-full">
        <div className="mx-auto my-6 md:my-10 px-2 md:px-0">
          <div
            className="relative p-6 md:p-10 rounded-2xl shadow-lg"
            style={{ backgroundColor: "#ccb33e", color: "white" }}
          >
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-4 text-center">
              Video Testimoni
            </h1>
            <Slider {...settings}>
              {testimonials.map((item, index) => (
                <div key={index} className="flex flex-col items-center px-2">
                  <p className="text-lg md:text-xl text-white font-medium text-center mb-4">
                    "{item.text}"
                  </p>

                  <img
                    src={item.photo}
                    alt={item.name}
                    className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-full border-4 border-white mx-auto mb-4"
                  />

                  <p className="text-base md:text-lg text-white text-center font-semibold">
                    - {item.name}
                  </p>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>
    </div>
  );
}
