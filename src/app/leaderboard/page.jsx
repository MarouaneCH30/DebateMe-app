'use client';

import Navbar from "@/components/Navbar";
import Sidebar from '@/components/Sidebar';

 


export default function LeaderboardPage() {
  const users = [
    {
      name: 'Marwan',
      avatar: '/images/default-avatar.png',
      location: 'Morocco',
      rank: 'Gold',
      rating: 1420,
    },
    {
      name: 'Aya',
      avatar: '/images/default-avatar.png',
      location: 'Egypt',
      rank: 'Silver',
      rating: 1280,
    },
    {
      name: 'Adam',
      avatar: '/images/default-avatar.png',
      location: 'USA',
      rank: 'Bronze',
      rating: 1100,
    },
  ];

  const ranks = ['Iron', 'Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond'];

  return (
    <>
      <Navbar />
      <div className="flex min-h-[calc(100vh-80px)]">
        <Sidebar />

        <main className="flex-1 bg-gray-900 text-white p-6 overflow-x-auto">
          <h1 className="text-3xl font-bold text-cyan-400 text-center mb-6">
            Global Leaderboard
          </h1>

          {/* Rank Tiers */}
          <div className="flex justify-center gap-4 flex-wrap mb-8">
            {ranks.map((tier, index) => (
              <span
                key={index}
                className="bg-gray-800 px-4 py-2 rounded-full border border-cyan-500 text-sm font-semibold"
              >
                {tier}
              </span>
            ))}
          </div>

          {/* Leaderboard Table */}
          <div className="bg-gray-800 rounded-xl shadow-md overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-cyan-700 text-white uppercase text-xs">
                <tr>
                  <th className="p-4">Player</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Rank</th>
                  <th className="p-4">Rating</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, i) => (
                  <tr
                    key={i}
                    className="border-t border-gray-700 hover:bg-gray-700 transition"
                  >
                    <td className="flex items-center gap-3 p-4">
                      <img
                        src={user.avatar}
                        alt="avatar"
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <span className="font-medium">{user.name}</span>
                    </td>
                    <td className="p-4">{user.location}</td>
                    <td className="p-4">{user.rank}</td>
                    <td className="p-4 font-semibold text-cyan-300">
                      {user.rating}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </>
  );
}
