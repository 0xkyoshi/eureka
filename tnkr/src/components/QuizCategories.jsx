import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import {
  Box,
  Hexagon,
  Smartphone,
  Shuffle,
  FileText,
  ArrowRight,
  Info,
} from "lucide-react";

const QuizCategories = () => {
  const navigate = useNavigate();

  const handleStartQuiz = (category) => {
    startQuiz(category);
    navigate("/quiz");
  };
  const { startQuiz } = useApp();

  const categories = [
    {
      id: "blockchain",
      name: "Blockchain Basics",
      description: "Foundational concepts, blocks, nodes, and consensus",
      color: "from-green-400 to-emerald-600",
      icon: Box,
      count: "40 questions",
    },
    {
      id: "ethereum",
      name: "Ethereum",
      description: "Smart contracts, EVM, gas fees, and DeFi basics",
      color: "from-yellow-400 to-orange-600",
      icon: Hexagon,
      count: "30 questions",
    },
    {
      id: "celo",
      name: "Celo Ecosystem",
      description: "Mobile-first features, stability, and MiniPay",
      color: "from-purple-400 to-pink-600",
      icon: Smartphone,
      count: "30 questions",
    },
    {
      id: "all",
      name: "Mixed Challenge",
      description: "Random questions from all categories",
      color: "from-blue-400 to-indigo-600",
      icon: Shuffle,
      count: "10 questions",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-4 gradient-text">
            Choose Your Quiz
          </h1>
          <p className="text-lg text-gray-600">
            Select a category or take the mixed challenge
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((category, index) => (
            <div
              key={category.id}
              className="bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-2xl transition-all hover:-translate-y-1 cursor-pointer group"
              onClick={() => handleStartQuiz(category.id)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start justify-between mb-6">
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform`}
                >
                  <category.icon
                    className="w-7 h-7 text-white"
                    strokeWidth={1.5}
                  />
                </div>
                <div className="text-sm text-gray-500 bg-gray-50 px-3 py-1 rounded-full">
                  {category.count}
                </div>
              </div>
              <h3 className="text-2xl font-semibold mb-3 tracking-tight">
                {category.name}
              </h3>
              <p className="text-gray-600 mb-6">{category.description}</p>
              <div className="flex items-center text-sm font-medium gradient-text">
                <span>Start Quiz</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-br from-green-50 to-purple-50 rounded-2xl p-8 border border-green-200">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 rounded-lg bg-yellow-400 flex items-center justify-center flex-shrink-0">
              <Info className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">How Scoring Works</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Easy questions: 1 point</li>
                <li>• Medium questions: 2 points</li>
                <li>• Hard questions: 3 points</li>
                <li>• 10 questions per quiz session</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizCategories;
