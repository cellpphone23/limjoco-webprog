import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div
      className="flex flex-col items-center justify-center text-center px-4"
      style={{ backgroundColor: '#0d1117', minHeight: '80vh' }}
    >
      {/* Glowing 404 */}
      <div className="relative mb-6">
        <p
          className="text-[160px] font-bold leading-none select-none"
          style={{ color: '#161b22', letterSpacing: '-0.05em' }}
        >
          404
        </p>
        <p
          className="absolute inset-0 flex items-center justify-center text-[160px] font-bold leading-none select-none"
          style={{ color: '#21262d', letterSpacing: '-0.05em', transform: 'translateY(4px)' }}
        >
          404
        </p>
        <p
          className="absolute inset-0 flex items-center justify-center text-[160px] font-bold leading-none"
          style={{ color: '#58a6ff', letterSpacing: '-0.05em', opacity: 0.15 }}
        >
          404
        </p>
      </div>

      {/* Icon */}
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
        style={{ backgroundColor: '#161b22', border: '1px solid #30363d' }}
      >
        <span style={{ fontSize: '28px' }}>🔍</span>
      </div>

      {/* Text */}
      <h1 className="text-3xl font-bold sm:text-4xl" style={{ color: '#e6edf3' }}>
        Page Not Found
      </h1>
      <p className="mt-3 text-base max-w-md leading-7" style={{ color: '#8b949e' }}>
        The page you're looking for doesn't exist or has been moved.
        Check the URL or head back to safety.
      </p>

      {/* Buttons */}
      <div className="mt-8 flex flex-wrap gap-3 justify-center">
        <Link
          to="/"
          className="px-5 py-2 rounded-full text-sm font-semibold transition-all"
          style={{ backgroundColor: '#58a6ff', color: '#0d1117' }}
        >
          ← Go Home
        </Link>
        <Link
          to="/articles"
          className="px-5 py-2 rounded-full text-sm font-semibold transition-all"
          style={{ backgroundColor: '#161b22', color: '#e6edf3', border: '1px solid #30363d' }}
        >
          Browse Articles
        </Link>
      </div>

      {/* Footer hint */}
      <p className="mt-12 text-xs" style={{ color: '#484f58' }}>
        Error 404 · John Limjoco Portfolio
      </p>
    </div>
  );
}

export default NotFoundPage;