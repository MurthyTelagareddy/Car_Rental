import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CarFront } from "lucide-react";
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

const cars = [
  {
    id: 1,
    title: "Hundai Aura",
    Fuel: "Petrol",
    image: p1,
    transimissinon: "Manual",
    seating: "4",
    Year: "2012",
    codition: "Good",
  },
  {
    id: 2,
    title: "Hundai Creta",
    Fuel: "Diesel",
    image: p2,
    transimissinon: "Manual",
    seating: "5",
    Year: "2015",
    codition: "Good",
  },
  {
    id: 3,
    title: "Maruthi Suzuki Brezza",
    Fuel: "Diesel",
    image: p3,
    transimissinon: "Automatic",
    seating: "5",
    Year: "2019",
    codition: "Good",
  },
  {
    id: 4,
    title: "Toyota Urban Cruiser",
    Fuel: "Petrol",
    image: p4,
    transimissinon: "Automatic",
    seating: "5",
    Year: "2022",
    codition: "Good",
  },
  {
    id: 5,
    title: "Hundai Aura",
    Fuel: "Petrol",
    image: p5,
    transimissinon: "Automatic",
    seating: "4",
    Year: "2024",
    codition: "Good",
  },
  {
    id: 6,
    title: "Hundai Creta",
    Fuel: "Diesel",
    image: p6,
    transimissinon: "Manual",
    seating: "5",
    Year: "2018",
    codition: "Good",
  },
  {
    id: 7,
    title: "Maruthi Suzuki Brezza",
    Fuel: "Diesel",
    image: p7,
    transimissinon: "Automatic",
    seating: "5",
    Year: "2017",
    codition: "Good",
  },
  {
    id: 8,
    title: "Toyota Urban Cruiser",
    Fuel: "Petrol",
    image: p8,
    transimissinon: "Manual",
    seating: "7",
    Year: "2016",
    codition: "Good",
  },
  {
    id: 9,
    title: "Hundai Aura",
    Fuel: "Petrol",
    image: p9,
    transimissinon: "Automatic",
    seating: "4",
    Year: "2020",
    codition: "Good",
  },
  {
    id: 10,
    title: "Hundai Creta",
    Fuel: "Diesel",
    image: p10,
    transimissinon: "Manual",
    seating: "4",
    Year: "2024",
    codition: "Good",
  },
  {
    id: 11,
    title: "Maruthi Suzuki Brezza",
    Fuel: "Diesel",
    image: p11,
    transimissinon: "Manual",
    seating: "5",
    Year: "2011",
    codition: "Good",
  },
  {
    id: 12,
    title: "Toyota Urban Cruiser",
    Fuel: "Petrol",
    image: p12,
    transimissinon: "Automatic",
    seating: "5",
    Year: "2011",
    codition: "Good",
  },
];

const Details = () => {
  const { carId } = useParams();
  const navigate = useNavigate();

  const car = cars.find((c) => c.id === parseInt(carId));

  if (!car) {
    return <h2 className="text-center mt-20 text-red-500">Car not found</h2>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8 flex justify-center">
      <div className="flex max-w-5xl bg-white shadow-lg rounded-2xl overflow-hidden">
        <div className="w-1/2 p-4 flex justify-center items-center bg-gray-50">
          <img
            src={car.image}
            alt={car.title}
            className="w-full h-80 object-contain rounded-lg"
          />
        </div>

        <div className="w-1/2 p-6">
          <h1 className="text-3xl font-bold mb-4 flex items-center gap-2">
            <CarFront size={28} className="text-blue-600" />
            {car.title}
          </h1>

          <div className="space-y-3 text-gray-700">
            <p>
              <strong>Fuel:</strong> {car.Fuel}
            </p>
            <p>
              <strong>Transmission:</strong> {car.transimissinon}
            </p>
            <p>
              <strong>Seating Capacity:</strong> {car.seating}
            </p>
            <p>
              <strong>Year:</strong> {car.Year}
            </p>
            <p>
              <strong>Condition:</strong> {car.codition}
            </p>
          </div>

          <p className="text-gray-600 mt-6 mb-6">
            The {car.title} is a reliable and comfortable car. It runs on{" "}
            {car.Fuel}, has a seating capacity of {car.seating}, and comes with{" "}
            {car.transimissinon} transmission. Perfect for both city and highway
            drives.
          </p>

          <div className="flex justify-between">
            <button
              onClick={() => navigate(-1)}
              className="bg-gray-400 text-white px-4 py-2 rounded-lg hover:bg-gray-500"
            >
              Go Back
            </button>
            <button
              onClick={() => navigate(`/book/${car.id}`)}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;
