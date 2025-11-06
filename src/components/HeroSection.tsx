import React from "react";
import Button from "./Button";
import santorini from "../images/santorini.jpg";
import marrakech from "../images/morocco.jpg";
import rome from "../images/italy.jpg";

const HeroSection: React.FC = () => {
  return (
    <section className="relative w-full text-white">
      {/* Background */}
      <div
        className="relative w-full min-h-[90vh] flex flex-col justify-center items-start text-left"
      >

        {/* Content */}
        <div className="relative z-10 max-w-2xl pl-8 md:pl-20 pr-6 py-32">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-gray">
            Discover beauty beyond borders
          </h1>
          <p className="text-lg md:text-xl text-gray-800  mb-10 max-w-md leading-relaxed">
            From turquoise beaches to mountain escapes, explore the world’s most
            breathtaking destinations all in one place.
          </p>

          <Button
            label="Start exploring"
            className="bg-[#0E0E52] text-white hover:bg-[#1B1B7A]"
          />
        </div>

        {/* Search Bar */}
        <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-[90%] md:w-[75%] bg-white/90 rounded-2xl shadow-lg p-6 flex flex-col md:flex-row gap-6 items-center justify-between backdrop-blur-md">
          <div className="flex flex-col md:flex-row gap-6 w-full justify-between">
            <div className="flex-1">
              <label className="block text-black font-semibold mb-1">
                Destination
              </label>
              <input
                type="text"
                placeholder="The Maldives"
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-black"
              />
            </div>
            <div className="flex-1">
              <label className="block text-black font-semibold mb-1">
                Check-in
              </label>
              <input
                type="date"
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-black"
              />
            </div>
            <div className="flex-1">
              <label className="block text-black font-semibold mb-1">
                Check-out
              </label>
              <input
                type="date"
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-black"
              />
            </div>
            <div className="flex-1">
              <label className="block text-black font-semibold mb-1">
                Room & Guest
              </label>
              <input
                type="text"
                placeholder="2 Rooms, 2 Guests"
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-black"
              />
            </div>
          </div>

          <Button
            label="Search"
            className="mt-4 md:mt-0 bg-[#0E0E52] text-white hover:bg-[#1B1B7A] w-full md:w-auto px-8 py-3"
          />
        </div>
      </div>

      {/* TOP PLACES SECTION */}
      <div className="w-full max-w-6xl mx-auto px-6 pt-32 pb-20">
        <h2 className="text-2xl md:text-3xl font-semibold text-black mb-10">
          Top Places
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {[{
              title: "Santorini, Greece",
              rating: "⭐ 4.8 (740 Reviews)",
              image: santorini,
            },
            {
              title: "Marrakech, Morocco",
              rating: "⭐ 4.6 (591 Reviews)",
              image: marrakech,
            },
            {
              title: "Colosseum, Rome",
              rating: "⭐ 4.7 (637 Reviews)",
              image: rome,
            },
          ].map((place) => (
            <div
              key={place.title}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <img
                src={place.image}
                alt={place.title}
                className="w-full h-56 object-cover"
              />
              <div className="p-5 text-left text-black">
                <h3 className="font-semibold text-lg mb-1">{place.title}</h3>
                <p className="text-sm text-black">{place.rating}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
