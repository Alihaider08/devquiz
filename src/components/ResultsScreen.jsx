import { categories } from '../data/questions';

function getRank(pct) {
  if (pct === 100) return { label: 'PERFECT', color: '#63ffb4', emoji: '🏆' };
  if (pct >= 80) return { label: 'EXPERT', color: '#63ffb4', emoji: '🚀' };
  if (pct >= 60) return { label: 'SOLID', color: '#63b4ff', emoji: '💪' };
  if (pct >= 40) return { label: 'LEARNING', color: '#eab308', emoji: '📚' };
  return { label: 'KEEP GOING', color: '#ff6363', emoji: '🔥' };
}

export default function ResultsScreen({ data, onHome, onRetry }) {
  const { score, total, results, categoryId } = data;
  const pct = Math.round((score / total) * 100);
  const rank = getRank(pct);
  const cat = categories.find(c => c.id === categoryId);
  const catLabel = categoryId === 'all' ? 'All Topics' : cat?.label;
  const skipped = results.filter(r => r.skipped).length;
  const wrong = results.filter(r => !r.correct && !r.skipped).length;

  // Circular arc for score
  const radius = 70;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (pct / 100) * circ;

  return (
    <div className="min-h-screen grid-bg flex items-center justify-center p-6 relative">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-64 opacity-10 blur-3xl pointer-events-none"
        style={{ background: `radial-gradient(circle, ${rank.color}, transparent)` }}
      />

      <div className="relative z-10 w-full max-w-lg card-enter">
        {/* Category badge */}
        <div className="flex justify-center mb-8">
          <span className="font-mono text-xs px-4 py-2 rounded-full border" style={{
            color: '#63ffb4',
            borderColor: 'rgba(99,255,180,0.3)',
            background: 'rgba(99,255,180,0.06)',
            letterSpacing: '0.12em',
          }}>
            {catLabel.toUpperCase()} · RESULTS
          </span>
        </div>

        {/* Score ring */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <svg width="180" height="180" viewBox="0 0 180 180">
              <circle cx="90" cy="90" r={radius}
                fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
              <circle cx="90" cy="90" r={radius}
                fill="none"
                stroke={rank.color}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circ}
                strokeDashoffset={offset}
                style={{ transform: 'rotate(-90deg)', transformOrigin: '90px 90px', transition: 'stroke-dashoffset 1s ease' }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-5xl">{rank.emoji}</span>
              <span className="font-display font-black text-3xl mt-1" style={{ color: rank.color }}>
                {pct}%
              </span>
            </div>
          </div>
        </div>

        {/* Rank */}
        <div className="text-center mb-8">
          <h2 className="font-display font-extrabold text-4xl mb-2" style={{ color: '#e8e8f0' }}>
            {rank.label}
          </h2>
          <p className="font-mono text-sm" style={{ color: '#6b6b80' }}>
            {score} correct out of {total} questions
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          {[
            { value: score, label: 'Correct', color: '#63ffb4' },
            { value: wrong, label: 'Wrong', color: '#ff6363' },
            { value: skipped, label: 'Skipped', color: '#6b6b80' },
          ].map(({ value, label, color }) => (
            <div
              key={label}
              className="rounded-2xl p-4 text-center"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <div className="font-display font-bold text-3xl" style={{ color }}>{value}</div>
              <div className="font-mono text-xs mt-1" style={{ color: '#6b6b80', letterSpacing: '0.08em' }}>
                {label.toUpperCase()}
              </div>
            </div>
          ))}
        </div>

        {/* Result strip */}
        <div
          className="rounded-2xl p-4 mb-8"
          style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}
        >
          <div className="flex gap-1.5 flex-wrap justify-center">
            {results.map((r, i) => (
              <div
                key={i}
                className="w-7 h-7 rounded-lg flex items-center justify-center font-mono text-xs font-semibold"
                title={r.skipped ? 'Skipped' : r.correct ? 'Correct' : 'Wrong'}
                style={{
                  background: r.skipped
                    ? 'rgba(107,107,128,0.2)'
                    : r.correct
                      ? 'rgba(99,255,180,0.15)'
                      : 'rgba(255,99,99,0.15)',
                  color: r.skipped ? '#6b6b80' : r.correct ? '#63ffb4' : '#ff6363',
                  border: `1px solid ${r.skipped ? 'rgba(107,107,128,0.2)' : r.correct ? 'rgba(99,255,180,0.3)' : 'rgba(255,99,99,0.3)'}`,
                }}
              >
                {r.skipped ? '–' : r.correct ? '✓' : '✗'}
              </div>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onRetry}
            className="flex-1 py-4 rounded-2xl font-display font-bold text-base transition-all duration-300"
            style={{
              background: '#63ffb4',
              color: '#0a0a0f',
              boxShadow: '0 0 30px rgba(99,255,180,0.25)',
            }}
            onMouseEnter={e => e.currentTarget.style.boxShadow = '0 0 50px rgba(99,255,180,0.45)'}
            onMouseLeave={e => e.currentTarget.style.boxShadow = '0 0 30px rgba(99,255,180,0.25)'}
          >
            Retry →
          </button>
          <button
            onClick={onHome}
            className="flex-1 py-4 rounded-2xl font-display font-bold text-base transition-all duration-300"
            style={{
              background: 'rgba(255,255,255,0.04)',
              color: '#e8e8f0',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.04)'}
          >
            Home
          </button>
        </div>

        <p className="text-center mt-6 font-mono text-xs" style={{ color: '#3a3a4a' }}>
          Built by Ali Haider · React + Tailwind CSS
        </p>
      </div>
    </div>
  );
}
