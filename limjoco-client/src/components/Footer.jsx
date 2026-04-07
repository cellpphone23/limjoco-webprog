import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#161b22', borderTop: '1px solid #30363d' }} className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">

          {/* Logo / Name */}
          <div>
            <p className="text-lg font-bold" style={{ color: '#e6edf3' }}>John Limjoco</p>
            <p className="mt-1 text-sm" style={{ color: '#8b949e' }}>Frontend Developer</p>
          </div>

          {/* Nav Links */}
          <nav className="flex gap-6">
            <Link to="/" className="text-sm transition-colors" style={{ color: '#8b949e' }}>Home</Link>
            <Link to="/about" className="text-sm transition-colors" style={{ color: '#8b949e' }}>About</Link>
            <Link to="/articles" className="text-sm transition-colors" style={{ color: '#8b949e' }}>Articles</Link>
          </nav>

        </div>

        {/* Divider + Copyright */}
        <div className="mt-8 pt-6 text-center" style={{ borderTop: '1px solid #30363d' }}>
          <p className="text-xs" style={{ color: '#484f58' }}>
            © {new Date().getFullYear()} John Limjoco. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;