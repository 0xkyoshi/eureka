import { useApp } from '../context/AppContext';
import { FileText, TrendingUp, BarChart3, Trophy, CheckCircle, Award as AwardIcon, Star } from 'lucide-react';

const ProgressTracking = () => {
  const { userStats } = useApp();

  const achievements = [
    { name: "First Quiz", description: "Complete your first quiz", earned: userStats.totalQuizzes >= 1, icon: CheckCircle },
    { name: "Quiz Master", description: "Complete 5 quizzes", earned: userStats.totalQuizzes >= 5, icon: AwardIcon },
    { name: "Perfect Score", description: "Get 100% on any quiz", earned: userStats.bestScore >= 20, icon: Star },
    { name: "Top Scorer", description: "Reach top 10 on leaderboard", earned: false, icon: Trophy }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-4 gradient-text">Your Progress</h1>
          <p className="text-lg text-gray-600">Track your learning journey</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-600">Total Quizzes</p>
              <FileText className="w-5 h-5 text-green-500" />
            </div>
            <p className="text-3xl font-bold gradient-text">{userStats.totalQuizzes}</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-600">Total Score</p>
              <TrendingUp className="w-5 h-5 text-yellow-500" />
            </div>
            <p className="text-3xl font-bold gradient-text">{userStats.totalScore}</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-600">Average Score</p>
              <BarChart3 className="w-5 h-5 text-purple-500" />
            </div>
            <p className="text-3xl font-bold gradient-text">{userStats.averageScore}</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-600">Best Score</p>
              <Trophy className="w-5 h-5 text-pink-500" />
            </div>
            <p className="text-3xl font-bold gradient-text">{userStats.bestScore}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 border border-gray-200 mb-8">
          <h2 className="text-2xl font-semibold mb-6 tracking-tight">Achievements</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievements.map((achievement, index) => (
              <div 
                key={index}
                className={`p-4 rounded-xl border-2 transition-all ${
                  achievement.earned 
                    ? 'border-green-300 bg-green-50' 
                    : 'border-gray-200 bg-gray-50 opacity-60'
                }`}
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    achievement.earned ? 'bg-green-500' : 'bg-gray-300'
                  }`}>
                    <achievement.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{achievement.name}</h3>
                    <p className="text-sm text-gray-600">{achievement.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressTracking;