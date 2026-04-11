import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
  return (
    <section style={{ backgroundColor: '#0d1117', minHeight: '100vh' }}>
      <div className="grid min-h-screen w-full lg:grid-cols-2">

        {/* Left Illustration Panel */}
        <div
          className="hidden lg:flex flex-col items-center justify-center p-16 relative overflow-hidden"
          style={{ backgroundColor: '#161b22', borderRight: '1px solid #30363d' }}
        >
          {/* Background circles */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute rounded-full"
              style={{ width: '500px', height: '500px', background: 'radial-gradient(circle, #1f6feb22 0%, transparent 70%)', top: '-100px', left: '-100px' }} />
            <div className="absolute rounded-full"
              style={{ width: '400px', height: '400px', background: 'radial-gradient(circle, #58a6ff11 0%, transparent 70%)', bottom: '-80px', right: '-80px' }} />
          </div>

          {/* Illustration */}
          <div className="relative z-10 flex flex-col items-center text-center">
            {/* Monitor SVG illustration */}
            <svg width="280" height="220" viewBox="0 0 280 220" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Monitor body */}
              <rect x="30" y="20" width="220" height="145" rx="12" fill="#21262d" stroke="#30363d" strokeWidth="2"/>
              {/* Screen */}
              <rect x="44" y="34" width="192" height="117" rx="6" fill="#0d1117"/>
              {/* Screen content - code lines */}
              <rect x="58" y="50" width="80" height="6" rx="3" fill="#58a6ff" opacity="0.8"/>
              <rect x="58" y="64" width="120" height="5" rx="2.5" fill="#30363d"/>
              <rect x="58" y="76" width="100" height="5" rx="2.5" fill="#30363d"/>
              <rect x="70" y="88" width="60" height="5" rx="2.5" fill="#3fb950" opacity="0.8"/>
              <rect x="70" y="100" width="90" height="5" rx="2.5" fill="#30363d"/>
              <rect x="58" y="112" width="70" height="5" rx="2.5" fill="#f78166" opacity="0.8"/>
              <rect x="58" y="124" width="110" height="5" rx="2.5" fill="#30363d"/>
              {/* Cursor blink */}
              <rect x="58" y="136" width="8" height="10" rx="1" fill="#58a6ff" opacity="0.9"/>
              {/* Stand */}
              <rect x="120" y="165" width="40" height="20" rx="4" fill="#21262d" stroke="#30363d" strokeWidth="2"/>
              <rect x="90" y="183" width="100" height="8" rx="4" fill="#21262d" stroke="#30363d" strokeWidth="2"/>

              {/* Floating elements */}
              {/* Lock icon */}
              <g transform="translate(200, 40)">
                <rect x="0" y="10" width="28" height="22" rx="4" fill="#58a6ff" opacity="0.2" stroke="#58a6ff" strokeWidth="1.5"/>
                <path d="M7 10V7a7 7 0 0 1 14 0v3" stroke="#58a6ff" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
                <circle cx="14" cy="21" r="3" fill="#58a6ff"/>
              </g>

              {/* Shield icon */}
              <g transform="translate(18, 100)">
                <path d="M14 2L4 6v6c0 5.5 4.2 10.7 10 12 5.8-1.3 10-6.5 10-12V6L14 2z" fill="#3fb950" opacity="0.15" stroke="#3fb950" strokeWidth="1.5"/>
                <path d="M9 12l3 3 6-6" stroke="#3fb950" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              </g>

              {/* Key icon top right */}
              <g transform="translate(210, 130)">
                <circle cx="10" cy="10" r="7" fill="none" stroke="#f78166" strokeWidth="1.5" opacity="0.8"/>
                <line x1="15" y1="15" x2="26" y2="26" stroke="#f78166" strokeWidth="1.5" strokeLinecap="round" opacity="0.8"/>
                <line x1="22" y1="22" x2="22" y2="26" stroke="#f78166" strokeWidth="1.5" strokeLinecap="round" opacity="0.8"/>
              </g>
            </svg>

            <h2 className="mt-8 text-2xl font-bold" style={{ color: '#e6edf3' }}>
              Secure Access
            </h2>
            <p className="mt-3 text-sm leading-7 max-w-xs" style={{ color: '#8b949e' }}>
              Your account is protected with industry-standard encryption. Sign in to continue building amazing things.
            </p>

            {/* Feature pills */}
            <div className="mt-8 flex flex-col gap-3 w-full max-w-xs">
              {[
                { icon: '🔒', text: 'End-to-end encrypted' },
                { icon: '⚡', text: 'Lightning fast access' },
                { icon: '🛡️', text: 'Two-factor authentication' },
              ].map((item) => (
                <div
                  key={item.text}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm"
                  style={{ backgroundColor: '#0d1117', border: '1px solid #30363d', color: '#c9d1d9' }}
                >
                  <span style={{ fontSize: '16px' }}>{item.icon}</span>
                  {item.text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right form panel */}
        <main
          className="flex items-center px-6 py-10 sm:px-10 lg:px-16"
          style={{ backgroundColor: '#0d1117' }}
        >
          <div className="mx-auto w-full max-w-md">
            <Outlet />
          </div>
        </main>
      </div>
    </section>
  );
};

export default AuthLayout;