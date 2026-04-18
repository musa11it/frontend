import { Link, NavLink } from 'react-router-dom';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import logo from '../assets/pic1.png';

const Navbar = () => {
  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Team', path: '/team' },
    { label: 'Blog', path: '/blog' },
    { label: 'Contact', path: '/contact' },
  ];
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="bg-white/95 backdrop-blur-xl text-gray-900 border-b border-gray-200 flex items-center gap-2 sm:gap-4 px-3 sm:px-6 py-3 sm:py-4 fixed w-full z-50 transition-all duration-300">
      <Link to="/" className="shrink-0 flex items-center bg-transparent" aria-label="Sohoza System - Your Vision, Our Priority">
        <img src={logo} alt="Sohoza System - Your Vision, Our Priority" className="h-10 sm:h-12 md:h-14 w-auto max-w-[200px] sm:max-w-[240px] object-contain object-left bg-transparent" />
      </Link>

      <div className="min-w-0 flex-1 flex justify-center">
        <ul className="flex gap-3 sm:gap-5 md:gap-6 overflow-x-auto scrollbar-hide whitespace-nowrap py-1 -mx-1 px-1 text-sm sm:text-base font-medium scroll-smooth">
          {navItems.map((item) => (
            <li key={item.label} className="shrink-0">
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `block py-1 px-1 sm:px-0 transition-colors hover:text-sohoza-500 ${
                    isActive ? 'text-sohoza-600 bg-sohoza-50 rounded-lg px-2 py-1' : 'text-gray-600'
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      <div className="shrink-0 flex items-center gap-2 sm:gap-4">
        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-xl bg-gray-100 hover:bg-sohoza-50 text-gray-600 hover:text-sohoza-500 transition-all"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4 sm:w-5 sm:h-5" /> : <Moon className="w-4 h-4 sm:w-5 sm:h-5" />}
        </button>
        <Link
          to="/login"
          className="hidden sm:inline-flex items-center px-3 py-2 rounded-xl text-sm font-semibold text-gray-600 hover:text-sohoza-600 hover:bg-sohoza-50 transition"
        >
          Login
        </Link>
        <Link to="/contact" className="btn-primary text-sm px-3 py-2 sm:px-4 sm:py-2.5 whitespace-nowrap">
          Get Started
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
