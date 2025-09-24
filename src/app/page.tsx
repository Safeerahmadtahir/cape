"use client";
import React from "react";

const Home: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-center p-6">
      <h1 className="text-5xl font-extrabold text-gray-800 mb-6">Welcome to Our Website</h1>
      <p className="text-gray-600 mb-8 max-w-2xl"> Cape Town is a coastal city in South Africa, known for its stunning natural beauty and vibrant culture. Nestled between the iconic Table Mountain and the Atlantic Ocean, it offers breathtaking landscapes, beaches, and outdoor activities. Cape Town is famous for landmarks like Table Mountain, Robben Island, and the Cape of Good Hope. The city also boasts a rich history, diverse population, colorful neighborhoods, and a thriving arts and culinary scene, making it one of the most popular tourist destinations in Africa.
      </p>
      <img
        src="/c.jpg"
        alt="Hero Image"
        className="w-[650px] h-[400px] object-cover rounded-xl shadow-2xl"
      />
    </div>
  );
};

export default Home;
