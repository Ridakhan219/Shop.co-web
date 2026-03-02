import React from 'react'

const Arrivals = () => {
  return (
    <div className="px-4 md:px-10">
      
      {/* Title */}
      <h2 className="font-extrabold text-3xl md:text-4xl my-12 text-center">
        NEW ARRIVALS
      </h2>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        
         {/* Card 1  */}


{/* Product Card */}
<div className="group relative bg-[#F0EEED] rounded-3xl p-3 transition-all duration-300 hover:shadow-2xl">
  
  {/* Image Container with Hover Overlay */}
  <div className="relative overflow-hidden rounded-2xl">
    <img
      src="/shirt.jpg"
      alt="shirt"
      height={100}
      width={100}
      className="w-full object-cover rounded-2xl transition-transform duration-500 group-hover:scale-110"
    />
    
    {/* Buy Now Button Overlay */}
    <div className="absolute inset-0 flex items-end justify-center p-3 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/20">
      <button className="w-full bg-white text-black py-2.5 rounded-xl font-bold text-sm uppercase tracking-wider transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 hover:bg-black hover:text-white">
        Buy Now
      </button>
    </div>
  </div>

  {/* Product Details */}
  <div className="px-1">
    <b className="block mt-3 text-sm md:text-base truncate">
      T-SHIRT WITH TAPE DETAILS
    </b>
    
    <div className="flex items-center gap-2 mt-1">
      <div className="text-[#FFC633] text-lg">
        ★★★★★
      </div>
      <span className="text-black/60 text-sm font-medium">4.5/5</span>
    </div>

    <h2 className="font-bold text-xl mt-1">$120</h2>
  </div>
</div>










        {/* Card 2 */}
       {/* Product Card - Skinny Fit Jeans */}
<div className="group relative bg-[#F0EEED] rounded-3xl p-3 transition-all duration-300 hover:shadow-2xl">
  
  {/* Image Container with Hover Effect */}
  <div className="relative overflow-hidden rounded-3xl">
    <img
      src="/skinnyjeans.jpg"
      alt="pants"
      height={100}
      width={100}
      className="w-full object-cover rounded-3xl transition-transform duration-700 group-hover:scale-110"
    />
    
    {/* Buy Now Overlay - Appears on Hover */}
    <div className="absolute inset-0 flex items-end justify-center p-4 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/10">
      <button className="w-full bg-white text-black py-3 rounded-2xl font-bold text-sm uppercase tracking-wide shadow-2xl transform translate-y-6 group-hover:translate-y-0 transition-transform duration-300 hover:bg-black hover:text-white">
        Buy Now
      </button>
    </div>
  </div>

  {/* Product Details */}
  <div className="px-1">
    <b className="block mt-3 text-lg">SKINNY FIT JEANS</b>
    
    <div className="flex items-center gap-2 mt-1">
      <div className="text-[#FFC633] text-xl">
        ★★★★ <span className="text-gray-400">★</span>
      </div>
      <span className="text-black text-sm font-medium">3.5/5</span>
    </div>

    <h2 className="font-bold text-2xl mt-2 flex items-center">
      $240
      <span className="line-through text-gray-400 text-base ml-2 font-medium">$260</span>
      <span className="text-[#FF3333] bg-red-50 rounded-full px-3 py-1 ml-3 text-xs font-bold">
        -20%
      </span>
    </h2>
  </div>
</div>

        {/* Card 3 */}
      {/* Card 3 - Checkered Shirt */}
<div className="group relative bg-[#F0EEED] rounded-3xl p-3 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
  
  {/* Image Container */}
  <div className="relative overflow-hidden rounded-3xl">
    <img
      src="/checked.jpg"
      alt="shirt"
      height={100}
      width={100}
      className="w-full object-cover rounded-3xl transition-transform duration-500 group-hover:scale-110"
    />
    
    {/* Buy Now Overlay */}
    <div className="absolute inset-0 flex items-end justify-center p-4 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/15">
      <button className="w-full bg-white text-black py-2.5 rounded-2xl font-bold text-sm uppercase tracking-tight shadow-xl transform translate-y-8 group-hover:translate-y-0 transition-all duration-300 hover:bg-black hover:text-white">
        Buy Now
      </button>
    </div>
  </div>

  {/* Product Details */}
  <div className="px-1">
    <b className="block mt-3 text-lg transition-colors duration-300 group-hover:text-gray-700">
      CHECKERED SHIRT
    </b>
    
    <div className="flex items-center gap-2 mt-1">
      <div className="text-[#FFC633] text-xl">
        ★★★★★
      </div>
      <span className="text-black/70 text-sm">4.5/5</span>
    </div>

    <h2 className="font-bold text-2xl mt-1">$180</h2>
  </div>
</div>

        {/* Card 4 */}
       {/* Card 4 - Sleeve Striped T-Shirt */}
<div className="group relative bg-[#F0EEED] rounded-3xl p-3 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
  
  {/* Image Container with Hover Effects */}
  <div className="relative overflow-hidden rounded-3xl">
    <img
      src="/shirttC.jpg"
      alt="shirt"
      height={100}
      width={100}
      className="w-full object-cover rounded-3xl transition-transform duration-500 group-hover:scale-110"
    />
    
    {/* Buy Now Overlay */}
    <div className="absolute inset-0 flex items-end justify-center p-4 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/15">
      <button className="w-full bg-white text-black py-2.5 rounded-2xl font-bold text-sm uppercase tracking-wide shadow-xl transform translate-y-8 group-hover:translate-y-0 transition-all duration-300 hover:bg-black hover:text-white">
        Buy Now
      </button>
    </div>
  </div>

  {/* Product Details */}
  <div className="px-1">
    <b className="block mt-3 text-lg">SLEEVE STRIPED T-SHIRT</b>
    
    <div className="flex items-center gap-2 mt-1">
      <div className="text-[#FFC633] text-xl">
        ★★★★★
      </div>
      <span className="text-black/60 text-sm font-medium">4.5/5</span>
    </div>

    <h2 className="font-bold text-2xl mt-1 flex items-center gap-2">
      $130
      <span className="line-through text-gray-400 text-base font-medium">$160</span>
      <span className="text-[#FF3333] bg-red-50 rounded-full px-3 py-1 text-xs font-bold">
        -30%
      </span>
    </h2>
  </div>
</div>
</div>

      {/* Button */}
      
     <div className="flex justify-center my-16">
       <button className="py-3 px-16 border rounded-3xl border-[#0000001A]">
          View All
       </button>
     </div>

       <hr className="bg-[#F2F0F1]" />

   </div>
  )
}

export default Arrivals
