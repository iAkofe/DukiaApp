import { Link } from 'react-router-dom';
import {
  Heart,
  Search,
  MessageSquare,
  Clock,
  MapPin,
  Bed,
  Bath,
  ArrowRight,
  TrendingUp,
  Bell,
  Eye,
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useThemeStore } from '../../store/themeStore';
import { useFavoritesStore } from '../../store/favoritesStore';
import { useAllListings } from '../../store/listingsStore';
import { formatPrice } from '../../utils/format';

// Mock inquiries data for demo
const mockInquiries = [
  {
    id: 1,
    propertyTitle: 'Modern 2-Bedroom in Lekki',
    date: '2026-08-20',
    status: 'pending' as const,
    message: 'Is the apartment still available for inspection?',
  },
  {
    id: 2,
    propertyTitle: 'Luxury Duplex in Ikoyi',
    date: '2026-08-18',
    status: 'replied' as const,
    message: 'Can I schedule a viewing this weekend?',
  },
  {
    id: 3,
    propertyTitle: 'Cozy Flat in Yaba',
    date: '2026-08-15',
    status: 'viewed' as const,
    message: 'What is the earliest move-in date?',
  },
];

// Mock recently viewed
const mockRecentlyViewed = [
  { id: 1, title: 'Ocean View Apartment, Victoria Island', city: 'Lagos', price: 5500000, type: 'Apartment', bedrooms: 3, bathrooms: 2, image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop' },
  { id: 2, title: 'Penthouse Suite, Maitama', city: 'Abuja', price: 12000000, type: 'Penthouse', bedrooms: 4, bathrooms: 3, image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop' },
  { id: 3, title: 'Family House, GRA', city: 'Port Harcourt', price: 8000000, type: 'House', bedrooms: 5, bathrooms: 4, image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop' },
];

export default function TenantDashboard() {
  const { isDark } = useThemeStore();
  const user = useAuthStore((s) => s.user);
  const ids = useFavoritesStore((s) => s.ids);
  const listings = useAllListings();
  const savedProperties = listings.filter((p) => ids.includes(p.id)).slice(0, 3);

  const stats = [
    {
      icon: Heart,
      label: 'Saved Properties',
      value: ids.length,
      color: 'text-pink-500',
      bg: isDark ? 'bg-pink-500/10' : 'bg-pink-50',
    },
    {
      icon: Eye,
      label: 'Recently Viewed',
      value: mockRecentlyViewed.length,
      color: 'text-blue-500',
      bg: isDark ? 'bg-blue-500/10' : 'bg-blue-50',
    },
    {
      icon: MessageSquare,
      label: 'Inquiries Sent',
      value: mockInquiries.length,
      color: 'text-green-500',
      bg: isDark ? 'bg-green-500/10' : 'bg-green-50',
    },
  ];

  return (
    <div className={`min-h-screen font-manrope ${isDark ? 'bg-gray-900 text-white' : 'bg-white text-ink'}`}>
      <div className="container mx-auto px-[5vw] py-8">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">
              Welcome back, {user?.firstName} 👋
            </h1>
            <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-muted'}`}>
              Find your perfect home on Dukia
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              className={`relative p-2.5 rounded-sm border transition-colors ${
                isDark
                  ? 'border-gray-700 hover:bg-gray-800'
                  : 'border-gray-200 hover:bg-gray-50'
              }`}
            >
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center">
                3
              </span>
            </button>
            <Link
              to="/listings"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-sm hover:bg-primary/90 transition-colors text-sm font-semibold"
            >
              <Search className="h-4 w-4" />
              Browse Listings
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className={`rounded-xl p-5 border transition-all hover:-translate-y-0.5 ${
                isDark
                  ? 'bg-gray-800 border-gray-700'
                  : 'bg-white border-gray-100 shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-lg ${stat.bg}`}>
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <div>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className={`text-xs ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                    {stat.label}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Saved Properties */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold">Saved Properties</h2>
              <Link
                to="/favorites"
                className="text-sm text-primary font-semibold flex items-center gap-1 hover:gap-2 transition-all"
              >
                View all <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {savedProperties.length === 0 ? (
              <div
                className={`rounded-xl border border-dashed p-10 text-center ${
                  isDark ? 'border-gray-700' : 'border-gray-200'
                }`}
              >
                <Heart className={`mx-auto h-8 w-8 mb-3 ${isDark ? 'text-gray-600' : 'text-gray-300'}`} />
                <p className="font-medium mb-1">No saved properties yet</p>
                <p className={`text-sm mb-4 ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                  Browse listings and tap the heart icon to save properties here.
                </p>
                <Link
                  to="/listings"
                  className="inline-flex items-center gap-2 px-5 py-2 bg-primary text-white rounded-sm text-sm font-semibold hover:bg-primary/90"
                >
                  <Search className="h-4 w-4" /> Start Browsing
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {savedProperties.map((property) => (
                  <Link
                    key={property.id}
                    to={`/listings/${property.id}`}
                    className={`group rounded-xl border overflow-hidden transition-all hover:-translate-y-0.5 hover:shadow-md ${
                      isDark
                        ? 'bg-gray-800 border-gray-700'
                        : 'bg-white border-gray-100 shadow-sm'
                    }`}
                  >
                    <div className="relative h-36 overflow-hidden">
                      <img
                        src={property.images[0]}
                        alt={property.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-2 left-2 px-2 py-0.5 bg-primary text-white text-xs rounded-sm font-medium">
                        {property.listingType === 'rent' ? 'For Rent' : 'For Sale'}
                      </span>
                    </div>
                    <div className="p-3">
                      <h3 className="font-semibold text-sm line-clamp-1">{property.title}</h3>
                      <p className={`text-xs flex items-center gap-1 mt-1 ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                        <MapPin className="h-3 w-3" /> {property.city}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-sm font-bold text-primary">
                          {formatPrice(property.price, property.listingType)}
                        </span>
                        <div className={`flex items-center gap-2 text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                          <span className="flex items-center gap-0.5"><Bed className="h-3 w-3" />{property.bedrooms}</span>
                          <span className="flex items-center gap-0.5"><Bath className="h-3 w-3" />{property.bathrooms}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {/* Recently Viewed */}
            <div className="mt-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold">Recently Viewed</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {mockRecentlyViewed.map((item) => (
                  <Link
                    key={item.id}
                    to={`/listings/${item.id}`}
                    className={`group rounded-xl border overflow-hidden transition-all hover:-translate-y-0.5 hover:shadow-md ${
                      isDark
                        ? 'bg-gray-800 border-gray-700'
                        : 'bg-white border-gray-100 shadow-sm'
                    }`}
                  >
                    <div className="relative h-28 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-3">
                      <h3 className="font-semibold text-xs line-clamp-1">{item.title}</h3>
                      <p className={`text-xs mt-0.5 ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                        {item.city} · {item.type}
                      </p>
                      <div className="flex items-center justify-between mt-1.5">
                        <span className="text-xs font-bold text-primary">
                          {formatPrice(item.price, 'rent')}
                        </span>
                        <div className={`flex items-center gap-1.5 text-[10px] ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                          <span className="flex items-center gap-0.5"><Bed className="h-2.5 w-2.5" />{item.bedrooms}</span>
                          <span className="flex items-center gap-0.5"><Bath className="h-2.5 w-2.5" />{item.bathrooms}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Inquiries */}
            <div>
              <h2 className="text-lg font-bold mb-4">Recent Inquiries</h2>
              <div className="space-y-3">
                {mockInquiries.map((inquiry) => (
                  <div
                    key={inquiry.id}
                    className={`rounded-xl border p-4 transition-all hover:-translate-y-0.5 ${
                      isDark
                        ? 'bg-gray-800 border-gray-700'
                        : 'bg-white border-gray-100 shadow-sm'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-sm font-semibold line-clamp-1 flex-1">
                        {inquiry.propertyTitle}
                      </h3>
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-medium ml-2 whitespace-nowrap ${
                          inquiry.status === 'replied'
                            ? 'bg-green-100 text-green-700'
                            : inquiry.status === 'viewed'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-amber-100 text-amber-700'
                        }`}
                      >
                        {inquiry.status === 'replied'
                          ? 'Replied'
                          : inquiry.status === 'viewed'
                          ? 'Viewed'
                          : 'Pending'}
                      </span>
                    </div>
                    <p className={`text-xs line-clamp-2 ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                      {inquiry.message}
                    </p>
                    <div className={`flex items-center gap-1 mt-2 text-[10px] ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                      <Clock className="h-3 w-3" />
                      {new Date(inquiry.date).toLocaleDateString('en-NG', { month: 'short', day: 'numeric' })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Tips */}
            <div
              className={`rounded-xl border p-5 ${
                isDark
                  ? 'bg-gradient-to-br from-gray-800 to-gray-800/50 border-gray-700'
                  : 'bg-gradient-to-br from-green-50 to-cream border-green-100'
              }`}
            >
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="h-5 w-5 text-primary" />
                <h3 className="font-bold text-sm">Quick Tips</h3>
              </div>
              <ul className="space-y-2">
                <li className={`text-xs flex items-start gap-2 ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                  <span className="text-primary mt-0.5">•</span>
                  Save properties you like to compare them later
                </li>
                <li className={`text-xs flex items-start gap-2 ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                  <span className="text-primary mt-0.5">•</span>
                  Use the 3D tour to explore properties remotely
                </li>
                <li className={`text-xs flex items-start gap-2 ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                  <span className="text-primary mt-0.5">•</span>
                  Send inquiries early — popular listings go fast
                </li>
              </ul>
            </div>

            {/* Search CTA */}
            <div
              className={`rounded-xl p-5 text-center ${
                isDark ? 'bg-primary/10 border border-primary/20' : 'bg-primary/5 border border-primary/10'
              }`}
            >
              <Search className="mx-auto h-8 w-8 text-primary mb-2" />
              <h3 className="font-bold text-sm mb-1">Looking for something specific?</h3>
              <p className={`text-xs mb-3 ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                Search by city, price, or property type
              </p>
              <Link
                to="/listings"
                className="inline-flex items-center gap-2 px-5 py-2 bg-primary text-white rounded-sm text-sm font-semibold hover:bg-primary/90 transition-colors"
              >
                Search Properties
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
