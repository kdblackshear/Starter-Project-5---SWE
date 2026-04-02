import React, { useState } from 'react';
import TextField from "@mui/material/TextField";
import './GuessInput.css';

function GuessInput({allSolutions, foundSolutions, correctAnswerCallback}) {

  const [labelText, setLabelText] = useState("Make your first guess!");
  const [input, setInput] = useState("");

  function evaluateInput() {
    // Convert the user's input to lowercase and trim any accidental spaces
    const currentGuess = input.toLowerCase().trim();

    // Convert all solution arrays to lowercase for a fair comparison
    const lowerCaseSolutions = allSolutions.map(word => word.toLowerCase());
    const lowerCaseFound = foundSolutions.map(word => word.toLowerCase());

    if (lowerCaseFound.includes(currentGuess)) {
      setLabelText(input + " has already been found!");
    } else if (lowerCaseSolutions.includes(currentGuess)) {
      correctAnswerCallback(input); // Pass the original or the guess
      setLabelText(input + " is correct!");
    } else {
      setLabelText(input + " is incorrect!");
    }
  }

  function keyPress(e) {
    if (e.key === 'Enter') {
      e.target.value = "";
      evaluateInput()
    }
  }

  return (
    <div className="Guess-input">
      <div>
        {labelText}
      </div>
      <TextField onKeyPress={(e) => keyPress(e)} onChange={(event) => setInput(event.target.value)} />
    </div>
  );
}

export default GuessInput;