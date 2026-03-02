import React from 'react'

const Hero = () => {
  return (
    <div className="bg-[#F2F0F1] w-full overflow-hidden">

      {/* Top Section */}
      <div className="flex flex-col-reverse md:flex-row items-center max-w-7xl mx-auto px-4 md:px-10 py-10 gap-10">

        {/* Text */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
            FIND CLOTHES <br />
            THAT MATCHES <br />
            YOUR STYLE
          </h1>

          <p className="text-sm sm:text-base text-gray-600 mt-4">
            Browse through our diverse range of meticulously crafted garments,
            designed to bring out your individuality and cater to your sense of style.
          </p>

          <button className="bg-black text-white h-12 w-full sm:w-44 rounded-full mt-6">
            Shop Now
          </button>

          {/* Stats */}
          <div className="flex flex-wrap justify-center md:justify-start gap-8 mt-10">
            <div>
              <h2 className="font-semibold text-2xl">200+</h2>
              <p className="text-xs">International Brands</p>
            </div>
            <div>
              <h2 className="font-semibold text-2xl">2,000+</h2>
              <p className="text-xs">High-Quality Products</p>
            </div>
            <div>
              <h2 className="font-semibold text-2xl">3,000+</h2>
              <p className="text-xs">Happy Customers</p>
            </div>
          </div>
        </div>

        {/* Image */}
        <div className="w-full md:w-1/2">
          <img
            src="/frontpic.jpg"
            alt="Hero"
            height={100}
            width={500}
            className="  object-cover "
          />
        </div>
      </div>

      {/* Brand Bar */}



<div className="bg-black text-white py-6 overflow-hidden whitespace-nowrap">
  {/* Wrapper for the animation */}
  <div className="animate-marquee flex gap-20 items-center">
    
    {/* First Set of Brands */}
    <ul className="flex gap-20 justify-center items-center text-2xl md:text-4xl font-bold italic tracking-tighter">
      <li>VERSACE</li>
      <li>ZARA</li>
      <li>GUCCI</li>
      <li>PRADA</li>
      <li>Calvin Klein</li>
    </ul>

    {/* dublicate for infinite loop */}
    <ul className="flex gap-20 justify-center items-center text-2xl md:text-4xl font-bold italic tracking-tighter">
      <li>VERSACE</li>
      <li>ZARA</li>
      <li>GUCCI</li>
      <li>PRADA</li>
      <li>Calvin Klein</li>
    </ul>
    
  </div>
</div>


    </div>
  )
}

export default Hero
