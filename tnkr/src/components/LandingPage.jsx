import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import {
  Box,
  Hexagon,
  Smartphone,
  FileText,
  Users,
  Trophy,
  Brain,
  Wallet,
  Award,
} from "lucide-react";

const LandingPage = () => {
  const navigate = useNavigate();
  const { wallet } = useApp();

  const categories = [
    {
      title: "Blockchain Basics",
      description: "Learn foundational blockchain concepts",
      icon: Box,
      gradient: "from-green-400 to-emerald-500",
      questions: 40,
    },
    {
      title: "Ethereum",
      description: "Smart contracts, EVM, and DeFi",
      icon: Hexagon,
      gradient: "from-yellow-400 to-orange-500",
      questions: 30,
    },
    {
      title: "Celo Ecosystem",
      description: "Mobile-first blockchain features",
      icon: Smartphone,
      gradient: "from-purple-400 to-pink-500",
      questions: 30,
    },
  ];

  const stats = [
    { label: "Total Quizzes", value: "10K+", icon: FileText },
    { label: "Active Users", value: "2.5K", icon: Users },
    { label: "Total Rewards", value: "50K cUSD", icon: Trophy },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-bg opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
          <div className="text-center animate-slide-in">
            <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-6">
              <span className="gradient-text">Learn. Quiz. Earn.</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Master blockchain technology through engaging quizzes and earn
              rewards on the Celo network
            </p>
            {wallet ? (
              <button
                onClick={() => navigate("/categories")}
                className="px-8 py-4 rounded-xl font-semibold text-lg text-white transition-all hover:scale-105 hover:shadow-xl"
                style={{
                  background:
                    "linear-gradient(135deg, #35D07F 0%, #9B51E0 100%)",
                }}
              >
                Start Learning
              </button>
            ) : (
              <div className="inline-block px-6 py-3 rounded-xl bg-yellow-50 border border-yellow-200">
                <p className="text-sm text-yellow-800 font-medium">
                  Connect your MiniPay wallet to get started
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                  <p className="text-3xl font-semibold gradient-text">
                    {stat.value}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-lg card-gradient flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-semibold tracking-tight mb-3">
            Quiz Categories
          </h2>
          <p className="text-gray-600">Choose your learning path</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-2xl transition-all hover:-translate-y-1 cursor-pointer"
            >
              <div
                className={`w-16 h-16 rounded-xl bg-gradient-to-br ${category.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
              >
                <category.icon
                  className="w-8 h-8 text-white"
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="text-xl font-semibold mb-3 tracking-tight">
                {category.title}
              </h3>
              <p className="text-gray-600 mb-4 text-sm">
                {category.description}
              </p>
              <div className="flex items-center text-sm text-gray-500">
                <FileText className="w-4 h-4 mr-2" />
                <span>{category.questions} questions</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-semibold tracking-tight mb-3">
            How It Works
          </h2>
          <p className="text-gray-600">Get started in three simple steps</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              step: "1",
              title: "Connect Wallet",
              description: "Link your MiniPay wallet to get started",
              icon: Wallet,
            },
            {
              step: "2",
              title: "Take Quizzes",
              description: "Answer questions and learn blockchain",
              icon: Brain,
            },
            {
              step: "3",
              title: "Earn Rewards",
              description: "Get cUSD rewards and climb leaderboard",
              icon: Award,
            },
          ].map((item, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-purple-500 text-white text-2xl font-bold mb-6">
                {item.step}
              </div>
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
