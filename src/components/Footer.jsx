import React from "react";
import cdhx from "../assets/cdhx.png";
import gml from "../assets/gml.png";

export const Footer = () => {
  return (
    <footer className="py-24 px-16 md:px-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-24">
        <div className="flex flex-col gap-6">
          <img src={cdhx} alt="cdhx icon" className="w-56 md:w-72" />

          <h3 className="font-ibara text-3xl font-semibold">
            Learning Platform
          </h3>

          <div className="flex items-center gap-3">
            <p className="font-ibara text-3xl font-semibold">powered by</p>
            <img src={gml} alt="gml icon" className="w-24" />
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <h3 className="text-xl font-semibold">About CDHX</h3>
          <a className="text-lg" href="#">
            Volunteer Board of Advisors
          </a>
          <a className="text-lg" href="#">
            Our Differences
          </a>
          <a className="text-lg" href="#">
            Curriculum
          </a>

          <div className="mt-2 border border-black px-4 py-3 rounded-lg w-max md:w-max">
            <p className="text-lg font-medium">
              Visitor : <span className="font-semibold">175229</span>
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <h3 className="text-xl font-semibold">Product</h3>
          <a className="text-lg" href="#">
            Course
          </a>
          <a className="text-lg" href="#">
            Catalogue
          </a>
        </div>

        <div className="flex flex-col gap-5">
          <h3 className="text-xl font-semibold">Company</h3>
          <a className="text-lg" href="#">
            ONE GML Consulting
          </a>
          <a className="text-lg" href="#">
            Contact Us
          </a>
          <a className="text-lg" href="#">
            Privacy Policy
          </a>
          <a className="text-lg" href="#">
            Terms and Conditions
          </a>
        </div>
      </div>
      <br />
      <br />
      <div className="mt-14 text-center">
        <p className="text-lg">2025 © ONE GML Consulting</p>
      </div>
    </footer>
  );
};
