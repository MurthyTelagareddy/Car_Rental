import React from "react";
import { useNavigate } from "react-router-dom";

const LoginSignup = () => {
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    navigate("/");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <div className="hidden md:flex flex-1 items-center justify-center bg-blue-600 text-white p-10">
        <div className="max-w-md">
          <h2 className="text-4xl font-bold mb-4">Welcome to Car Rental</h2>
          <p className="text-lg mb-6">
            Book your ride in just a few clicks! Choose from a wide range of
            cars, affordable pricing, and enjoy a seamless experience.
          </p>
          <ul className="space-y-2 text-sm">
            <li>Easy booking process</li>
            <li>Affordable prices</li>
            <li>24/7 customer support</li>
            <li>Wide selection of vehicles</li>
          </ul>
        </div>
      </div>

      {/* Right Section (Signup Form) */}
      <div className="flex-1 flex items-center justify-center">
        <div className="bg-white shadow-lg rounded-2xl w-full max-w-md p-8">
          <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
            Sign Up
          </h1>

          <form onSubmit={handleSignup} className="space-y-4 mb-6">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Continue
            </button>
          </form>

          <p className="text-center text-gray-600 text-sm mt-4">
            Already have an account?{" "}
            <span
              className="text-blue-600 font-medium cursor-pointer hover:underline"
              onClick={() => navigate("/login")}
            >
              Login here
            </span>
          </p>

          <div className="flex items-start gap-2 mt-6 text-gray-600 text-sm">
            <input type="checkbox" className="mt-1" required />
            <p>
              By continuing, I agree to the{" "}
              <span className="text-blue-600 cursor-pointer hover:underline">
                terms of use
              </span>{" "}
              &{" "}
              <span className="text-blue-600 cursor-pointer hover:underline">
                privacy policy
              </span>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginSignup;
