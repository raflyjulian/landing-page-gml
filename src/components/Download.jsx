import React, { useState } from "react";
import ImgRight from "../assets/buletin.png";
import ImgLeft from "../assets/catalog.jpg";

export const Download = () => {
  const [showForm, setShowForm] = useState(false);

  const handleForm = () => setShowForm(true);
  const closeForm = () => setShowForm(false);

  return (
    <div className="py-10 px-4 md:px-12">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-5">
          Download E-Catalogue dan E-Buletin
        </h2>
        <p className="text-gray-600">
          Klik cover image untuk mendownload E-Catalogue atau E-Buletin
        </p>
      </div>

      <div className="grid grid-cols-2 gap-5 place-items-center mt-10">
        <div className="flex flex-col items-center">
          <img
            src={ImgLeft}
            alt="E-Catalogue Image"
            className="w-full max-w-[150px] sm:max-w-[200px] md:max-w-[420px] object-cover cursor-pointer rounded-lg shadow-md"
            onClick={handleForm}
          />
          <p className="mt-4 text-lg font-medium">E-Catalogue</p>
        </div>
        <div className="flex flex-col items-center">
          <img
            src={ImgRight}
            alt="E-Buletin Image"
            className="w-full max-w-[150px] sm:max-w-[200px] md:max-w-[420px] object-cover cursor-pointer rounded-lg shadow-md"
            onClick={handleForm}
          />
          <p className="mt-4 text-lg font-medium">E-Buletin</p>
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 overflow-y-auto">
          <div className="bg-white p-8 rounded-lg w-full max-w-md shadow-lg relative">
            <button
              onClick={closeForm}
              className="absolute top-3 right-3 text-gray-600 text-4xl font-bold hover:text-gray-900"
            >
              &times;
            </button>
            <h2 className="text-2xl font-semibold mb-5 text-center">Request</h2>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="Company Name"
                className="w-full border p-2 rounded"
              />
              <input
                type="text"
                placeholder="Department"
                className="w-full border p-2 rounded"
              />
              <input
                type="text"
                placeholder="Job Title"
                className="w-full border p-2 rounded"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full border p-2 rounded"
              />
              <input
                type="text"
                placeholder="Phone"
                className="w-full border p-2 rounded"
              />

              <button
                type="submit"
                className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
