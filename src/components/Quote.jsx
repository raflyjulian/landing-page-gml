import React from "react";
import bg1 from "../assets/quote/bg1.webp";
import bg2 from "../assets/quote/bg2.png";
import bg3 from "../assets/quote/bg3.png";
import bg4 from "../assets/quote/bg4.webp";
import bg5 from "../assets/quote/bg5.webp";
import jokowi from "../assets/quote/jokowi.webp";

export const Quote = () => {
  return (
    <div className="md:h-[450px] p-3 md:p-0 relative mb-10">
      <div className="md:block hidden absolute md:bottom-0 bottom-[150px] right-0 pr-0 translate-x-[210px]">
        <span className="inline-block w-full">
          <img src={bg4} alt="" className="w-[850px]"/>
        </span>
      </div>
      <div className="md:max-w-2xl p-3 lg:max-w-6xl mx-auto h-full md:pt-20 px-0 relative">
        <div className="md:block hidden absolute top-20 left-0">
          <span>
            <img src={bg1} alt="" />
          </span>
        </div>
        <div className="md:block hidden absolute bottom-0 left-0">
          <span>
            <img src={bg5} alt="" />
          </span>
        </div>
        <div className="md:block hidden absolute bottom-0 right-0 z-10 translate-x-[80px]">
          <span>
            <img src={jokowi} alt="" className="w-[450px]"/>
          </span>
        </div>
        <h1 className="font-ibara md:text-4xl text-2xl font-bold mb-9 relative z-30  top-[-30px]">Vision of Indonesia Emas</h1>
        <div className="w-full md:h-[280px] path-vision relative -ml-0 mr-[-100px] bg-[#E8DCC5]/30 backdrop-blur-md rounded-xl">
          <div className="md:block hidden absolute left-1 top-">
            <span>
              <img src={bg2} alt="" />
            </span>
          </div>
          <div className="md:block hidden absolute right-[370px] top-[180px]">
            <span>
              <img src={bg3} alt="" />
            </span>
          </div>
          <div className="md:w-[65%] md:pt-[50px] md:pb-[10px] md:pl-[65px] pl-[30px] py-[30px] pr-[30px]">
            <p className="font-serif md:text-[27px] text-[19px] font-medium mb-3">
              Indonesia menuju tahun 2045 menjadi negara maju dan salah satu 5
              kekuatan ekonomi dunia dengan kualitas manusia yang unggul serta
              menguasai ilmu pengetahuan dan teknologi …
            </p>
            <p className="font-serif md:text-[23px] text-[18px] font-medium ">Joko Widodo, Mei 2019</p>
          </div>
        </div>
      </div>
    </div>
  );
};
