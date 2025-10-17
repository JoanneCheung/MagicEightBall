import React, { useState } from 'react';
import './App.css';

const defaultAnswers = [
  { msg: "It is certain.", color: "green" },
  { msg: "It is decidedly so.", color: "green" },
  { msg: "Without a doubt.", color: "green" },
  { msg: "Yes - definitely.", color: "green" },
  { msg: "You may rely on it.", color: "green" },
  { msg: "As I see it, yes.", color: "green" },
  { msg: "Most likely.", color: "green" },
  { msg: "Outlook good.", color: "green" },
  { msg: "Yes.", color: "green" },
  { msg: "Signs point to yes.", color: "goldenrod" },
  { msg: "Reply hazy, try again.", color: "goldenrod" },
  { msg: "Ask again later.", color: "goldenrod" },
  { msg: "Better not tell you now.", color: "goldenrod" },
  { msg: "Cannot predict now.", color: "goldenrod" },
  { msg: "Concentrate and ask again.", color: "goldenrod" },
  { msg: "Don't count on it.", color: "red" },
  { msg: "My reply is no.", color: "red" },
  { msg: "My sources say no.", color: "red" },
  { msg: "Outlook not so good.", color: "red" },
  { msg: "Very doubtful.", color: "red" },
];

function EightBall({ answers = defaultAnswers }) {
  const [currentMsg, setCurrentMsg] = useState("Think of a Question");
  const [currentColor, setCurrentColor] = useState("black");
  const [colorCounts, setColorCounts] = useState({ green: 0, goldenrod: 0, red: 0 });

  const handleClick = () => {
    const randomIndex = Math.floor(Math.random() * answers.length);
    const randomAnswer = answers[randomIndex];
    
    setCurrentMsg(randomAnswer.msg);
    setCurrentColor(randomAnswer.color);
    
    setColorCounts(prevCounts => ({
      ...prevCounts,
      [randomAnswer.color]: prevCounts[randomAnswer.color] + 1
    }));
  };

  const handleReset = () => {
    setCurrentMsg("Think of a Question");
    setCurrentColor("black");
    setColorCounts({ green: 0, goldenrod: 0, red: 0 });
  };

  return (
    <div className="eight-ball-container">
      <div
        onClick={handleClick}
        className="eight-ball"
        style={{ backgroundColor: currentColor }}
      >
        <div className="eight-ball-window">
          <p className="eight-ball-text">{currentMsg}</p>
        </div>
      </div>
      
      <button onClick={handleReset} className="reset-button">
        Reset
      </button>
      
      <div className="color-counts">
        <div className="count green-count">Green: {colorCounts.green}</div>
        <div className="count goldenrod-count">Goldenrod: {colorCounts.goldenrod}</div>
        <div className="count red-count">Red: {colorCounts.red}</div>
      </div>
    </div>
  );
}

function ColorBox({ color, isChanged }) {
  return (
    <div className="color-box" style={{ backgroundColor: color }}>
      {isChanged && <span className="changed-text">changed!</span>}
    </div>
  );
}

function ColorBoxes({ numBoxes = 16, possibleColors = ['red', 'orange', 'yellow', 'green', 'blue', 'indigo', 'violet', 'pink', 'brown', 'gray'] }) {
  const getRandomColor = () => possibleColors[Math.floor(Math.random() * possibleColors.length)];
  
  const [boxes, setBoxes] = useState(() => 
    Array.from({ length: numBoxes }, () => getRandomColor())
  );
  const [changedIndex, setChangedIndex] = useState(null);

  const handleChange = () => {
    const randomIndex = Math.floor(Math.random() * boxes.length);
    const newColor = getRandomColor();
    
    setBoxes(prevBoxes => {
      const newBoxes = [...prevBoxes];
      newBoxes[randomIndex] = newColor;
      return newBoxes;
    });
    
    setChangedIndex(randomIndex);
  };

  return (
    <div className="color-boxes-container">
      <div className="color-boxes-grid">
        {boxes.map((color, idx) => (
          <ColorBox 
            key={idx} 
            color={color} 
            isChanged={idx === changedIndex}
          />
        ))}
      </div>
      
      <button onClick={handleChange} className="change-button">
        Change
      </button>
    </div>
  );
}

export default function App() {
  return (
    <div className="app">
      <div className="content-wrapper">
        <h1 className="main-title">Magic Eight Ball</h1>
        
        <div className="section">
          <EightBall />
        </div>
        
        <h2 className="section-title">Color Boxes</h2>
        
        <div className="section">
          <ColorBoxes />
        </div>
      </div>
    </div>
  );
}
