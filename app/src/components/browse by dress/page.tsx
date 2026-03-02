import React from "react";

const BrowseDress = () => {
  return (
    <div className="px-4 md:px-16 mt-12">

      <div className="bg-[#F0F0F0] rounded-3xl py-8">

        {/* HEADING */}
        <h1 className="font-extrabold text-2xl md:text-3xl lg:text-4xl text-center mb-8">
          BROWSE BY DRESS STYLE
        </h1>

        {/* GRID IMAGES */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4 md:px-10">

          {/* Image 1 */}
          <img
            src="/casual.avif"
            alt="Casual"
            height={500}
            width={500}
            className=" object-cover rounded-3xl"
          />

          {/* Image 2 (wide on desktop) */}
          <img
            src="/men.jpg"
            alt="Formal"
            className="h-60 w-full object-cover  rounded-3xl lg:col-span-2"
          />

          {/* Image 3 (wide on desktop) */}
          <img
            src="/model3.jpg"
            alt="Party"
            className="h-60 w-full object-cover rounded-3xl lg:col-span-2"
          />

          {/* Image 4 */}
          <img
            src="/model.jpg"
            alt="model"
            className=" h-60 w-full object-cover rounded-3xl"
          />

        </div>
      </div>
    </div>
  );
};

export default BrowseDress;
