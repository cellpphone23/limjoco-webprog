import { Outlet } from 'react-router-dom';
import NavBar from './NavBar';

const Layout = () => {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0d1117', color: '#e6edf3' }}>
      <NavBar />
      <main className="pt-20">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;