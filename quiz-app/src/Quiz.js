import React, { useState } from 'react';
import QuestionCard from './QuestionCard';


const questions = [
  {
    questionText: "What does HTML stand for?",
    options: [
      "HyperText Markup Language",
      "HyperText Machine Language",
      "HighText Markup Language"
    ],
    correctIndex: 0
  },
  {
    questionText: "Which keyword is used to declare a variable in JavaScript?",
    options: [
      "let",
      "define",
      "var_declare"
    ],
    correctIndex: 0
  },
  {
    questionText: "Which hook is used to manage state in React?",
    options: [
      "useState",
      "useEffect",
      "useContext"
    ],
    correctIndex: 0
  },
  {
    questionText: "What does CSS stand for?",
    options: [
      "Cascading Style Sheets",
      "Creative Style System",
      "Cascading Script Sheets"
    ],
    correctIndex: 0
  },
  {
    questionText: "Which company developed ReactJS?",
    options: [
      "Facebook",
      "Google",
      "Microsoft"
    ],
    correctIndex: 0
  }
];


function Quiz() {


  const [currentIndex, setCurrentIndex] = useState(0);

  const [userScore, setUserScore] = useState(0);

  function onAnswer(selectedIndex) {

    var correctAnswer = questions[currentIndex].correctIndex;

    if (selectedIndex === correctAnswer) {
      setUserScore(userScore + 1);
    }

    setCurrentIndex(currentIndex + 1);
  }

  if (currentIndex >= questions.length) {

    var percentage = (userScore / questions.length) * 100;
    var feedbackClass = "";
    var feedbackMessage = "";

    if (percentage >= 60) {
      feedbackClass = "feedback-good";
      feedbackMessage = "Good Job!";
    } else {
      feedbackClass = "feedback-bad";
      feedbackMessage = "Needs Improvement. Keep Practicing!";
    }

    return (
      <div className="quiz-card">
        <h2 className="result-heading">Quiz Completed!</h2>
        <p className="result-score">
          Your Score: {userScore} / {questions.length}
        </p>
        <p className={feedbackClass}>{feedbackMessage}</p>
        <button
          className="restart-btn"
          onClick={() => {
            setCurrentIndex(0);
            setUserScore(0);
          }}
        >
          Restart Quiz
        </button>
      </div>
    );
  }

  var currentQuestion = questions[currentIndex];

  return (
    <div className="quiz-card">
      <p className="progress-text">
        Question {currentIndex + 1} of {questions.length}
      </p>

      <QuestionCard
        questionText={currentQuestion.questionText}
        options={currentQuestion.options}
        onAnswer={onAnswer}
      />
    </div>
  );
}

export default Quiz;
