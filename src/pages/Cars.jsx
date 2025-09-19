import React from "react";
import { useNavigate } from "react-router-dom";
import p1 from "../assets/p1.png";
import p2 from "../assets/p2.png";
import p3 from "../assets/p3.png";
import p4 from "../assets/p4.png";
import p5 from "../assets/p5.png";
import p6 from "../assets/p6.png";
import p7 from "../assets/p7.png";
import p8 from "../assets/p8.png";
import p9 from "../assets/p9.png";
import p10 from "../assets/p10.png";
import p11 from "../assets/p11.png";
import p12 from "../assets/p12.png";

const cards = [
  { id: 1, title: "Hundai Aura", Fuel: "Petrol", image: p1 },
  { id: 2, title: "Hundai Creta", Fuel: "Diesel", image: p2 },
  { id: 3, title: "Maruthi Suzuki Brezza", Fuel: "Diesel", image: p3 },
  { id: 4, title: "Toyota Urban Cruiser", Fuel: "Petrol", image: p4 },
  { id: 5, title: "Hundai Aura", Fuel: "Petrol", image: p5 },
  { id: 6, title: "Hundai Creta", Fuel: "Diesel", image: p6 },
  { id: 7, title: "Maruthi Suzuki Brezza", Fuel: "Diesel", image: p7 },
  { id: 8, title: "Toyota Urban Cruiser", Fuel: "Petrol", image: p8 },
  { id: 9, title: "Hundai Aura", Fuel: "Petrol", image: p9 },
  { id: 10, title: "Hundai Creta", Fuel: "Diesel", image: p10 },
  { id: 11, title: "Maruthi Suzuki Brezza", Fuel: "Diesel", image: p11 },
  { id: 12, title: "Toyota Urban Cruiser", Fuel: "Petrol", image: p12 },
];

const CardGrid = () => {
  const navigate = useNavigate();

  const handleDetails = (id) => {
    navigate(`/cars/${id}`);
  };

  const handleBookNow = (id) => {
    navigate(`/book/${id}`);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-8">Cars</h1>
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.id}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
          >
            <img
              src={card.image}
              alt={card.title}
              className="w-full h-40 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-2">{card.title}</h2>
              <p className="text-gray-600 mb-4">{card.Fuel}</p>
              <div className="flex justify-between">
                <button
                  onClick={() => handleDetails(card.id)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Details
                </button>
                <button
                  onClick={() => handleBookNow(card.id)} // ✅ Added navigation
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CardGrid;
