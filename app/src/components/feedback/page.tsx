import React from "react";

const Feedback = () => {
  return (
    <div className="px-4 md:px-20 mt-12">

      {/* HEADING */}
      <h1 className="font-extrabold text-2xl md:text-3xl text-center md:text-left">
        OUR HAPPY CUSTOMERS
      </h1>

      {/* CARDS */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">

        {/* CUSTOMER 1 */}
        <div className="h-auto w-full max-w-[300px] px-5 py-6 border rounded-2xl border-[#0000001A]">
          <div className="text-[#FFc633] text-xl">
            &#9733;&#9733;&#9733;&#9733;&#9733;
          </div>

          <h2 className="font-semibold flex items-center mt-2">
            Sarah M.
            <span className="ml-2 flex items-center justify-center w-4 h-4 bg-green-500 rounded-full text-white text-xs">
              &#10004;
            </span>
          </h2>

          <p className="text-xs mt-2 text-gray-600">
            "I'm blown away by the quality and style of the clothes I received from
            Shop.co. From casual wear to elegant dresses, every piece exceeded my expectations."
          </p>
        </div>

        {/* CUSTOMER 2 */}
        <div className="h-auto w-full max-w-[300px] px-5 py-6 border rounded-2xl border-[#0000001A]">
          <div className="text-[#FFc633] text-xl">
            &#9733;&#9733;&#9733;&#9733;&#9733;
          </div>

          <h2 className="font-semibold flex items-center mt-2">
            Alex K.
            <span className="ml-2 flex items-center justify-center w-4 h-4 bg-green-500 rounded-full text-white text-xs">
              &#10004;
            </span>
          </h2>

          <p className="text-xs mt-2 text-gray-600">
            "Finding clothes that align with my personal style used to be a challenge
            until I discovered Shop.co. Their range is truly remarkable."
          </p>
        </div>

        {/* CUSTOMER 3 */}
        <div className="h-auto w-full max-w-[300px] px-5 py-6 border rounded-2xl border-[#0000001A]">
          <div className="text-[#FFc633] text-xl">
            &#9733;&#9733;&#9733;&#9733;&#9733;
          </div>

          <h2 className="font-semibold flex items-center mt-2">
            James L.
            <span className="ml-2 flex items-center justify-center w-4 h-4 bg-green-500 rounded-full text-white text-xs">
              &#10004;
            </span>
          </h2>

          <p className="text-xs mt-2 text-gray-600">
            "As someone who's always on the lookout for unique fashion pieces,
            I'm thrilled to have stumbled upon Shop.co. The selection is on-point."
          </p>
        </div>

      </div>
    </div>
  );
};

export default Feedback;
