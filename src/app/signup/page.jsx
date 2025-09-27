'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Link from 'next/link';

export default function SignUpPage() {
  const [imagePreview, setImagePreview] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-gray-900 text-white px-6">
        <div className="bg-gray-800 p-8 rounded-xl shadow-lg w-full max-w-md">
          <h1 className="text-2xl font-bold mb-6 text-center text-cyan-400">Sign Up</h1>

          <form className="flex flex-col gap-4">
            {/* Avatar Upload */}
            <div className="flex flex-col items-center gap-2">
              <label className="relative cursor-pointer group">
                <img
                  src={imagePreview || '/images/default-avatar.png'}
                  alt="Profile preview"
                  className="w-24 h-24 rounded-full object-cover border-2 border-cyan-500 shadow-md"
                />
                <div className="absolute bottom-0 right-0 bg-cyan-500 p-1 rounded-full group-hover:scale-105 transition">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="white"
                    className="w-5 h-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
                    />
                  </svg>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            </div>

            <input
              type="text"
              placeholder="Username"
              className="bg-gray-700 text-white p-3 rounded-md outline-none"
            />
            <input
              type="email"
              placeholder="Email"
              className="bg-gray-700 text-white p-3 rounded-md outline-none"
            />
            <input
              type="password"
              placeholder="Password"
              className="bg-gray-700 text-white p-3 rounded-md outline-none"
            />
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 transition p-3 rounded-md font-semibold"
            >
              Create Account
            </button>
          </form>

          <p className="mt-4 text-sm text-center text-gray-400">
            Already have an account?{' '}
            <Link href="/login" className="text-cyan-400 hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
