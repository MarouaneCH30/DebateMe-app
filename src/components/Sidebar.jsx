'use client';

import { FaFire, FaUser, FaTrophy, FaSignInAlt } from 'react-icons/fa';

export default function Sidebar() {
  return (
    <aside className="bg-gray-900 text-white w-64 h-screen p-6 shadow-xl flex flex-col border-r border-cyan-500/20">
      
      {/* Top Section: Trending */}
      <div className="flex-1 overflow-y-auto pr-2">
        <h2 className="text-xl font-bold text-cyan-400 mb-4 flex items-center gap-2">
          <FaFire className="text-orange-400" />
          Trending Debates
        </h2>

        <ul className="flex flex-col gap-3 text-sm font-medium">
          {[
            'Should AI be regulated?',
            'Is capitalism still effective?',
            'Does social media cause harm?',
            'Are exams outdated?',
            'Is space exploration worth it?',
            'Should gene editing be legal?',
            'Is school necessary in 2025?',
            'Should influencers be taxed?',
            'Is cancel culture justice or mob rule?',
            'Should cities ban cars?',
          ].map((topic, idx) => (
            <li key={idx}>
              <a
                href="#"
                className="block bg-gray-800 hover:bg-cyan-700 transition px-4 py-2 rounded-md"
              >
                🗣️ {topic}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom Section */}
      <div className="pt-6 h-2/5 border-t border-gray-700 mt-4">
        <p className="text-gray-400 text-xs mb-3">
          Log in to view your debate history and personal stats.
        </p>

        <a
          href="#"
          className="flex items-center gap-3 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md text-sm font-semibold transition mb-4"
        >
          <FaSignInAlt />
          Log In
        </a>

        <div className="flex flex-col gap-2">
          <a
            href="#"
            className="flex items-center gap-2 px-3 py-2 hover:bg-gray-800 rounded transition text-sm"
          >
            <FaTrophy className="text-yellow-400" />
            Leaderboard
          </a>
          <a
            href="#"
            className="flex items-center gap-2 px-3 py-2 hover:bg-gray-800 rounded transition text-sm"
          >
            <FaUser />
            Profile
          </a>
        </div>
      </div>
    </aside>
  );
}
