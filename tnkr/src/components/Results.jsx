import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Confetti from 'react-confetti';
import { Trophy, Check, X } from 'lucide-react';

const Results = () => {
  const navigate = useNavigate();
  const { quizData, setCurrentView } = useApp();

  if (!quizData || !quizData.completed) {
    navigate('/categories');
    return null;
  }

  const maxScore = quizData.questions.reduce((sum, q) => sum + q.points, 0);
  const percentage = Math.round((quizData.score / maxScore) * 100);
  const correctAnswers = quizData.answers.filter(a => a.isCorrect).length;

  const getPerformanceMessage = () => {
    if (percentage >= 90) return { message: "Outstanding!", color: "text-green-600" };
    if (percentage >= 70) return { message: "Great Job!", color: "text-blue-600" };
    if (percentage >= 50) return { message: "Good Effort!", color: "text-yellow-600" };
    return { message: "Keep Learning!", color: "text-gray-600" };
  };

  const performance = getPerformanceMessage();
  const [showConfetti, setShowConfetti] = useState(percentage >= 90);

  useEffect(() => {
    if (showConfetti) {
      const timer = setTimeout(() => setShowConfetti(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [showConfetti]);

  return (
    <div className="min-h-screen bg-gray-50 py-12 relative">
      {showConfetti && <Confetti />}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 mb-8 text-center animate-slide-in">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-green-400 to-purple-500 flex items-center justify-center">
            <Trophy className="w-12 h-12 text-white" />
          </div>
          <h1 className={`text-3xl font-bold mb-2 ${performance.color}`}>{performance.message}</h1>
          <p className="text-5xl font-bold gradient-text mb-4">{quizData.score} / {maxScore}</p>
          <p className="text-xl text-gray-600">
            {correctAnswers} out of {quizData.questions.length} correct ({percentage}%)
          </p>

          <div className="grid grid-cols-3 gap-4 mt-8">
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-sm text-gray-600 mb-1">Total Score</p>
              <p className="text-2xl font-semibold gradient-text">{quizData.score}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-sm text-gray-600 mb-1">Accuracy</p>
              <p className="text-2xl font-semibold gradient-text">{percentage}%</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-sm text-gray-600 mb-1">Correct</p>
              <p className="text-2xl font-semibold gradient-text">{correctAnswers}/{quizData.questions.length}</p>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-6 tracking-tight">Review Your Answers</h2>
          <div className="space-y-4">
            {quizData.questions.map((question, index) => {
              const answer = quizData.answers[index];
              return (
                <div key={question.id} className="bg-white rounded-xl p-6 border border-gray-200">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-lg font-semibold flex-1">{question.question}</h3>
                    {answer.isCorrect ? (
                      <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium flex items-center">
                        <Check className="w-4 h-4 mr-1" />
                        Correct
                      </div>
                    ) : (
                      <div className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium flex items-center">
                        <X className="w-4 h-4 mr-1" />
                        Incorrect
                      </div>
                    )}
                  </div>

                  <div className="space-y-2 mb-4">
                    {!answer.isCorrect && (
                      <>
                        <div className="flex items-center text-sm">
                          <span className="text-red-600 font-medium mr-2">Your answer:</span>
                          <span className="text-gray-700">{question.options[answer.selectedAnswer]}</span>
                        </div>
                        <div className="flex items-center text-sm">
                          <span className="text-green-600 font-medium mr-2">Correct answer:</span>
                          <span className="text-gray-700">{question.options[question.correctAnswer]}</span>
                        </div>
                      </>
                    )}
                    {answer.isCorrect && (
                      <div className="flex items-center text-sm">
                        <span className="text-green-600 font-medium mr-2">Your answer:</span>
                        <span className="text-gray-700">{question.options[answer.selectedAnswer]}</span>
                      </div>
                    )}
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-sm text-gray-700">{question.explanation}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            onClick={() => navigate('/categories')}
            className="py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-green-500 to-purple-500 hover:shadow-lg transition-all"
          >
            Take Another Quiz
          </button>
          <button
            onClick={() => navigate('/leaderboard')}
            className="py-4 rounded-xl font-semibold text-gray-700 bg-white border-2 border-gray-200 hover:border-purple-300 transition-all"
          >
            View Leaderboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default Results;