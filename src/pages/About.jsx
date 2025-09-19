import React, { useEffect, useState } from "react";
import { CarFront, Users, ShieldCheck, Clock } from "lucide-react";

const About = () => {
  useEffect(() => {}, []);
  const [isOpen, isTheOpen] = useState();
  console.log(isOpen);
  return (
    <div className="min-h-screen bg-gray-100 p-8 flex justify-center">
      <div className="max-w-5xl bg-white rounded-2xl shadow-lg p-10">
        <h1 className="text-4xl font-bold text-center mb-6 text-blue-600">
          About Us
        </h1>
        <p className="text-gray-600 text-center mb-10">
          Welcome to <span className="font-semibold">Car Rental</span>, your
          trusted partner for affordable and reliable car rentals. Whether it’s
          a short city trip or a long road journey, we make traveling easy,
          comfortable, and hassle-free.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-blue-50 p-6 rounded-xl shadow-sm">
            <h2 className="text-2xl font-semibold mb-2">Our Mission</h2>
            <p className="text-gray-600">
              To provide top-quality rental services with transparent pricing,
              excellent customer support, and a wide range of vehicles to suit
              every journey.
            </p>
          </div>
          <div className="bg-green-50 p-6 rounded-xl shadow-sm">
            <h2 className="text-2xl font-semibold mb-2">Our Vision</h2>
            <p className="text-gray-600">
              To become the most reliable and customer-friendly car rental
              service, making mobility accessible to everyone.
            </p>
          </div>
        </div>

        <h2 className="text-3xl font-bold text-center mb-8">Why Choose Us?</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex flex-col items-center text-center bg-gray-50 p-6 rounded-xl shadow-sm">
            <CarFront size={36} className="text-blue-600 mb-3" />
            <h3 className="font-semibold text-lg">Wide Range of Cars</h3>
            <p className="text-gray-600 text-sm">
              From hatchbacks to SUVs, we have cars for every trip.
            </p>
          </div>
          <div className="flex flex-col items-center text-center bg-gray-50 p-6 rounded-xl shadow-sm">
            <Users size={36} className="text-green-600 mb-3" />
            <h3 className="font-semibold text-lg">Trusted by Customers</h3>
            <p className="text-gray-600 text-sm">
              Thousands of happy customers rely on our services.
            </p>
          </div>
          <div className="flex flex-col items-center text-center bg-gray-50 p-6 rounded-xl shadow-sm">
            <ShieldCheck size={36} className="text-orange-600 mb-3" />
            <h3 className="font-semibold text-lg">Safe & Reliable</h3>
            <p className="text-gray-600 text-sm">
              Well-maintained vehicles with full safety checks.
            </p>
          </div>
          <div className="flex flex-col items-center text-center bg-gray-50 p-6 rounded-xl shadow-sm">
            <Clock size={36} className="text-purple-600 mb-3" />
            <h3 className="font-semibold text-lg">24/7 Support</h3>
            <p className="text-gray-600 text-sm">
              Our team is here to help you anytime, anywhere.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
