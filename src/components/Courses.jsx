import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";

import course1 from "../assets/course1.webp";
import course2 from "../assets/course2.webp";
import course3 from "../assets/course3.webp";

export const Courses = () => {
  const courses = [
    {
      image: course1,
      title:
        "Mindfulness Leadership for Agile Organization and Digital Transformation",
      description:
        "Pelatihan ini memperkenalkan konsep Mindfulness dan bagaimana penerapannya dalam pekerjaan Anda, untuk perkembangan diri dan organisasi....",
      date: "25 - 26 Nov 2025",
      status: "Offline Class",
      link: "#",
    },
    {
      image: course2,
      title: "Certified Assessor Training",
      description:
        "Certified Assessor Training mengajarkan untuk mengidentifikasi, menempatkan, mengembangkan, serta mempromosikan talenta...",
      date: "19 - 20 Nov 2025",
      status: "Offline Class",
      link: "#",
    },
    {
      image: course3,
      title: "Empowering People through Coaching, Counseling and Mentoring",
      description:
        "Melalui pelatihan ini Anda akan menguasai proses pemberdayaan SDM, dari level atas sampai bawah...",
      date: "21 - 22 Nov 2025",
      status: "Offline Class",
      link: "#",
    },
    {
      image: course1,
      title:
        "Mindfulness Leadership for Agile Organization and Digital Transformation",
      description:
        "Pelatihan ini memperkenalkan konsep Mindfulness dan bagaimana penerapannya dalam pekerjaan Anda...",
      date: "23 - 24 Nov 2025",
      status: "Offline Class",
      link: "#",
    },
    {
      image: course2,
      title:
        "Mindfulness Leadership for Agile Organization and Digital Transformation",
      description:
        "Pelatihan ini memperkenalkan konsep Mindfulness dan bagaimana penerapannya dalam pekerjaan Anda...",
      date: "27 - 28 Nov 2025",
      status: "Offline Class",
      link: "#",
    },
  ];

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
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold">COURSES</h1>
      </div>

      <div className="relative group">
        <Slider {...settings}>
          {courses.map((course, index) => (
            <div key={index} className="px-2 sm:px-4">
              <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-[220px] sm:h-[250px] md:h-[280px] object-cover"
                />
                <div className="p-4">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-semibold mb-2 hover:underline">
                    {course.title}
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base md:text-lg mb-4">
                    {course.description}
                  </p>
                  <div className="flex justify-between text-sm text-gray-500 mb-2">
                    <span>{course.date}</span>
                    <span>{course.status}</span>
                  </div>
                  <a
                    href={course.link}
                    className="text-blue-600 font-medium underline text-sm sm:text-base"
                  >
                    {course.link !== "#" ? course.link : "Read More"}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      <div className="flex justify-center mt-10">
        <a className="text-[#8cbbcc] text-base sm:text-lg md:text-xl font-bold" href="#">
          See All Courses...
        </a>
      </div>
    </div>
  );
};
