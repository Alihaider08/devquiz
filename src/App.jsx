import { useState } from 'react';
import HomeScreen from './components/HomeScreen';
import QuizScreen from './components/QuizScreen';
import ResultsScreen from './components/ResultsScreen';

export default function App() {
  const [screen, setScreen] = useState('home'); // 'home' | 'quiz' | 'results'
  const [category, setCategory] = useState(null);
  const [results, setResults] = useState(null);

  const handleStart = (categoryId) => {
    setCategory(categoryId);
    setScreen('quiz');
  };

  const handleFinish = (data) => {
    setResults(data);
    setScreen('results');
  };

  const handleHome = () => {
    setScreen('home');
    setCategory(null);
    setResults(null);
  };

  const handleRetry = () => {
    setScreen('quiz');
  };

  if (screen === 'quiz') {
    return <QuizScreen categoryId={category} onFinish={handleFinish} key={`${category}-${Date.now()}`} />;
  }

  if (screen === 'results') {
    return <ResultsScreen data={results} onHome={handleHome} onRetry={handleRetry} />;
  }

  return <HomeScreen onStart={handleStart} />;
}
