'use client';

import Navbar from '@/components/Navbar';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <>
      <Navbar />
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-gray-900 text-white px-6">
        <div className="bg-gray-800 p-8 rounded-xl shadow-lg w-full max-w-md">
          <h1 className="text-2xl font-bold mb-6 text-center text-cyan-400">Log In</h1>

          <form className="flex flex-col gap-4">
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
              Sign In
            </button>
          </form>

          <p className="mt-4 text-sm text-center text-gray-400">
            Don’t have an account?{' '}
            <Link href="/signup" className="text-cyan-400 hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
