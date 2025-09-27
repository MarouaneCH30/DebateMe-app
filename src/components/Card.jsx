'use client';
import { useRouter } from 'next/navigation';


export default function Card({ imageUrl, onClick }) {
  const router = useRouter();

  const handleStartDebating = () => {
    router.push('/login'); // 🚀 redirects to login
  };


  return (
    <div className="bg-gray-800 rounded-2xl overflow-hidden shadow-2xl w-[420px] text-white flex flex-col items-center transition hover:scale-105 duration-300 ease-in-out">

      <img
        src={imageUrl}
        alt="Debate Topic"
        className="w-full object-cover"
      />
      <div className="p-6 w-full flex justify-center items-center">
        <button
          onClick={handleStartDebating}
          className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg text-lg font-semibold transition w-full max-w-[80%] text-center"
        >
          Start Debating
        </button>
      </div>
    </div>
  );
}
