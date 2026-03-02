import React from "react";

const Footer = () => {
  return (
    <div className="bg-[#F0F0F0] w-full">

      {/* NEWSLETTER BOX */}
      <div className="bg-black text-white rounded-xl p-6 md:p-8 
        flex flex-col md:flex-row items-start md:items-center 
        mx-4 md:mx-40 mt-16 gap-6">

        <h1 className="text-xl md:text-3xl font-extrabold text-center md:text-left">
          STAY UPTO DATE ABOUT <br /> OUR LATEST OFFERS
        </h1>

        <ul className="text-sm w-full md:w-auto md:ml-auto space-y-3">
          <li className="text-[#00000066] bg-white rounded-3xl py-2 px-6 font-light text-center md:text-left">
            ✉ Enter your email address
          </li>

          <li className="text-black bg-white rounded-3xl py-2 px-6 font-semibold text-center cursor-pointer">
            Subscribe to Newsletter
          </li>
        </ul>
      </div>

      {/* FOOTER LINKS */}
      <div className="mt-16 px-6 md:px-36 
        grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10">

        {/* BRAND */}
        <div>
          <h1 className="font-extrabold text-2xl">SHOP.CO</h1>
          <p className="text-xs text-[#00000099] mt-4">
            We have clothes that suits your style and which you’re proud to wear.
            From women to men.
          </p>
        </div>

        {/* COMPANY */}
        <ul>
          <li className="font-semibold mb-3">COMPANY</li>
          <li className="text-[#00000099] text-sm">About</li>
          <li className="text-[#00000099] text-sm">Features</li>
          <li className="text-[#00000099] text-sm">Work</li>
          <li className="text-[#00000099] text-sm">Career</li>
        </ul>

        {/* HELP */}
        <ul>
          <li className="font-semibold mb-3">HELP</li>
          <li className="text-[#00000099] text-sm">Customer Support</li>
          <li className="text-[#00000099] text-sm">Delivery Details</li>
          <li className="text-[#00000099] text-sm">Terms & Conditions</li>
          <li className="text-[#00000099] text-sm">Privacy Policy</li>
        </ul>

        {/* FAQ */}
        <ul>
          <li className="font-semibold mb-3">FAQ</li>
          <li className="text-[#00000099] text-sm">Account</li>
          <li className="text-[#00000099] text-sm">Manage Deliveries</li>
          <li className="text-[#00000099] text-sm">Orders</li>
          <li className="text-[#00000099] text-sm">Payments</li>
        </ul>

        {/* RESOURCES */}
        <ul>
          <li className="font-semibold mb-3">RESOURCES</li>
          <li className="text-[#00000099] text-sm">Free Books</li>
          <li className="text-[#00000099] text-sm">Development Tutorial</li>
          <li className="text-[#00000099] text-sm">How to - Blog</li>
          <li className="text-[#00000099] text-sm">Youtube Playlist</li>
        </ul>
      </div>

      {/* COPYRIGHT */}
      <hr className="mt-10" />
      <div className="text-center text-[#00000099] text-sm py-4">
        Shop.co ©  2025 - 2026, All Rights Reserved <br />
        <span className="font-bold text-black">Made by Rida Khan ❤️</span>
      </div>
 
    </div>
  );
};

export default Footer;
