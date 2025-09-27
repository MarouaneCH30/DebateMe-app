'use client';

import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import Card from "@/components/Card";

export default function Home() {
  return (
    <div className="fixed top-0 left-0 w-full h-full bg-gray-900 text-white flex flex-col">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 flex items-center justify-center overflow-hidden">
          <Card
            imageUrl="/images/Card.png"
            onClick={() => alert("Redirecting...")}
          />
        </main>
      </div>
    </div>
  );
}
