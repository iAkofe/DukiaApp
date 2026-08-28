import { useState } from 'react';
import {
  Wrench,
  Calendar,
  Star,
  DollarSign,
  Plus,
  X,
  Clock,
  CheckCircle2,
  MapPin,
  Phone,
  Mail,
  Edit3,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useThemeStore } from '../../store/themeStore';

// Mock services data
const mockServices = [
  {
    id: 1,
    title: 'Deep Cleaning',
    category: 'Cleaning',
    price: 25000,
    priceUnit: 'per session',
    rating: 4.8,
    reviews: 24,
    completed: 31,
    status: 'active' as const,
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop',
  },
  {
    id: 2,
    title: 'Interior Painting',
    category: 'Renovation',
    price: 80000,
    priceUnit: 'per room',
    rating: 4.9,
    reviews: 18,
    completed: 22,
    status: 'active' as const,
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=400&h=300&fit=crop',
  },
  {
    id: 3,
    title: 'Furniture Assembly',
    category: 'Furniture',
    price: 15000,
    priceUnit: 'per item',
    rating: 4.7,
    reviews: 12,
    completed: 15,
    status: 'active' as const,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop',
  },
  {
    id: 4,
    title: 'Plumbing Repair',
    category: 'Maintenance',
    price: 35000,
    priceUnit: 'per visit',
    rating: 4.6,
    reviews: 9,
    completed: 11,
    status: 'paused' as const,
    image: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=400&h=300&fit=crop',
  },
];

// Mock bookings
const mockBookings = [
  {
    id: 1,
    client: 'Ngozi Igwe',
    service: 'Deep Cleaning',
    date: '2026-08-28',
    time: '10:00 AM',
    location: 'Lekki Phase 1, Lagos',
    amount: 25000,
    status: 'upcoming' as const,
  },
  {
    id: 2,
    client: 'Tunde Farah',
    service: 'Interior Painting',
    date: '2026-08-30',
    time: '2:00 PM',
    location: 'Ikoyi, Lagos',
    amount: 160000,
    status: 'upcoming' as const,
  },
  {
    id: 3,
    client: 'Amina Yusuf',
    service: 'Furniture Assembly',
    date: '2026-08-25',
    time: '11:00 AM',
    location: 'Wuse 2, Abuja',
    amount: 30000,
    status: 'completed' as const,
  },
  {
    id: 4,
    client: 'Chidi Okonkwo',
    service: 'Deep Cleaning',
    date: '2026-08-22',
    time: '9:00 AM',
    location: 'GRA, Port Harcourt',
    amount: 50000,
    status: 'completed' as const,
  },
];

