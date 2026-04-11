import { NavLink } from 'react-router-dom';

const links = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Articles', to: '/articles' },
];

const navLinkClassName = ({ isActive }) =>
  [
    'text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors duration-200',
    isActive ? 'nav-active-pill' : 'nav-link',
  ].join(' ');

const NavBar = () => {
  return (
    <header className="navbar fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <NavLink to="/" className="flex items-center">
          <img
            src="/logo.png"
            alt="John Lorenzo Logo"
            className="h-12 w-auto object-contain"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
        </NavLink>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={navLinkClassName}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Auth Buttons */}
        <div className="flex items-center gap-3">
          <NavLink
            to="/auth/signin"
            className="text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors duration-200 nav-link"
          >
            Sign In
          </NavLink>

          <NavLink
            to="/auth/signup"
            className="text-[11px] font-semibold uppercase tracking-[0.08em] px-4 py-2 rounded-full bg-blue-500 text-[#0d1117] hover:bg-blue-600 transition-all duration-200 hover:scale-105"
          >
            Sign Up
          </NavLink>
        </div>

      </div>
    </header>
  );
};

export default NavBar;
