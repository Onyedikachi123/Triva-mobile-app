import { create } from "zustand";

export type Question = {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
};

type QuizState = {
  questions: Question[];
  currentQuestion: number;
  answers: Record<number, number | null>;
  score: number;
  setAnswer: (questionId: number, optionIndex: number) => void;
  nextQuestion: () => void;
  prevQuestion: () => void;
  calculateScore: () => void;
  resetQuiz: () => void;
};

export const useQuizStore = create<QuizState>((set, get) => ({
  questions: [
    {
      id: 1,
      question: "Which language is used to style web pages?",
      options: ["HTML", "Python", "CSS", "C++"],
      correctAnswer: 2,
    },
    {
      id: 2,
      question: "What does HTTP stand for?",
      options: [
        "HyperText Transfer Protocol",
        "HighText Transmission Program",
        "Hyperlink Transfer Program",
        "Hyper Transfer Text Protocol",
      ],
      correctAnswer: 0,
    },
    {
      id: 3,
      question: "What does HTML stand for?",
      options: [
        "Hyper Trainer Marking Language",
        "Hyper Text Markup Language",
        "Hyper Text Marketing Language",
        "Hyperlink and Text Markup Language",
      ],
      correctAnswer: 1,
    },
    {
      id: 4,
      question: "In React, what is the purpose of the 'useEffect' hook?",
      options: [
        "To handle routing between pages",
        "To perform side effects in functional components",
        "To fetch CSS files dynamically",
        "To declare component state",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "What does REST stand for in RESTful APIs?",
      options: [
        "Representational State Transfer",
        "Remote Server Transfer",
        "Random Execution Standard Type",
        "Resource Exchange Service Type",
      ],
      correctAnswer: 0,
    },
    {
      id: 6,
      question: "Which database is a NoSQL database?",
      options: ["PostgreSQL", "MySQL", "MongoDB", "SQLite"],
      correctAnswer: 2,
    },
    {
      id: 7,
      question: "In Git, which command is used to combine multiple commits into one?",
      options: ["git merge", "git squash", "git rebase -i", "git reset"],
      correctAnswer: 2,
    },
    {
      id: 8,
      question: "What is the time complexity of a binary search algorithm?",
      options: ["O(n)", "O(log n)", "O(n^2)", "O(1)"],
      correctAnswer: 1,
    },
    {
      id: 9,
      question: "Which of the following best describes an API rate limit?",
      options: [
        "A limit on how many users can access the app",
        "A restriction on how many requests can be made in a given time frame",
        "A method for caching responses",
        "A rule for encrypting API data",
      ],
      correctAnswer: 1,
    },
    {
      id: 10,
      question: "What is the purpose of 'async' and 'await' in JavaScript?",
      options: [
        "To handle asynchronous operations more cleanly using promises",
        "To speed up synchronous code execution",
        "To delay variable declarations",
        "To stop API requests from completing",
      ],
      correctAnswer: 0,
    },
  ],

  currentQuestion: 0,
  answers: {},
  score: 0,

  setAnswer: (id, optionIndex) =>
    set((state) => ({
      answers: { ...state.answers, [id]: optionIndex },
    })),

  nextQuestion: () =>
    set((state) => ({
      currentQuestion: Math.min(
        state.currentQuestion + 1,
        state.questions.length - 1
      ),
    })),

  prevQuestion: () =>
    set((state) => ({
      currentQuestion: Math.max(state.currentQuestion - 1, 0),
    })),

  calculateScore: () => {
    const { questions, answers } = get();
    const score = questions.reduce((acc, q) => {
      if (answers[q.id] === q.correctAnswer) return acc + 1;
      return acc;
    }, 0);
    set({ score });
  },

  resetQuiz: () =>
    set({
      currentQuestion: 0,
      answers: {},
      score: 0,
    }),
}));
