import { createContext, useContext, useState } from 'react';
import { questionsDatabase } from '../data/questions';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [wallet, setWallet] = useState(null);
  const [quizData, setQuizData] = useState(null);
  const [userStats, setUserStats] = useState({
    totalQuizzes: 0,
    totalScore: 0,
    averageScore: 0,
    bestScore: 0
  });
  const [leaderboard, setLeaderboard] = useState([]);

  const startQuiz = (category) => {
    let questions = [];
    if (category === 'all') {
      questions = [...questionsDatabase].sort(() => 0.5 - Math.random()).slice(0, 10);
    } else {
      questions = questionsDatabase.filter(q => q.category === category).slice(0, 10);
      if (questions.length < 10) {
        const additional = questionsDatabase.filter(q => q.category !== category).slice(0, 10 - questions.length);
        questions = [...questions, ...additional];
      }
    }
    setQuizData({
      questions,
      currentQuestion: 0,
      answers: [],
      score: 0
    });
  };

  const updateUserStats = (newScore) => {
    setUserStats(prev => ({
      totalQuizzes: prev.totalQuizzes + 1,
      totalScore: prev.totalScore + newScore,
      averageScore: Math.round((prev.totalScore + newScore) / (prev.totalQuizzes + 1)),
      bestScore: Math.max(prev.bestScore, newScore)
    }));
  };

  return (
    <AppContext.Provider value={{
      wallet, setWallet,
      quizData, setQuizData,
      userStats, setUserStats,
      leaderboard, setLeaderboard,
      startQuiz,
      updateUserStats
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);