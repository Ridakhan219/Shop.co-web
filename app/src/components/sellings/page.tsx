import React from "react";

const Sellings = () => {
  return (
    <div className="px-4 md:px-20 mt-12">

      {/* HEADING */}
      <h1 className="font-extrabold text-2xl md:text-4xl text-center my-12">
        TOP SELLING
      </h1>

      {/* PRODUCTS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 place-items-center">

        {/* CARD 1 */}
        <div className="w-56">
          <div className="h-60 rounded-2xl bg-[#F0EEED]">
            <img
              src="/verticleShirt.jpg"
              alt="shirt"
              className="h-full w-full object-cover rounded-2xl"
            />
          </div>

          <b className="block mt-2">VERTICAL STRIPED SHIRT</b>

          <div className="text-[#FFC633] text-xl">
            &#9733;&#9733;&#9733;&#9733;&#9733;
            <span className="text-black text-sm ml-1">5.0/5</span>
          </div>

          <h2 className="font-semibold">
            $121
            <span className="line-through ml-2 text-gray-400">$232</span>
            <span className="ml-2 text-[#FF3333] bg-red-100 px-2 py-1 rounded-3xl text-sm">
              -20%
            </span>
          </h2>
        </div>

        {/* CARD 2 */}
        <div className="w-56">
          <div className="h-60 rounded-2xl bg-[#F0EEED]">
            <img
              src="/graphicShirt.avif"
              alt="shirt"
              className="h-full w-full object-cover rounded-2xl"
            />
          </div>

          <b className="block mt-2">COURAGE GRAPHIC T-SHIRT</b>

          <div className="text-[#FFC633] text-xl">
            &#9733;&#9733;&#9733;&#9733;
            <span className="text-black text-sm ml-1">4.0/5</span>
          </div>

          <h2 className="font-semibold">$145</h2>
        </div>

        {/* CARD 3 */}
        <div className="w-56">
          <div className="h-60 rounded-2xl bg-[#F0EEED]">
            <img
              src="/shorts.jpg"
              alt="shorts"
              className="h-full w-full object-cover rounded-2xl"
            />
          </div>

          <b className="block mt-2">LOOSE FIT BERMUDA SHORTS</b>

          <div className="text-[#FFC633] text-xl">
            &#9733;&#9733;&#9733;
            <span className="text-black text-sm ml-1">3.0/5</span>
          </div>

          <h2 className="font-semibold">$80</h2>
        </div>

        {/* CARD 4 */}
        <div className="w-56">
          <div className="h-60 rounded-2xl bg-[#F0EEED]">
            <img
              src="/fadded skinny jeans.avif"
              alt="jeans"
              className="h-full w-full object-cover rounded-2xl"
            />
          </div>

          <b className="block mt-2">FADED SKINNY JEANS</b>

          <div className="text-[#FFC633] text-xl">
            &#9733;&#9733;&#9733;&#9733;&#9733;
            <span className="text-black text-sm ml-1">4.5/5</span>
          </div>

          <h2 className="font-semibold">$210</h2>
        </div>

      </div>

      {/* BUTTON */}
      <div className="flex justify-center mt-16">
        <button className="py-3 px-16 border rounded-3xl border-[#0000001A] hover:bg-black hover:text-white transition">
          View All
        </button>
      </div>

    </div>
  );
};

export default Sellings;
