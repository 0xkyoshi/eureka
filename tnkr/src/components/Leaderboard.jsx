import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Award } from 'lucide-react';

const Leaderboard = () => {
  const { wallet } = useApp();
  const [activeTab, setActiveTab] = useState('allTime');

  const mockLeaderboard = [
    { rank: 1, address: "0x1a2b3c4d5e6f", score: 285, quizzes: 15, badges: 5 },
    { rank: 2, address: "0x2b3c4d5e6f7g", score: 267, quizzes: 14, badges: 4 },
    { rank: 3, address: "0x3c4d5e6f7g8h", score: 251, quizzes: 13, badges: 4 },
    { rank: 4, address: "0x4d5e6f7g8h9i", score: 239, quizzes: 12, badges: 3 },
    { rank: 5, address: "0x5e6f7g8h9i0j", score: 228, quizzes: 12, badges: 3 },
    { rank: 6, address: "0x6f7g8h9i0j1k", score: 215, quizzes: 11, badges: 3 },
    { rank: 7, address: "0x7g8h9i0j1k2l", score: 203, quizzes: 11, badges: 2 },
    { rank: 8, address: "0x8h9i0j1k2l3m", score: 198, quizzes: 10, badges: 2 },
    { rank: 9, address: "0x9i0j1k2l3m4n", score: 187, quizzes: 10, badges: 2 },
    { rank: 10, address: "0x0j1k2l3m4n5o", score: 176, quizzes: 9, badges: 2 }
  ];

  const truncateAddress = (address) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const getRankColor = (rank) => {
    if (rank === 1) return 'from-yellow-400 to-yellow-600';
    if (rank === 2) return 'from-gray-300 to-gray-500';
    if (rank === 3) return 'from-orange-400 to-orange-600';
    return 'from-gray-200 to-gray-400';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-4 gradient-text">Leaderboard</h1>
          <p className="text-lg text-gray-600">Top performers in the Celo Quiz Challenge</p>
        </div>

        <div className="bg-white rounded-xl p-2 mb-8 inline-flex border border-gray-200">
          <button
            onClick={() => setActiveTab('allTime')}
            className={`px-6 py-2 rounded-lg font-medium text-sm transition-all ${
              activeTab === 'allTime'
                ? 'bg-gradient-to-r from-green-500 to-purple-500 text-white'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            All-Time Top 50
          </button>
          <button
            onClick={() => setActiveTab('weekly')}
            className={`px-6 py-2 rounded-lg font-medium text-sm transition-all ${
              activeTab === 'weekly'
                ? 'bg-gradient-to-r from-green-500 to-purple-500 text-white'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Weekly Top 20
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {mockLeaderboard.slice(0, 3).map((entry) => (
            <div key={entry.rank} className={`bg-white rounded-2xl p-6 border-2 ${entry.rank === 1 ? 'border-yellow-400' : 'border-gray-200'} text-center`}>
              <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br ${getRankColor(entry.rank)} flex items-center justify-center`}>
                <span className="text-2xl font-bold text-white">#{entry.rank}</span>
              </div>
              <p className="font-mono text-sm text-gray-600 mb-2">{truncateAddress(entry.address)}</p>
              <p className="text-3xl font-bold gradient-text mb-2">{entry.score}</p>
              <div className="flex items-center justify-center space-x-4 text-sm text-gray-600">
                <span>{entry.quizzes} quizzes</span>
                <span>•</span>
                <span>{entry.badges} badges</span>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Rank</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Address</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Score</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Quizzes</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Badges</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {mockLeaderboard.map((entry) => (
                  <tr key={entry.rank} className={`hover:bg-gray-50 transition-colors ${wallet === entry.address ? 'bg-purple-50' : ''}`}>
                    <td className="px-6 py-4">
                      <span className="font-semibold text-gray-900">#{entry.rank}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-mono text-sm text-gray-700">{truncateAddress(entry.address)}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-semibold gradient-text">{entry.score}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-gray-700">{entry.quizzes}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-1">
                        {[...Array(entry.badges)].map((_, i) => (
                          <Award key={i} className="w-4 h-4 text-yellow-500" />
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;