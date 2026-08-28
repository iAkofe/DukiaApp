import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sun, Moon, Menu, X, Heart, LayoutDashboard, LogOut } from 'lucide-react';
import { useThemeStore } from '../store/themeStore';
import { useAuthStore } from '../store/authStore';
import Logo from '../../assets/DukiaAsset 2.png';

export default function Navbar() {
  const { isDark, toggleTheme } = useThemeStore();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false);
    navigate('/');
  };

  return (
    <header className={`py-[18px] border-b ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-[#f0f0f0]'} sticky top-0 z-50 font-manrope`}>
      <div className="container mx-auto px-[5vw] flex items-center justify-between gap-6">
        <Link to="/" className="flex items-center">
          <img
            src={Logo}
            alt="Dukia"
            className="w-[100px] h-auto"
          />
        </Link>

        <nav className="hidden md:flex items-center gap-[22px]">
          <Link to="/" className={`text-[.9rem] ${isDark ? 'text-gray-400 hover:text-white' : 'text-muted hover:text-ink'} transition-colors`}>Home</Link>
          <Link to="/listings" className={`text-[.9rem] ${isDark ? 'text-gray-400 hover:text-white' : 'text-muted hover:text-ink'} transition-colors`}>Listings</Link>
          <Link to="/about" className={`text-[.9rem] ${isDark ? 'text-gray-400 hover:text-white' : 'text-muted hover:text-ink'} transition-colors`}>About Us</Link>
          <Link to="/services" className={`text-[.9rem] ${isDark ? 'text-gray-400 hover:text-white' : 'text-muted hover:text-ink'} transition-colors`}>Products & Services</Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-full ${isDark ? 'text-gray-400 hover:bg-gray-800' : 'text-muted hover:bg-gray-50'}`}
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            className={`md:hidden p-2 ${isDark ? 'text-gray-400 hover:text-white' : 'text-muted hover:text-ink'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="hidden sm:flex items-center gap-2.5">
            {user ? (
              <>
                <Link
                  to="/favorites"
                  className={`p-2 rounded-full ${isDark ? 'text-gray-400 hover:bg-gray-800' : 'text-muted hover:bg-gray-50'}`}
                  aria-label="Saved properties"
                >
                  <Heart size={16} />
                </Link>
                <Link
                  to={`/dashboard/${user.userType}`}
                  className={`inline-flex items-center gap-1.5 px-[18px] py-[10px] text-xs border rounded-sm transition-colors ${isDark ? 'border-gray-400 text-white hover:bg-gray-800' : 'border-[#1d1d1d] text-[#1d1d1d] hover:bg-gray-50'}`}
                >
                  <LayoutDashboard size={13} /> Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 px-[18px] py-[10px] text-xs border border-green-dark bg-green-dark text-white rounded-sm hover:bg-primary transition-colors"
                >
                  <LogOut size={13} /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className={`inline-flex items-center px-[30px] py-[10px] text-xs border rounded-sm transition-colors ${isDark ? 'border-gray-400 text-white hover:bg-gray-800' : 'border-[#1d1d1d] text-[#1d1d1d] hover:bg-gray-50'}`}>Login</Link>
                <Link to="/select-type" className="inline-flex items-center px-[30px] py-[10px] text-xs border border-green-dark bg-green-dark text-white rounded-sm hover:bg-primary transition-colors">Sign up</Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className={`md:hidden px-[5vw] py-4 border-t ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-[#f0f0f0]'}`}>
          <nav className="flex flex-col gap-3 mb-4">
            <Link
              to="/"
              className={`text-[.9rem] ${isDark ? 'text-gray-400 hover:text-white' : 'text-muted hover:text-ink'} transition-colors`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/listings"
              className={`text-[.9rem] ${isDark ? 'text-gray-400 hover:text-white' : 'text-muted hover:text-ink'} transition-colors`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Listings
            </Link>
            <Link
              to="/about"
              className={`text-[.9rem] ${isDark ? 'text-gray-400 hover:text-white' : 'text-muted hover:text-ink'} transition-colors`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About Us
            </Link>
            <Link
              to="/services"
              className={`text-[.9rem] ${isDark ? 'text-gray-400 hover:text-white' : 'text-muted hover:text-ink'} transition-colors`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Products & Services
            </Link>
          </nav>
          <div className="flex flex-col gap-2">
            {user ? (
              <>
                <Link
                  to="/favorites"
                  className={`inline-flex items-center justify-center gap-1.5 px-[30px] py-[10px] text-xs border rounded-sm transition-colors ${isDark ? 'border-gray-400 text-white hover:bg-gray-800' : 'border-[#1d1d1d] text-[#1d1d1d] hover:bg-gray-50'}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Heart size={13} /> Favorites
                </Link>
                <Link
                  to={`/dashboard/${user.userType}`}
                  className={`inline-flex items-center justify-center gap-1.5 px-[30px] py-[10px] text-xs border rounded-sm transition-colors ${isDark ? 'border-gray-400 text-white hover:bg-gray-800' : 'border-[#1d1d1d] text-[#1d1d1d] hover:bg-gray-50'}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <LayoutDashboard size={13} /> Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center justify-center gap-1.5 px-[30px] py-[10px] text-xs border border-green-dark bg-green-dark text-white rounded-sm hover:bg-primary transition-colors"
                >
                  <LogOut size={13} /> Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className={`inline-flex items-center justify-center px-[30px] py-[10px] text-xs border rounded-sm transition-colors ${isDark ? 'border-gray-400 text-white hover:bg-gray-800' : 'border-[#1d1d1d] text-[#1d1d1d] hover:bg-gray-50'}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/select-type"
                  className="inline-flex items-center justify-center px-[30px] py-[10px] text-xs border border-green-dark bg-green-dark text-white rounded-sm hover:bg-primary transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
