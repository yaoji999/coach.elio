import React from 'react';

const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white text-green-600 p-6">
      <div className="text-center space-y-6">
        <h1 className="text-4xl font-bold">ELIO</h1>
        <p className="text-lg font-semibold">Every Day Counts</p>
        <div className="space-y-4">
          <button className="px-6 py-2 bg-green-600 text-white rounded-md">Free Plan</button>
          <button className="px-6 py-2 bg-green-800 text-white rounded-md">Premium Plan</button>
        </div>
        <form className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-2 border border-green-600 rounded-md"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-2 border border-green-600 rounded-md"
          />
          <button type="submit" className="w-full px-4 py-2 bg-green-600 text-white rounded-md">
            Sign Up
          </button>
        </form>
        <a href="#" className="text-green-800 underline">Login</a>
        <div className="flex justify-center space-x-4 mt-4">
          <a href="#" className="text-green-600">Instagram</a>
          <a href="#" className="text-green-600">TikTok</a>
          <a href="#" className="text-green-600">Twitter</a>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;