import React, { useState } from "react";

export default function Contact() {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "df3a2143-85ea-49d0-91bb-25982eccc5d9");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
      <div className="w-full max-w-md bg-gray-800 p-8 rounded-2xl shadow-lg">
        <h1 className="text-2xl font-bold mb-6 text-center text-red-500">
          Contact Me
        </h1>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm mb-1">
              Your Name
            </label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="Enter your name"
              required
              className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 focus:border-red-500 outline-none"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm mb-1">
              Your Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="Enter your email"
              required
              className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 focus:border-red-500 outline-none"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm mb-1">
              Your Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Enter your message"
              required
              className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 focus:border-red-500 outline-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-500 transition py-3 rounded-lg font-semibold"
          >
            Submit
          </button>
        </form>

        {result && (
          <p className="text-center mt-4 text-sm text-gray-300">{result}</p>
        )}
      </div>
    </div>
  );
}
