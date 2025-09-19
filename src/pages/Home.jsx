import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Banner from "../assets/banner.jpg";

import p1 from "../assets/p1.png";
import p4 from "../assets/p4.png";
import p8 from "../assets/p8.png";
import p12 from "../assets/p12.png";

const Home = () => {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const navigate = useNavigate();

  const handleHeroBooking = (e) => {
    e.preventDefault();
    if (!startDate || !endDate) {
      alert("Please select both start and end dates.");
      return;
    }
    navigate("/book/0", { state: { startDate, endDate } });
  };

  const handleCarBooking = (carId) => {
    navigate(`/book/${carId}`, { state: { startDate, endDate } });
  };

  const featuredCars = [
    { id: 1, title: "Hundai Aura", Fuel: "Petrol", image: p1 },
    { id: 4, title: "Toyota Urban Cruiser", Fuel: "Petrol", image: p4 },
    { id: 8, title: "Toyota Urban Cruiser", Fuel: "Petrol", image: p8 },
    { id: 12, title: "Toyota Urban Cruiser", Fuel: "Petrol", image: p12 },
  ];

  return (
    <div className="w-full">
      <div className="relative w-full h-screen">
        <img src={Banner} alt="Banner" className="w-full h-full object-cover" />

        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Welcome to Car Rental
          </h1>
          <p className="text-white text-lg mb-8">
            Rent your favorite car easily and quickly!
          </p>

          <form
            onSubmit={handleHeroBooking}
            className="bg-white rounded-xl shadow-lg p-6 flex flex-col md:flex-row gap-4 items-center"
          >
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                From Date
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">
                To Date
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Book Now
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-6xl mx-auto py-12 px-6">
        <h2 className="text-3xl font-bold text-center mb-8">Featured Cars</h2>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {featuredCars.map((car) => (
            <div
              key={car.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
            >
              <img
                src={car.image}
                alt={car.title}
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold mb-2">{car.title}</h3>
                <p className="text-gray-600 mb-4">{car.Fuel}</p>
                <button
                  onClick={() => handleCarBooking(car.id)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
