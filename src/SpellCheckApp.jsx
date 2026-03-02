import React, { useState } from 'react';

const SpellCheckApp = () => {
  const [text, setText] = useState("");
  const [suggestion, setSuggestion] = useState("");

  const customDictionary = {
    teh: "the",
    wrok: "work",
    fot: "for",
    exampl: "example"
  };

  const handleTextChange = (e) => {
    const inputText = e.target.value;
    setText(inputText);

    // Split text into words to check individually
    const words = inputText.split(" ");
    let foundSuggestion = "";

    // Iterate to find the first misspelled word
    for (const word of words) {
      const lowerCaseWord = word.toLowerCase();
      if (customDictionary[lowerCaseWord]) {
        foundSuggestion = `Did you mean: ${customDictionary[lowerCaseWord]}?`;
        break; // Stop at the first detected misspelling
      }
    }

    setSuggestion(foundSuggestion);
  };

  return (
    <div>
      <h1>Spell Check and Auto-Correction</h1>
      <textarea
        value={text}
        onChange={handleTextChange}
        placeholder="Enter text..."
        rows={5}
        cols={40}
      />
      {suggestion && <p>{suggestion}</p>}
    </div>
  );
};

export default SpellCheckApp;