import React from "react";
import {
  FaFacebook,
  FaInstagram,
  FaWhatsapp,
  FaLinkedin,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-10 mt-10">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h2 className="text-xl font-bold mb-4">Car Rental</h2>
          <p className="text-gray-400">Better drives, better lives</p>
          <ul className="mt-4 space-y-2 text-gray-400">
            <li>About Us</li>
            <li>Careers</li>
            <li>Blog</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-4">Explore</h2>
          <ul className="space-y-2 text-gray-400">
            <li>Rent a Car</li>

            <li>Check Vehicle Details</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-4">Help & Support</h2>
          <ul className="space-y-2 text-gray-400">
            <li>FAQs</li>
            <li>Contact Us</li>
            <li>RC Transfer Status</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-4">Follow Us</h2>
          <div className="flex space-x-4 text-gray-400">
            <a href="#">
              <FaFacebook size={24} />
            </a>
            <a href="#">
              <FaInstagram size={24} />
            </a>
            <a href="#">
              <FaWhatsapp size={24} />
            </a>
            <a href="#">
              <FaLinkedin size={24} />
            </a>
          </div>
          <p className="text-gray-400 mt-4">
            © 2025 Car Rental. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
