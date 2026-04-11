import { Link } from 'react-router-dom';

const inputClasses = 'mt-2 w-full rounded-xl px-4 py-3 text-sm outline-none transition placeholder:text-zinc-600';
const inputStyle = { backgroundColor: '#161b22', border: '1px solid #30363d', color: '#e6edf3' };

const SignUpPage = () => {
  return (
    <>
      <p className="text-[11px] font-semibold uppercase tracking-[0.28em]" style={{ color: '#58a6ff' }}>
        Get Started Free
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: '#e6edf3' }}>
        Create an Account
      </h1>
      <p className="mt-3 text-sm leading-6" style={{ color: '#8b949e' }}>
        Already have an account?{' '}
        <Link to="/auth/signin" style={{ color: '#58a6ff' }} className="font-semibold">
          Log in here
        </Link>
      </p>

      <form className="mt-8 space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="first-name" className="text-sm font-medium" style={{ color: '#c9d1d9' }}>
              First Name
            </label>
            <input
              id="first-name"
              type="text"
              placeholder="First name"
              autoComplete="given-name"
              className={inputClasses}
              style={inputStyle}
            />
          </div>
          <div>
            <label htmlFor="last-name" className="text-sm font-medium" style={{ color: '#c9d1d9' }}>
              Last Name
            </label>
            <input
              id="last-name"
              type="text"
              placeholder="Last name"
              autoComplete="family-name"
              className={inputClasses}
              style={inputStyle}
            />
          </div>
        </div>

        <div>
          <label htmlFor="signup-email" className="text-sm font-medium" style={{ color: '#c9d1d9' }}>
            Email Address
          </label>
          <input
            id="signup-email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            className={inputClasses}
            style={inputStyle}
          />
        </div>

        <div>
          <label htmlFor="signup-password" className="text-sm font-medium" style={{ color: '#c9d1d9' }}>
            Password
          </label>
          <input
            id="signup-password"
            type="password"
            placeholder="••••••••"
            autoComplete="new-password"
            className={inputClasses}
            style={inputStyle}
          />
          <p className="mt-2 text-xs" style={{ color: '#8b949e' }}>
            Use at least 8 characters with letters, numbers, and symbols.
          </p>
        </div>

        <div className="flex items-start gap-2">
          <input type="checkbox" id="terms" className="mt-1 h-4 w-4 rounded" style={{ accentColor: '#58a6ff' }} />
          <label htmlFor="terms" className="text-sm leading-6" style={{ color: '#8b949e' }}>
            I agree to the{' '}
            <span style={{ color: '#58a6ff' }} className="cursor-pointer font-medium">Terms of Service</span>
            {' '}and{' '}
            <span style={{ color: '#58a6ff' }} className="cursor-pointer font-medium">Privacy Policy</span>
          </label>
        </div>

        <button
          type="submit"
          className="w-full rounded-xl py-3 text-sm font-semibold transition-all"
          style={{ backgroundColor: '#58a6ff', color: '#0d1117' }}
        >
          Create Account →
        </button>

        <div className="flex items-center gap-4">
          <div className="flex-1 h-px" style={{ backgroundColor: '#30363d' }} />
          <span className="text-xs" style={{ color: '#484f58' }}>or sign up with</span>
          <div className="flex-1 h-px" style={{ backgroundColor: '#30363d' }} />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            className="w-full rounded-xl py-3 text-[11px] font-semibold uppercase tracking-[0.15em] transition flex items-center justify-center gap-2"
            style={{ backgroundColor: '#161b22', color: '#e6edf3', border: '1px solid #30363d' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Google
          </button>
          <button
            type="button"
            className="w-full rounded-xl py-3 text-[11px] font-semibold uppercase tracking-[0.15em] transition flex items-center justify-center gap-2"
            style={{ backgroundColor: '#161b22', color: '#e6edf3', border: '1px solid #30363d' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#e6edf3">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
            </svg>
            Apple
          </button>
        </div>
      </form>
    </>
  );
};

export default SignUpPage;