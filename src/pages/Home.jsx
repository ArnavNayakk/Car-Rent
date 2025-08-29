import React from 'react';
import Sidebar from '../components/Sidebar';

function Home() {
  return (
    <div className="flex w-300 min-h-screen">
      

      <div className="flex-1 flex flex-col items-center justify-center p-8">
        <h1 className="text-7xl sm:text-6xl font-extrabold text-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent drop-shadow-lg animate-textGlow">
          Welcome to Car Rent
        </h1>
        <p className="mt-6 text-xl sm:text-lg text-gray-700 text-center max-w-2xl">
          Manage your cars, drivers, and bookings effortlessly. Get real-time insights and take your car rental business to the next level.
        </p>
      </div>

      <style>
        {`
          @keyframes textGlow {
            0%, 100% { text-shadow: 0 0 10px rgba(255,255,255,0.2), 0 0 20px rgba(255,255,255,0.1); }
            50% { text-shadow: 0 0 20px rgba(255,255,255,0.3), 0 0 30px rgba(255,255,255,0.2); }
          }
          .animate-textGlow {
            animation: textGlow 3s ease-in-out infinite;
          }
        `}
      </style>
    </div>
  );
}

export default Home;
