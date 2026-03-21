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
    <header className="navbar fixed inset-x-0 top-0">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <NavLink to="/" className="flex items-center">
          <img
            src="/logo.png"
            alt="John Lorenzo Logo"
            style={{ height: '48px', width: 'auto', objectFit: 'contain' }}
            onError={(e) => { e.target.style.display = 'none'; }}
          />
        </NavLink>

        <nav className="hidden items-center md:flex" style={{ gap: '2rem' }}>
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
      </div>
    </header>
  );
};

export default NavBar;
