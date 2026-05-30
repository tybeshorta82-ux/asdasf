import React from 'react';
import './App.css';
import IntroText from './components/IntroText';
import SignUpForm from './components/SignUpForm';

function App() {
  return (
    <main className="main-container">
      <IntroText />
      <SignUpForm />
    </main>
  );
}

export default App;