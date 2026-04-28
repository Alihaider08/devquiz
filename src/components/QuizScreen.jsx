import { useState, useEffect, useCallback } from 'react';
import { questions, categories } from '../data/questions';
import Timer from './Timer';

const TIMER_SECONDS = 15;
const LETTERS = ['A', 'B', 'C', 'D'];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildQuestionList(categoryId) {
  if (categoryId === 'all') {
    return shuffle(Object.values(questions).flat());
  }
  return shuffle(questions[categoryId] || []);
}

export default function QuizScreen({ categoryId, onFinish }) {
  const [questionList] = useState(() => buildQuestionList(categoryId));
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null); // index of chosen option
  const [results, setResults] = useState([]); // {correct: bool, skipped: bool}
  const [streak, setStreak] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [timerKey, setTimerKey] = useState(0);
  const [streakAnimating, setStreakAnimating] = useState(false);

  const currentQ = questionList[index];
  const progress = ((index) / questionList.length) * 100;
  const cat = categories.find(c => c.id === categoryId) || categories[2];
  const isAnswered = selected !== null;

  const handleTimeout = useCallback(() => {
    if (isAnswered) return;
    // Timeout = skip
    setSelected(-1); // -1 = timed out
    setShowExplanation(true);
    setResults(prev => [...prev, { correct: false, skipped: true }]);
    setStreak(0);
  }, [isAnswered]);

  const handleAnswer = (optionIndex) => {
    if (isAnswered) return;
    const correct = optionIndex === currentQ.correct;
    setSelected(optionIndex);
    setShowExplanation(true);
    setResults(prev => [...prev, { correct, skipped: false }]);
    if (correct) {
      setStreak(s => s + 1);
      setStreakAnimating(true);
      setTimeout(() => setStreakAnimating(false), 400);
    } else {
      setStreak(0);
    }
  };

  const handleNext = () => {
    if (index + 1 >= questionList.length) {
      // Done
      const score = results.filter(r => r.correct).length + (selected === currentQ.correct ? 1 : 0);
      onFinish({
        score: results.filter(r => r.correct).length,
        total: questionList.length,
        results,
        categoryId,
      });
    } else {
      setIndex(i => i + 1);
      setSelected(null);
      setShowExplanation(false);
      setTimerKey(k => k + 1);
    }
  };

  const getOptionClass = (i) => {
    if (!isAnswered) return '';
    if (i === currentQ.correct) return 'correct';
    if (i === selected && selected !== currentQ.correct) return 'wrong';
    return '';
  };

  const getOptionStyle = (i) => {
    if (!isAnswered) return {};
    if (i === currentQ.correct) return { opacity: 1 };
    if (i !== selected) return { opacity: 0.35 };
    return { opacity: 1 };
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e) => {
      if (['1','2','3','4'].includes(e.key) && !isAnswered) {
        handleAnswer(parseInt(e.key) - 1);
      }
      if (e.key === 'Enter' && isAnswered) {
        handleNext();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isAnswered, index]);

  const catLabel = categoryId === 'all' ? 'All Topics' : cat.label;

  return (
    <div className="min-h-screen grid-bg flex items-center justify-center p-6 relative">
      {/* Ambient */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #63ffb4, transparent)' }}
      />

      <div className="relative z-10 w-full max-w-2xl">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs px-3 py-1.5 rounded-full" style={{
              background: 'rgba(99,255,180,0.08)',
              color: '#63ffb4',
              border: '1px solid rgba(99,255,180,0.2)',
            }}>
              {catLabel}
            </span>
            <span className="font-mono text-xs" style={{ color: '#6b6b80' }}>
              {index + 1} / {questionList.length}
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* Streak */}
            <div
              className={`flex items-center gap-1.5 font-mono text-sm ${streakAnimating ? 'pop' : ''}`}
              style={{ color: streak > 0 ? '#f97316' : '#6b6b80' }}
            >
              🔥 <span className="font-semibold">{streak}</span>
            </div>

            {/* Score */}
            <div className="font-mono text-sm" style={{ color: '#6b6b80' }}>
              ✓ <span style={{ color: '#63ffb4' }}>{results.filter(r => r.correct).length}</span>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mb-6 h-1 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
          <div className="h-full progress-fill rounded-full" style={{ width: `${progress}%` }} />
        </div>

        {/* Question card */}
        <div
          key={currentQ.id}
          className="card-enter rounded-3xl p-8 mb-4"
          style={{
            background: 'rgba(17,17,24,0.95)',
            border: '1px solid rgba(255,255,255,0.07)',
            backdropFilter: 'blur(20px)',
          }}
        >
          {/* Timer + question */}
          <div className="flex items-start gap-5 mb-8">
            <div className="flex-shrink-0">
              <Timer
                key={timerKey}
                duration={TIMER_SECONDS}
                onTimeout={handleTimeout}
              />
            </div>
            <h2
              className="font-display font-semibold leading-snug flex-1 pt-1"
              style={{ fontSize: 'clamp(16px, 3vw, 20px)', color: '#e8e8f0' }}
            >
              {currentQ.question}
            </h2>
          </div>

          {/* Options */}
          <div className="grid gap-3">
            {currentQ.options.map((option, i) => (
              <button
                key={i}
                className={`option-btn ${getOptionClass(i)}`}
                style={getOptionStyle(i)}
                onClick={() => handleAnswer(i)}
                disabled={isAnswered}
              >
                <span
                  className="font-mono text-xs w-7 h-7 flex-shrink-0 rounded-lg flex items-center justify-center font-semibold"
                  style={{
                    background: getOptionClass(i) === 'correct'
                      ? 'rgba(99,255,180,0.2)'
                      : getOptionClass(i) === 'wrong'
                        ? 'rgba(255,99,99,0.2)'
                        : 'rgba(255,255,255,0.06)',
                    color: getOptionClass(i) === 'correct'
                      ? '#63ffb4'
                      : getOptionClass(i) === 'wrong'
                        ? '#ff6363'
                        : '#6b6b80',
                  }}
                >
                  {LETTERS[i]}
                </span>
                <span style={{ flex: 1, color: '#d8d8e8', fontFamily: 'DM Sans, sans-serif' }}>
                  {option}
                </span>
                {isAnswered && i === currentQ.correct && (
                  <span style={{ color: '#63ffb4', marginLeft: 'auto' }}>✓</span>
                )}
                {isAnswered && i === selected && selected !== currentQ.correct && (
                  <span style={{ color: '#ff6363', marginLeft: 'auto' }}>✗</span>
                )}
              </button>
            ))}
          </div>

          {/* Keyboard hint */}
          {!isAnswered && (
            <p className="mt-4 text-center font-mono text-xs" style={{ color: '#3a3a4a' }}>
              Press 1–4 to answer · Enter to continue
            </p>
          )}

          {/* Explanation */}
          {showExplanation && (
            <div
              className="mt-5 p-4 rounded-xl fade-in"
              style={{
                background: selected === -1
                  ? 'rgba(255,99,99,0.06)'
                  : selected === currentQ.correct
                    ? 'rgba(99,255,180,0.06)'
                    : 'rgba(255,99,99,0.06)',
                border: `1px solid ${selected === currentQ.correct ? 'rgba(99,255,180,0.2)' : 'rgba(255,99,99,0.2)'}`,
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm">
                  {selected === -1 ? '⏱️' : selected === currentQ.correct ? '💡' : '💡'}
                </span>
                <span
                  className="font-display font-semibold text-sm"
                  style={{ color: selected === currentQ.correct ? '#63ffb4' : '#ff6363' }}
                >
                  {selected === -1 ? 'Time\'s up!' : selected === currentQ.correct ? 'Correct!' : 'Not quite'}
                </span>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: '#a0a0b4' }}>
                {currentQ.explanation}
              </p>
            </div>
          )}
        </div>

        {/* Next button */}
        {isAnswered && (
          <button
            onClick={handleNext}
            className="w-full py-4 rounded-2xl font-display font-bold text-base transition-all duration-300 fade-in"
            style={{
              background: index + 1 >= questionList.length ? '#63ffb4' : 'rgba(99,255,180,0.12)',
              color: index + 1 >= questionList.length ? '#0a0a0f' : '#63ffb4',
              border: '1px solid rgba(99,255,180,0.3)',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = '#63ffb4';
              e.currentTarget.style.color = '#0a0a0f';
            }}
            onMouseLeave={e => {
              if (index + 1 < questionList.length) {
                e.currentTarget.style.background = 'rgba(99,255,180,0.12)';
                e.currentTarget.style.color = '#63ffb4';
              }
            }}
          >
            {index + 1 >= questionList.length ? '🏁 See Results' : 'Next Question →'}
          </button>
        )}
      </div>
    </div>
  );
}
