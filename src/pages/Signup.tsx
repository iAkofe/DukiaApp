import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useThemeStore } from '../store/themeStore';
import Logo from '../../assets/DukiaAsset 2.png';
import Illustration from '../../assets/illustration2.svg';

function passwordStrength(pw: string): {
  score: number;
  label: string;
  width: string;
  barColor: string;
  textColor: string;
} {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  if (score <= 1)
    return { score, label: 'Weak password', width: '25%', barColor: 'bg-red-500', textColor: 'text-red-600' };
  if (score === 2)
    return { score, label: 'Fair password', width: '50%', barColor: 'bg-orange-500', textColor: 'text-orange-600' };
  if (score === 3)
    return { score, label: 'Good password', width: '75%', barColor: 'bg-yellow-500', textColor: 'text-yellow-600' };
  return { score, label: 'Strong password!', width: '100%', barColor: 'bg-green-500', textColor: 'text-green-600' };
}

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [confirmEmail, setConfirmEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { userType, signup } = useAuthStore();
  const { isDark } = useThemeStore();
  const navigate = useNavigate();
  const strength = passwordStrength(password);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!firstName.trim() || !lastName.trim()) {
      setError('Please enter your first and last name.');
      return;
    }
    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }
    if (email.trim().toLowerCase() !== confirmEmail.trim().toLowerCase()) {
      setError('Email addresses do not match.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    const result = signup({
      email,
      password,
      firstName,
      lastName,
      userType: userType ?? 'tenant',
    });
    if (result.ok) {
      const dashboardMap: Record<string, string> = {
        tenant: '/dashboard/tenant',
        landlord: '/dashboard/landlord',
        service: '/dashboard/service',
      };
      const freshUserType = useAuthStore.getState().userType;
      navigate(dashboardMap[freshUserType ?? 'tenant'], { replace: true });
    } else {
      setError(result.error);
    }
  };

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gray-900' : 'bg-white'} flex items-center justify-center`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left - Form */}
          <div className="w-full max-w-md">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 mb-10">
              <img
                src={Logo}
                alt="Dukia"
                className="h-7"
              />
            </Link>

            <h1 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-2`}>Create your free Account</h1>
            <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mb-8`}>List, Rent, Sell, All in One Place</p>

            {userType && (
              <div className="mb-6 p-3 bg-tenant border border-primary/20 rounded-sm">
                <p className="text-sm text-gray-700">
                  Signing up as a <span className="font-semibold">
                    {userType === 'tenant' ? 'Tenant' : userType === 'landlord' ? 'Landlord' : 'Service Provider'}
                  </span>
                </p>
              </div>
            )}

            <form className="space-y-4" onSubmit={handleSubmit}>
              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-sm text-sm text-red-700">
                  {error}
                </div>
              )}
              <div>
                <label className={`block text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'} mb-1`}>Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full px-4 py-3 border ${isDark ? 'border-gray-700 bg-gray-800 text-white' : 'border-gray-300 bg-white'} rounded-sm focus:outline-none focus:border-primary`}
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className={`block text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'} mb-1`}>Confirm Email</label>
                <input
                  type="email"
                  value={confirmEmail}
                  onChange={(e) => setConfirmEmail(e.target.value)}
                  className={`w-full px-4 py-3 border ${isDark ? 'border-gray-700 bg-gray-800 text-white' : 'border-gray-300 bg-white'} rounded-sm focus:outline-none focus:border-primary`}
                  placeholder="Confirm your email"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={`block text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'} mb-1`}>First Name</label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className={`w-full px-4 py-3 border ${isDark ? 'border-gray-700 bg-gray-800 text-white' : 'border-gray-300 bg-white'} rounded-sm focus:outline-none focus:border-primary`}
                    placeholder="First name"
                  />
                </div>
                <div>
                  <label className={`block text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'} mb-1`}>Last Name</label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className={`w-full px-4 py-3 border ${isDark ? 'border-gray-700 bg-gray-800 text-white' : 'border-gray-300 bg-white'} rounded-sm focus:outline-none focus:border-primary`}
                    placeholder="Last name"
                  />
                </div>
              </div>

              <div>
                <label className={`block text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'} mb-1`}>Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`w-full px-4 py-3 border ${isDark ? 'border-gray-700 bg-gray-800 text-white' : 'border-gray-300 bg-white'} rounded-sm focus:outline-none focus:border-primary`}
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className={`absolute right-4 top-1/2 -translate-y-1/2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                {password && (
                  <>
                    <div className="mt-2 h-1 w-full bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all ${strength.barColor}`}
                        style={{ width: strength.width }}
                      ></div>
                    </div>
                    <p className={`text-xs mt-1 ${strength.textColor}`}>{strength.label}</p>
                  </>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-white py-3 rounded-sm font-semibold hover:bg-primary/90 mt-6"
              >
                Create account
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className={`w-full border-t ${isDark ? 'border-gray-700' : 'border-gray-300'}`} />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className={`px-3 ${isDark ? 'bg-gray-900 text-gray-400' : 'bg-white text-gray-500'}`}>or</span>
              </div>
            </div>

            {/* OAuth Buttons */}
            <div className="space-y-3">
              <button
                type="button"
                className={`w-full flex items-center justify-center gap-3 py-3 rounded-sm font-semibold border transition-colors ${
                  isDark
                    ? 'border-gray-700 bg-gray-800 text-white hover:bg-gray-700'
                    : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 01-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
                  <path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853"/>
                  <path d="M3.964 10.706A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.706V4.962H.957A8.997 8.997 0 000 9c0 1.452.348 2.827.957 4.038l3.007-2.332z" fill="#FBBC05"/>
                  <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.962L3.964 7.294C4.672 5.166 6.656 3.58 9 3.58z" fill="#EA4335"/>
                </svg>
                Continue with Google
              </button>

              <button
                type="button"
                className={`w-full flex items-center justify-center gap-3 py-3 rounded-sm font-semibold border transition-colors ${
                  isDark
                    ? 'border-gray-700 bg-gray-800 text-white hover:bg-gray-700'
                    : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M14.94 9.52c-.03-2.24 1.83-3.31 1.91-3.36-1.04-1.52-2.66-1.73-3.24-1.75-1.38-.14-2.7.81-3.4.81-.7 0-1.78-.79-2.93-.77-1.5.02-2.89.87-3.66 2.22-1.56 2.73-.4 6.77 1.12 8.98.75 1.04 1.64 2.2 2.81 2.16 1.13-.04 1.55-.73 2.91-.73 1.36 0 1.75.73 2.93.71 1.21-.02 1.98-1.06 2.72-2.11.86-1.21 1.21-2.38 1.23-2.44-.03-.01-2.36-.91-2.39-3.61l-.03.04zM12.68 3.18c.62-.75 1.04-1.79.93-2.83-.9.04-1.98.6-2.62 1.35-.57.66-1.07 1.71-.93 2.73 1.01.08 2.03-.52 2.62-1.25z" fill={isDark ? '#fff' : '#000'}/>
                </svg>
                Continue with Apple
              </button>
            </div>

            <p className={`text-center text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'} mt-4`}>
              By continuing, you agree to Dukia's Terms of Service and Privacy Policy
            </p>

            <p className={`text-center ${isDark ? 'text-gray-400' : 'text-gray-600'} mt-6`}>
              Already have an account?{' '}
              <Link to="/login" className="text-primary font-semibold">
                Log in
              </Link>
            </p>
          </div>

          {/* Right - Illustration */}
          <div className="hidden lg:flex items-center justify-center">
            <img
              src={Illustration}
              alt="Illustration"
              className="max-w-lg"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
