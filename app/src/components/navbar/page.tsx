"use client";

import { useState } from 'react';

const Navbar = () => {
  // State to manage the mobile menu toggle
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>

      <div className="bg-black text-white text-center px-4 py-2 md:py-3 text-xs sm:text-sm md:text-base">
  Sign up and get 20% off your first order.
  <span className="underline cursor-pointer ml-1">
    Sign Up Now
  </span>
</div>


      <div className="container mx-auto text-black my-3">
        <nav className="flex justify-between items-center py-4 px-3 gap-10">
          <h1 className="text-4xl font-extrabold sm:text-lg md:text-lg lg:text-4xl">SHOP.CO</h1>

          {/* Desktop Navigation Menu */}
          <ul className="font-normal text-base gap-5 hidden sm:flex md:flex">
            <li>Shop</li>
            <li>On sale</li>
            <li>New arrivals</li>
            <li>Brands</li>
          </ul>

          {/* Search Bar for Large Screens */}
          <div className="relative flex-1 hidden sm:flex">
            <span className="absolute mr-3 top-[50%] translate-y-[-50%] left-3">
              {/* &#128270; */}
              
            </span>
            <input
              type="text"
              name=""
              id=""
              placeholder="Search for products..."
              className="pl-10 rounded-3xl h-10 w-full bg-gray-200 border-0"
            />
          </div>

          {/* Icons for Cart, Profile, and Search (visible on all screens) */}
          <div className="flex gap-4">
            <span className="text-2xl sm:hidden">&#128270;</span>
            <span className="text-2xl">&#128722;</span>
            <span className="text-2xl">&#128100;</span>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="sm:hidden flex items-center">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-2xl"
            >
              &#9776; {/* Hamburger Icon */}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Menu (hidden until toggled) */}
        {menuOpen && (
          <div className="sm:hidden flex flex-col items-center gap-4 py-4">
            <ul className="font-normal text-base">
              <li>Shop</li>
              <li>On sale</li>
              <li>New arrivals</li>
              <li>Brands</li>
            </ul>

            {/* Search Bar for Mobile */}
            <div className="relative w-full mt-4">
              <span className="absolute mr-3 top-[50%] translate-y-[-50%] left-3">
                &#128270;
              </span>
              <input
                type="text"
                name=""
                id=""
                placeholder="Search for products..."
                className="pl-10 rounded-3xl h-10 w-full bg-gray-200 border-0"
              />
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Navbar;