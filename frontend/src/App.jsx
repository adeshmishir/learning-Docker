import React, { useState } from 'react';
import './App.css';
import AuthForm from './components/AuthForm';

function App() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to Auth App</h1>
        <div className="toggle-buttons">
          <button onClick={() => setIsLogin(true)} className={isLogin ? 'active' : ''}>Login</button>
          <button onClick={() => setIsLogin(false)} className={!isLogin ? 'active' : ''}>Signup</button>
        </div>
        {isLogin ? <AuthForm type="login" /> : <AuthForm type="signup" />}
      </header>
    </div>
  );
}

export default App;
