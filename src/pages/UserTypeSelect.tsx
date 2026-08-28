import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useThemeStore } from '../store/themeStore';
import Logo from '../../assets/DukiaAsset 2.png';

export default function UserTypeSelect() {
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const navigate = useNavigate();
  const { setUserType } = useAuthStore();
  const { isDark } = useThemeStore();

  const userTypes = [
    { id: 'tenant', title: 'I am a Tenant', description: 'I want to rent a home' },
    { id: 'landlord', title: 'I am a Landlord', description: 'I want to put up my home for rent' },
    { id: 'service', title: 'I offer professional services', description: 'I clean, do furniture etc' }
  ];

  const handleContinue = () => {
    if (selectedType) {
      setUserType(selectedType as any);
      navigate('/signup');
    }
  };

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gray-900' : 'bg-white'} flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden`}>
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0">
        <svg width="250" height="250" viewBox="0 0 250 250" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g transform="translate(125,125) rotate(30)">
            <rect x="20" y="10" width="100" height="50" fill="#1F4D41" stroke="#1F4D41" strokeWidth="2"/>
            <rect x="25" y="15" width="90" height="40" fill="#F5E03D" stroke="#F5E03D" strokeWidth="2"/>
            <circle cx="70" cy="35" r="12" fill="#F5E03D"/>
          </g>
          <g transform="translate(140,100) rotate(15)">
            <rect x="20" y="10" width="100" height="50" fill="#1F4D41" stroke="#1F4D41" strokeWidth="2"/>
            <rect x="25" y="15" width="90" height="40" fill="#F5E03D" stroke="#F5E03D" strokeWidth="2"/>
            <circle cx="70" cy="35" r="12" fill="#F5E03D"/>
          </g>
          <g transform="translate(155,80) rotate(0)">
            <rect x="20" y="10" width="100" height="50" fill="#1F4D41" stroke="#1F4D41" strokeWidth="2"/>
            <rect x="25" y="15" width="90" height="40" fill="#F5E03D" stroke="#F5E03D" strokeWidth="2"/>
            <circle cx="70" cy="35" r="12" fill="#F5E03D"/>
          </g>
        </svg>
      </div>
      <div className="absolute bottom-0 left-0">
        <svg width="200" height="200" viewBox="0 0 200 250" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M100 10 L120 60 L180 60 L130 95 L150 150 L100 115 L50 150 L70 95 L20 60 L80 60 Z" fill="#E0A82E" stroke="#1F4D41" strokeWidth="3"/>
          <circle cx="85" cy="90" r="10" fill="white"/>
          <circle cx="115" cy="110" r="8" fill="white"/>
        </svg>
      </div>
      <div className="absolute bottom-0 right-0">
        <svg width="180" height="180" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="90" cy="90" r="70" fill="#FF7D3C" stroke="#1F4D41" strokeWidth="3"/>
          <circle cx="90" cy="90" r="55" fill="none" stroke="#1F4D41" strokeWidth="3"/>
          <circle cx="90" cy="90" r="40" fill="none" stroke="#1F4D41" strokeWidth="3"/>
          <rect x="75" y="55" width="30" height="10" fill="white"/>
          <rect x="75" y="75" width="10" height="40" fill="white"/>
          <rect x="85" y="95" width="30" height="10" fill="white"/>
        </svg>
      </div>

      {/* Logo */}
      <div className="mb-4 flex items-center space-x-2 z-10">
        <img src={Logo} alt="Dukia" className="h-7" />
      </div>

      {/* Header */}
      <h1 className={`text-2xl ${isDark ? 'text-white' : 'text-gray-800'} mb-10 text-center z-10`}>
        Sign up based on your goals on Dukia
      </h1>

      {/* User Type Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full mb-10 z-10">
        {userTypes.map((type) => (
          <div
            key={type.id}
            onClick={() => setSelectedType(type.id)}
            className={`p-6 rounded-lg cursor-pointer transition-all border-2 ${
              selectedType === type.id
                ? isDark
                  ? 'bg-tenant border-primary shadow-lg'
                  : 'bg-tenant border-primary shadow-lg'
                : isDark
                ? 'bg-gray-900 border-gray-700 hover:bg-gray-800 hover:border-gray-500'
                : 'bg-white border-gray-200 hover:bg-tenant/30 hover:border-gray-400'
            }`}
          >
            <div className="flex justify-between items-start mb-4">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 5 L18 12 L15 12 L15 19 L9 19 L9 12 L6 12 Z" fill={selectedType === type.id ? '#1F4D41' : isDark ? '#9CA3AF' : '#4B5563'} stroke={selectedType === type.id ? '#1F4D41' : isDark ? '#9CA3AF' : '#4B5563'} strokeWidth="2"/>
              </svg>
              {selectedType === type.id && (
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
              )}
            </div>
            <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-800'} mb-2`}>{type.title}</h2>
            <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm`}>{type.description}</p>
          </div>
        ))}
      </div>

      {/* Continue Button */}
      <button
        onClick={handleContinue}
        disabled={!selectedType}
        className={`w-full max-w-4xl py-3 rounded font-semibold transition-all ${
          selectedType ? 'bg-primary text-white hover:bg-primary/90' : 'bg-gray-200 text-gray-500 cursor-not-allowed'
        }`}
      >
        Continue
      </button>

      {/* Login Link */}
      <p className={`text-center ${isDark ? 'text-gray-400' : 'text-gray-600'} mt-8 z-10`}>
        Already have an account?{' '}
        <Link to="/login" className="text-primary font-semibold">
          Log in
        </Link>
      </p>
    </div>
  );
}
