import { useState } from "react";
import { useApp } from "../context/AppContext";
import { Check, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Quiz = () => {
  const navigate = useNavigate();
  const { quizData, setQuizData, updateUserStats, userStats } = useApp();
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);

  if (!quizData) {
    navigate("/categories");
    return null;
  }

  const currentQ = quizData.questions[quizData.currentQuestion];
  const progress = (quizData.currentQuestion / quizData.questions.length) * 100;

  const handleAnswerSelect = (index) => {
    if (!isAnswered) {
      setSelectedAnswer(index);
      setIsAnswered(true);
    }
  };

  const handleNext = () => {
    const isCorrect = selectedAnswer === currentQ.correctAnswer;
    const newAnswers = [
      ...quizData.answers,
      {
        questionId: currentQ.id,
        selectedAnswer,
        isCorrect,
        points: isCorrect ? currentQ.points : 0,
      },
    ];

    const newScore = quizData.score + (isCorrect ? currentQ.points : 0);

    if (quizData.currentQuestion < quizData.questions.length - 1) {
      setQuizData({
        ...quizData,
        currentQuestion: quizData.currentQuestion + 1,
        answers: newAnswers,
        score: newScore,
      });
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setQuizData({
        ...quizData,
        answers: newAnswers,
        score: newScore,
        completed: true,
      });
      updateUserStats(newScore);
      navigate("/results");
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "easy":
        return "text-green-600 bg-green-50";
      case "medium":
        return "text-yellow-600 bg-yellow-50";
      case "hard":
        return "text-red-600 bg-red-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-600">
              Question {quizData.currentQuestion + 1} of{" "}
              {quizData.questions.length}
            </span>
            <span className="text-sm font-medium text-gray-600">
              Score: {quizData.score}
            </span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full gradient-bg transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 mb-6 animate-slide-in">
          <div className="flex items-center justify-between mb-6">
            <span
              className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(
                currentQ.difficulty
              )}`}
            >
              {currentQ.difficulty.toUpperCase()} • {currentQ.points}{" "}
              {currentQ.points === 1 ? "point" : "points"}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-50 text-purple-600">
              {currentQ.category}
            </span>
          </div>

          <h2 className="text-2xl font-semibold mb-8 tracking-tight leading-tight">
            {currentQ.question}
          </h2>

          <div className="space-y-3">
            {currentQ.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                disabled={isAnswered}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                  selectedAnswer === index
                    ? "border-purple-500 bg-purple-50"
                    : "border-gray-200 hover:border-gray-300 bg-white"
                } ${isAnswered ? "cursor-not-allowed" : ""}`}
              >
                <div className="flex items-center">
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mr-4 ${
                      selectedAnswer === index
                        ? "border-purple-500 bg-purple-500"
                        : "border-gray-300"
                    }`}
                  >
                    {selectedAnswer === index && (
                      <div className="w-2 h-2 rounded-full bg-white"></div>
                    )}
                  </div>
                  <span className="font-medium text-gray-900">{option}</span>
                </div>
              </button>
            ))}
          </div>

          <button
            onClick={handleNext}
            disabled={selectedAnswer === null}
            className={`w-full mt-8 py-4 rounded-xl font-semibold text-white transition-all ${
              selectedAnswer !== null
                ? "bg-gradient-to-r from-green-500 to-purple-500 hover:shadow-lg hover:scale-[1.02]"
                : "bg-gray-300 cursor-not-allowed"
            }`}
          >
            {quizData.currentQuestion < quizData.questions.length - 1
              ? "Next Question"
              : "Finish Quiz"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Quiz;