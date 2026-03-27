import React, { useState, useEffect } from "react";
import "./App.css";

const questionsData = [
  {
    id: 1,
    question: "What is React?",
    options: ["Library", "Framework", "Language", "Database"],
    answer: "Library",
  },
  {
    id: 2,
    question: "Which hook is used for state?",
    options: ["useRef", "useEffect", "useState", "useMemo"],
    answer: "useState",
  },
  {
    id: 3,
    question: "JSX stands for?",
    options: [
      "Java Syntax Extension",
      "JavaScript XML",
      "JSON XML",
      "Java Extension",
    ],
    answer: "JavaScript XML",
  },
  {
    id: 4,
    question: "Which company developed React?",
    options: ["Google", "Facebook", "Microsoft", "Amazon"],
    answer: "Facebook",
  },
  {
    id: 5,
    question: "What is Node.js?",
    options: [
      "Frontend framework",
      "Backend runtime",
      "Database",
      "CSS library",
    ],
    answer: "Backend runtime",
  },
  {
    id: 6,
    question: "Which database is used in MERN stack?",
    options: ["MySQL", "MongoDB", "Oracle", "PostgreSQL"],
    answer: "MongoDB",
  },
  {
    id: 7,
    question: "What does API stand for?",
    options: [
      "Application Programming Interface",
      "Advanced Program Internet",
      "Application Process Integration",
      "None",
    ],
    answer: "Application Programming Interface",
  },
  {
    id: 8,
    question: "Which method is used to fetch data?",
    options: ["getData()", "fetch()", "retrieve()", "axiosData()"],
    answer: "fetch()",
  },
  {
    id: 9,
    question: "Which hook is used for side effects?",
    options: ["useState", "useEffect", "useRef", "useMemo"],
    answer: "useEffect",
  },
  {
    id: 10,
    question: "What is JSX?",
    options: [
      "HTML in JavaScript",
      "Database",
      "CSS file",
      "Server",
    ],
    answer: "HTML in JavaScript",
  },
  {
    id: 11,
    question: "Which symbol is used for components?",
    options: ["#", "@", "< >", "$"],
    answer: "< >",
  },
  {
    id: 12,
    question: "Which command starts React app?",
    options: ["npm build", "npm start", "npm run", "node app"],
    answer: "npm start",
  },
  {
    id: 13,
    question: "Which is used for routing?",
    options: ["react-router-dom", "react-path", "react-link", "router"],
    answer: "react-router-dom",
  },
  {
    id: 14,
    question: "What is useRef used for?",
    options: ["State", "DOM reference", "Routing", "Styling"],
    answer: "DOM reference",
  },
  {
    id: 15,
    question: "Which language is React based on?",
    options: ["Python", "Java", "JavaScript", "C++"],
    answer: "JavaScript",
  },
];

export default function App() {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Load saved data
  useEffect(() => {
    const savedAnswers = JSON.parse(localStorage.getItem("answers")) || {};
    const isSubmitted = JSON.parse(localStorage.getItem("submitted")) || false;

    setAnswers(savedAnswers);
    setSubmitted(isSubmitted);
  }, []);

  // Save answers
  useEffect(() => {
    localStorage.setItem("answers", JSON.stringify(answers));
  }, [answers]);

  useEffect(() => {
    localStorage.setItem("submitted", JSON.stringify(submitted));
  }, [submitted]);

  const handleOptionClick = (option) => {
    setAnswers({
      ...answers,
      [currentQ]: option,
    });
  };

  const nextQuestion = () => {
    if (currentQ < questionsData.length - 1) {
      setCurrentQ(currentQ + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQ > 0) {
      setCurrentQ(currentQ - 1);
    }
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const calculateScore = () => {
    let score = 0;
    questionsData.forEach((q, index) => {
      if (answers[index] === q.answer) {
        score++;
      }
    });
    return score;
  };

  const resetExam = () => {
    localStorage.clear();
    setAnswers({});
    setSubmitted(false);
    setCurrentQ(0);
  };

  if (submitted) {
    return (
      <div className="exam-container result">
        <h1>Exam Submitted 🎉</h1>
        <h2>
          Score: {calculateScore()} / {questionsData.length}
        </h2>
        <button className="btn restart-btn" onClick={resetExam}>
          Restart Exam
        </button>
      </div>
    );
  }

  const question = questionsData[currentQ];

  return (
    <div className="exam-container">
      <h2>
        Question {currentQ + 1} / {questionsData.length}
      </h2>

      <h3 className="question">{question.question}</h3>

      {question.options.map((option, i) => (
        <button
          key={i}
          onClick={() => handleOptionClick(option)}
          className={`option ${
            answers[currentQ] === option ? "selected" : ""
          }`}
        >
          {option}
        </button>
      ))}

      <div>
        <button
          className="btn btn-prev"
          onClick={prevQuestion}
          disabled={currentQ === 0}
        >
          Previous
        </button>

        <button
          className="btn btn-next"
          onClick={nextQuestion}
          disabled={currentQ === questionsData.length - 1}
        >
          Next
        </button>
      </div>

      <button className="btn btn-submit" onClick={handleSubmit}>
        Submit Exam
      </button>
    </div>
  );
}