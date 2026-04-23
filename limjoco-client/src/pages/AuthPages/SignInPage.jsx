import { Link, useNavigate } from 'react-router-dom';

const inputClasses = 'mt-2 w-full rounded-xl px-4 py-3 text-sm outline-none transition placeholder:text-zinc-600';
const inputStyle = { backgroundColor: '#161b22', border: '1px solid #30363d', color: '#e6edf3' };

const SignInPage = () => {
  const navigate = useNavigate(); // 

  const handleLogin = (e) => {
    e.preventDefault(); // 

    navigate('/dashboard'); // 
  };

  return (
    <>
      <p className="text-[11px] font-semibold uppercase tracking-[0.28em]" style={{ color: '#58a6ff' }}>
        Welcome!
      </p>

      <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: '#e6edf3' }}>
        Log In to Your Account
      </h1>

      <p className="mt-3 text-sm leading-6" style={{ color: '#8b949e' }}>
        New here?{' '}
        <Link to="/auth/signup" style={{ color: '#58a6ff' }} className="font-semibold">
          Create a free account
        </Link>
      </p>

      {/* ✅ ADD onSubmit */}
      <form onSubmit={handleLogin} className="mt-8 space-y-5">
        
        <div>
          <label className="text-sm font-medium" style={{ color: '#c9d1d9' }}>
            Email Address
          </label>
          <input
            type="email"
            placeholder="you@example.com"
            className={inputClasses}
            style={inputStyle}
          />
        </div>

        <div>
          <label className="text-sm font-medium" style={{ color: '#c9d1d9' }}>
            Password
          </label>
          <input
            type="password"
            placeholder="••••••••"
            className={inputClasses}
            style={inputStyle}
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-xl py-3 text-sm font-semibold"
          style={{ backgroundColor: '#58a6ff', color: '#0d1117' }}
        >
          Log In →
        </button>
      </form>
    </>
  );
};

export default SignInPage;