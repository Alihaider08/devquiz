import { categories } from '../data/questions';

export default function HomeScreen({ onStart }) {
  return (
    <div className="min-h-screen grid-bg flex items-center justify-center p-6 relative">
      {/* Ambient blobs */}
      <div
        className="absolute top-20 left-20 w-72 h-72 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #63ffb4, transparent)' }}
      />
      <div
        className="absolute bottom-20 right-20 w-64 h-64 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #63b4ff, transparent)' }}
      />

      <div className="relative z-10 w-full max-w-xl card-enter">
        {/* Badge */}
        <div className="flex justify-center mb-8">
          <span
            className="font-mono text-xs px-4 py-2 rounded-full border"
            style={{
              color: '#63ffb4',
              borderColor: 'rgba(99,255,180,0.3)',
              background: 'rgba(99,255,180,0.06)',
              letterSpacing: '0.15em',
            }}
          >
            DEVELOPER QUIZ
          </span>
        </div>

        {/* Title */}
        <div className="text-center mb-4">
          <h1
            className="font-display font-extrabold leading-none mb-3"
            style={{ fontSize: 'clamp(52px, 10vw, 72px)', color: '#e8e8f0' }}
          >
            Dev
            <span style={{ color: '#63ffb4' }}>Quiz</span>
          </h1>
          <p style={{ color: '#6b6b80', fontSize: '15px' }}>
            Test your front-end knowledge. Pick a topic, beat the timer.
          </p>
        </div>

        {/* Stats row */}
        <div
          className="flex justify-center gap-8 my-8 py-5 rounded-2xl"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          {[
            { value: '4', label: 'Categories' },
            { value: '32', label: 'Questions' },
            { value: '15s', label: 'Per question' },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="font-display font-bold text-2xl" style={{ color: '#63ffb4' }}>{value}</div>
              <div className="font-mono text-xs mt-1" style={{ color: '#6b6b80', letterSpacing: '0.08em' }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Categories */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onStart(cat.id)}
              className="option-btn group"
              style={{ justifyContent: 'flex-start' }}
            >
              <span className="text-2xl">{cat.icon}</span>
              <div>
                <div className="font-display font-semibold text-base" style={{ color: '#e8e8f0' }}>
                  {cat.label}
                </div>
                <div className="font-mono text-xs mt-0.5" style={{ color: '#6b6b80' }}>
                  8 questions
                </div>
              </div>
              <div
                className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ color: '#63ffb4' }}
              >
                →
              </div>
            </button>
          ))}
        </div>

        {/* Start All */}
        <button
          onClick={() => onStart('all')}
          className="w-full py-4 rounded-2xl font-display font-bold text-lg transition-all duration-300 relative overflow-hidden"
          style={{
            background: '#63ffb4',
            color: '#0a0a0f',
            boxShadow: '0 0 30px rgba(99,255,180,0.3)',
          }}
          onMouseEnter={e => e.currentTarget.style.boxShadow = '0 0 50px rgba(99,255,180,0.5)'}
          onMouseLeave={e => e.currentTarget.style.boxShadow = '0 0 30px rgba(99,255,180,0.3)'}
        >
          Play All 32 Questions →
        </button>

        {/* Footer */}
        <p className="text-center mt-6 font-mono text-xs" style={{ color: '#3a3a4a' }}>
          Built with React + Tailwind · Ali Haider
        </p>
      </div>
    </div>
  );
}