export default function ServiceDashboard() {
  const { isDark } = useThemeStore();
  const user = useAuthStore((s) => s.user);
  const [showForm, setShowForm] = useState(false);

  const stats = [
    {
      icon: Wrench,
      label: 'Active Services',
      value: mockServices.filter((s) => s.status === 'active').length,
      color: 'text-primary',
      bg: isDark ? 'bg-primary/10' : 'bg-green-50',
    },
    {
      icon: Calendar,
      label: 'Upcoming Bookings',
      value: mockBookings.filter((b) => b.status === 'upcoming').length,
      color: 'text-blue-500',
      bg: isDark ? 'bg-blue-500/10' : 'bg-blue-50',
    },
    {
      icon: DollarSign,
      label: 'Total Earnings',
      value: '₦265K',
      color: 'text-green-500',
      bg: isDark ? 'bg-green-500/10' : 'bg-green-50',
    },
    {
      icon: Star,
      label: 'Avg. Rating',
      value: '4.8',
      color: 'text-amber-500',
      bg: isDark ? 'bg-amber-500/10' : 'bg-amber-50',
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
              Manage your services and bookings
            </p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-sm hover:bg-primary/90 transition-colors text-sm font-semibold"
          >
            {showForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            {showForm ? 'Cancel' : 'Add Service'}
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className={`rounded-xl p-5 border transition-all hover:-translate-y-0.5 ${
                isDark
                  ? 'bg-gray-800 border-gray-700'
                  : 'bg-white border-gray-100 shadow-sm'
              }`}
            >
              <div className={`p-2 rounded-lg w-fit mb-3 ${stat.bg}`}>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Add Service Form */}
            {showForm && (
              <div
                className={`rounded-xl border p-6 ${
                  isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100 shadow-sm'
                }`}
              >
                <h2 className="text-lg font-bold mb-4">Add New Service</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs mb-1">Service Title</label>
                    <input
                      className={`w-full px-4 py-2.5 border rounded-sm focus:outline-none focus:border-primary ${
                        isDark ? 'border-gray-700 bg-gray-700 text-white' : 'border-gray-300 bg-white'
                      }`}
                      placeholder="e.g. Professional Home Cleaning"
                    />
                  </div>
                  <div>
                    <label className="block text-xs mb-1">Category</label>
                    <select
                      className={`w-full px-4 py-2.5 border rounded-sm focus:outline-none focus:border-primary ${
                        isDark ? 'border-gray-700 bg-gray-700 text-white' : 'border-gray-300 bg-white'
                      }`}
                    >
                      <option>Cleaning</option>
                      <option>Renovation</option>
                      <option>Furniture</option>
                      <option>Maintenance</option>
                      <option>Interior Design</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs mb-1">Price (₦)</label>
                    <input
                      type="number"
                      className={`w-full px-4 py-2.5 border rounded-sm focus:outline-none focus:border-primary ${
                        isDark ? 'border-gray-700 bg-gray-700 text-white' : 'border-gray-300 bg-white'
                      }`}
                      placeholder="e.g. 25000"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs mb-1">Description</label>
                    <textarea
                      rows={3}
                      className={`w-full px-4 py-2.5 border rounded-sm focus:outline-none focus:border-primary resize-none ${
                        isDark ? 'border-gray-700 bg-gray-700 text-white' : 'border-gray-300 bg-white'
                      }`}
                      placeholder="Describe your service..."
                    />
                  </div>
                </div>
                <div className="flex gap-3 mt-4">
                  <button className="px-6 py-2.5 bg-primary text-white rounded-sm text-sm font-semibold hover:bg-primary/90">
                    Publish Service
                  </button>
                  <button
                    onClick={() => setShowForm(false)}
                    className={`px-6 py-2.5 rounded-sm text-sm border ${
                      isDark ? 'border-gray-600' : 'border-gray-300'
                    }`}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Services */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold">Your Services</h2>
                <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                  {mockServices.length} services
                </span>
              </div>
              <div className="space-y-3">
                {mockServices.map((service) => (
                  <div
                    key={service.id}
                    className={`flex flex-col sm:flex-row gap-4 rounded-xl border p-4 transition-all hover:-translate-y-0.5 ${
                      isDark
                        ? 'bg-gray-800 border-gray-700'
                        : 'bg-white border-gray-100 shadow-sm'
                    }`}
                  >
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full sm:w-24 h-24 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-bold text-sm">{service.title}</h3>
                          <p className={`text-xs mt-0.5 ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                            {service.category}
                          </p>
                        </div>
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                            service.status === 'active'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-gray-100 text-gray-500'
                          }`}
                        >
                          {service.status === 'active' ? 'Active' : 'Paused'}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 mt-2">
                        <span className="text-sm font-bold text-primary">
                          ₦{service.price.toLocaleString()}{' '}
                          <span className="text-[10px] font-normal text-muted">
                            /{service.priceUnit}
                          </span>
                        </span>
                        <span className="flex items-center gap-1 text-xs text-amber-600">
                          <Star className="h-3 w-3 fill-amber-400" /> {service.rating}
                          <span className={`text-[10px] ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                            ({service.reviews})
                          </span>
                        </span>
                        <span className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                          {service.completed} completed
                        </span>
                      </div>
                    </div>
                    <div className="flex sm:flex-col items-center gap-2">
                      <button className="p-2 rounded-lg hover:bg-primary/10 text-primary transition-colors">
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button className="p-2 rounded-lg hover:bg-red-50 text-red-500 transition-colors">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Bookings */}
            <div>
              <h2 className="text-lg font-bold mb-4">Upcoming Bookings</h2>
              <div className="space-y-3">
                {mockBookings
                  .filter((b) => b.status === 'upcoming')
                  .map((booking) => (
                    <div
                      key={booking.id}
                      className={`rounded-xl border p-4 transition-all hover:-translate-y-0.5 ${
                        isDark
                          ? 'bg-gray-800 border-gray-700'
                          : 'bg-white border-gray-100 shadow-sm'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-sm font-semibold">{booking.client}</h3>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 font-medium">
                          Upcoming
                        </span>
                      </div>
                      <p className="text-xs text-primary font-medium mb-1">{booking.service}</p>
                      <div className={`flex items-center gap-3 text-[11px] ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(booking.date).toLocaleDateString('en-NG', {
                            month: 'short',
                            day: 'numeric',
                          })}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {booking.time}
                        </span>
                      </div>
                      <div className={`flex items-center gap-1 mt-1 text-[11px] ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                        <MapPin className="h-3 w-3" /> {booking.location}
                      </div>
                      <div className="mt-2 pt-2 border-t border-dashed flex items-center justify-between" style={{ borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)' }}>
                        <span className="text-sm font-bold text-primary">₦{booking.amount.toLocaleString()}</span>
                        <div className="flex gap-2">
                          <button className="text-[10px] px-2.5 py-1 bg-primary text-white rounded-sm font-medium hover:bg-primary/90">
                            Accept
                          </button>
                          <button className={`text-[10px] px-2.5 py-1 border rounded-sm font-medium ${
                            isDark ? 'border-gray-600' : 'border-gray-300'
                          }`}>
                            Decline
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Recent Completions */}
            <div>
              <h2 className="text-lg font-bold mb-4">Recent Completions</h2>
              <div className="space-y-2">
                {mockBookings
                  .filter((b) => b.status === 'completed')
                  .map((booking) => (
                    <div
                      key={booking.id}
                      className={`flex items-center justify-between rounded-xl border p-3 ${
                        isDark
                          ? 'bg-gray-800 border-gray-700'
                          : 'bg-white border-gray-100 shadow-sm'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                        <div>
                          <p className="text-xs font-semibold">{booking.client}</p>
                          <p className={`text-[10px] ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                            {booking.service}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-primary">
                        ₦{booking.amount.toLocaleString()}
                      </span>
                    </div>
                  ))}
              </div>
            </div>

            {/* Profile Summary */}
            <div
              className={`rounded-xl border p-5 ${
                isDark
                  ? 'bg-gradient-to-br from-gray-800 to-gray-800/50 border-gray-700'
                  : 'bg-gradient-to-br from-green-50 to-cream border-green-100'
              }`}
            >
              <h3 className="font-bold text-sm mb-3">Profile Summary</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs">
                  <Mail className={`h-3.5 w-3.5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                  <span className={isDark ? 'text-gray-400' : 'text-muted'}>{user?.email}</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <MapPin className={`h-3.5 w-3.5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                  <span className={isDark ? 'text-gray-400' : 'text-muted'}>Lagos, Nigeria</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <Phone className={`h-3.5 w-3.5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                  <span className={isDark ? 'text-gray-400' : 'text-muted'}>+234 801 234 5678</span>
                </div>
              </div>
              <button className="mt-3 text-xs text-primary font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                Edit Profile <TrendingUp className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
