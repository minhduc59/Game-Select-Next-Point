import React, { useState, useEffect } from 'react';

function App() {
  const [points, setPoints] = useState(0);
  const [time, setTime] = useState(0);
  const [circles, setCircles] = useState([]);
  const [gameStarted, setGameStarted] = useState(false);
  const [target, setTarget] = useState(1);
  const [message, setMessage] = useState("LET'S PLAY!");
  const [messageClass, setMessageClass] = useState('default');
  const [autoPlay, setAutoPlay] = useState(false);

  useEffect(() => {
    let timer;
    if (gameStarted) {
      timer = setInterval(() => {
        setTime(prev => prev + 0.1);
      }, 100);
    }
    return () => clearInterval(timer);
  }, [gameStarted]);

  // Auto play effect
  useEffect(() => {
    let autoTimer;
    if (autoPlay && gameStarted && circles.length > 0) {
      autoTimer = setTimeout(() => {
        handleCircleClick(target);
      }, 1500); // Tự động click sau 1.5 giây
    }
    return () => clearTimeout(autoTimer);
  }, [autoPlay, gameStarted, target, circles]);

  const startGame = () => {
    if (isNaN(points) || points <= 0) {
      setMessage("LET'S PLAY!");
      setMessageClass('default');
      return;
    }
    const numCircles = points;
    const newCircles = [];
    for (let i = 1; i <= numCircles; i++) {
      newCircles.push({ id: i, x: Math.random() * 350, y: Math.random() * 350 });
    }
    setCircles(newCircles);
    setGameStarted(true);
    setTime(0);
    setTarget(1);
    setMessage("GAME STARTED!");
    setMessageClass('playing');
  };

  const handleCircleClick = (id) => {
    if (id === target) {
      const updatedCircles = circles.map(circle =>
        circle.id === id ? { ...circle, fadeOut: true } : circle
      );
      setCircles(updatedCircles);
      setTimeout(() => {
        const newCircles = updatedCircles.filter(circle => circle.id !== id);
        setCircles(newCircles);
        setTarget(target + 1);
        if (newCircles.length === 0) {
          setGameStarted(false);
          setMessage('ALL CLEARED!');
          setMessageClass('won');
          setAutoPlay(false); 
        }
      }, 300);
    } else {
      setGameStarted(false);
      setMessage('GAME OVER!');
      setMessageClass('lost');
      setAutoPlay(false); 
    }
  };

  const toggleAutoPlay = () => {
    setAutoPlay(!autoPlay);
  };

  return (
    <div 
      style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        width: '100vw',
        margin: 0,
        padding: 0,
        fontFamily: 'Arial, sans-serif',
        backgroundColor: '#f5f5f5'
      }}
    >    
      <div style={{ 
        textAlign: 'center',
        padding: '20px',
        backgroundColor: 'white',
        borderRadius: '10px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
      }}>
        <h1 style={{ 
          color: messageClass === 'default' ? '#333' : 
                 messageClass === 'playing' ? '#007bff' :
                 messageClass === 'won' ? '#28a745' : '#dc3545',
          textAlign: 'center',
          margin: '0 0 20px 0',
          fontSize: '24px',
          minHeight: '30px',
          width: '400px'
        }}>{message}</h1>
        
        <div style={{ marginBottom: '10px' }}>
          <label>
            Points :
            <input
              type="number"
              value={points}
              onChange={(e) => setPoints(parseInt(e.target.value))}
              style={{ 
                marginLeft: '5px', 
                padding: '8px',
                borderRadius: '4px',
                border: '1px solid #ccc'
              }}
            />
          </label>
        </div>
        
        <div style={{ marginBottom: '10px', fontSize: '18px', fontWeight: 'bold' }}>
          Time: {time.toFixed(1)}s
        </div>
        
        <div style={{ marginBottom: '20px' }}>
          <button 
            onClick={startGame}
            style={{ 
              padding: '12px 24px', 
              marginRight: '10px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: 'bold'
            }}
          >
            {gameStarted ? 'Restart' : 'Start'}
          </button>
          
          {gameStarted && (
            <button 
              onClick={toggleAutoPlay}
              style={{ 
                padding: '12px 24px',
                backgroundColor: autoPlay ? '#dc3545' : '#28a745',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: 'bold'
              }}
            >
              Auto Play {autoPlay ? 'Off' : 'On'}
            </button>
          )}
        </div>
        
        <div style={{ 
          position: 'relative', 
          width: '400px', 
          height: '400px', 
          border: '3px solid #ddd',
          backgroundColor: '#f9f9f9',
          borderRadius: '10px',
          margin: '0 auto'
        }}>
          {circles.map(circle => (
            <div
              key={circle.id}
              style={{
                position: 'absolute',
                left: circle.x,
                top: circle.y,
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: '#4ecdc4',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: 'bold',
                color: 'white',
                transition: 'opacity 0.3s ease',
                opacity: circle.fadeOut ? 0 : 1,
                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)'
              }}
              onClick={() => !autoPlay && handleCircleClick(circle.id)}
            >
              {circle.id}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
