import React from 'react';

function QuestionCard(props) {
  var questionText = props.questionText;
  var options = props.options;
  var onAnswer = props.onAnswer;

  return (
    <div className="question-card">
      <h2 className="question-text">{questionText}</h2>
      <div className="options-container">
        <button
          className="option-btn"
          onClick={() => onAnswer(0)}
        >
          {options[0]}
        </button>
        <button
          className="option-btn"
          onClick={() => onAnswer(1)}
        >
          {options[1]}
        </button>
        <button
          className="option-btn"
          onClick={() => onAnswer(2)}
        >
          {options[2]}
        </button>
      </div>
    </div>
  );
}

export default QuestionCard;
