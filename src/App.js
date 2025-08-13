import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [history, setHistory] = useState([0]);

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  const increment = () => {
    const newCount = count + step;
    setCount(newCount);
    setHistory([...history, newCount]);
  };

  const decrement = () => {
    const newCount = count - step;
    setCount(newCount);
    setHistory([...history, newCount]);
  };

  const reset = () => {
    setCount(0);
    setStep(1);
    setHistory([0]);
  };

  const undo = () => {
    if (history.length > 1) {
      const newHistory = history.slice(0, -1);
      setHistory(newHistory);
      setCount(newHistory[newHistory.length - 1]);
    }
  };

  return (
    <div className="App">
      <div className="advanced-counter">
        <h1>🔢 Advanced Counter</h1>
        
        <div className="counter-display">
          <h2 className={count > 0 ? 'positive' : count < 0 ? 'negative' : 'zero'}>
            {count}
          </h2>
        </div>

        <div className="step-control">
          <label>Step Size: </label>
          <input 
            type="number" 
            value={step} 
            onChange={(e) => setStep(Number(e.target.value))}
            min="1"
          />
        </div>

        <div className="main-buttons">
          <button onClick={increment} className="btn-primary">
            +{step}
          </button>
          <button onClick={decrement} className="btn-primary">
            -{step}
          </button>
        </div>

        <div className="action-buttons">
          <button onClick={reset} className="btn-secondary">
            🔄 Reset All
          </button>
          <button onClick={undo} className="btn-secondary" disabled={history.length <= 1}>
            ↶ Undo
          </button>
        </div>

        <div className="history">
          <p>History: {history.join(' → ')}</p>
        </div>
      </div>
    </div>
  );
}

export default App;
