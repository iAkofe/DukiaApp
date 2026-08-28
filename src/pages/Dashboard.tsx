import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Trash2,
  BadgeCheck,
  Home as HomeIcon,
  X,
  BarChart3,
  MessageSquare,

  TrendingUp,
  Bell,
  MapPin,
  Bed,
  Bath,
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useListingsStore } from '../store/listingsStore';
import { useThemeStore } from '../store/themeStore';
import { formatPrice } from '../utils/format';
import { NIGERIAN_CITIES, PROPERTY_TYPES, ListingType, NigerianCity } from '../types';

const EMPTY_FORM = {
  title: '',
  address: '',
  city: 'Lagos' as NigerianCity,
  listingType: 'rent' as ListingType,
  price: '',
  bedrooms: '',
  bathrooms: '',
  sqft: '',
  type: 'Apartment',
  amenities: '',
  description: '',
  image: '',
};

// Mock inquiries for demo
const mockInquiries = [
  {
    id: 1,
    from: 'Chidinma A.',
    property: 'Modern 2-Bedroom in Lekki',
    message: 'Is the apartment still available? Can I schedule an inspection?',
    date: '2026-08-25',
    status: 'new' as const,
  },
  {
    id: 2,
    from: 'Tunde Farah',
    property: 'Luxury Duplex in Ikoyi',
    message: 'What is the annual rent? Is negotiation possible?',
    date: '2026-08-23',
    status: 'replied' as const,
  },
  {
    id: 3,
    from: 'Amina Yusuf',
    property: 'Modern 2-Bedroom in Lekki',
    message: 'Can I move in by September 1st?',
    date: '2026-08-20',
    status: 'viewed' as const,
  },
];

export default function LandlordDashboard() {
  const { isDark } = useThemeStore();
  const user = useAuthStore((s) => s.user);
  const { userListings, addListing, removeListing } = useListingsStore();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');

  const myListings = userListings.filter((l) => l.ownerId === user?.id);

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setError('');
    setShowForm(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.title.trim() || !form.address.trim() || !form.price) {
      setError('Title, address and price are required.');
      return;
    }
    const price = Number(form.price);
    if (Number.isNaN(price) || price <= 0) {
      setError('Please enter a valid price in Naira.');
      return;
    }
    addListing({
      title: form.title.trim(),
      address: form.address.trim(),
      city: form.city,
      listingType: form.listingType,
      price,
      currency: 'NGN',
      bedrooms: Number(form.bedrooms) || 0,
      bathrooms: Number(form.bathrooms) || 0,
      sqft: Number(form.sqft) || 0,
      type: form.type,
      amenities: form.amenities
        .split(',')
        .map((a) => a.trim())
        .filter(Boolean),
      description: form.description.trim(),
      videoUrl: '',
      modelUrl: '',
      location: { lat: 6.5244, lng: 3.3792 },
      images: [
        form.image.trim() ||
          'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop',
      ],
      verified: false,
      ownerId: user?.id,
    });
    resetForm();
  };

  const inputClass = `w-full px-4 py-2.5 border rounded-sm focus:outline-none focus:border-primary ${
    isDark ? 'border-gray-700 bg-gray-700 text-white' : 'border-gray-300 bg-white'
  }`;

  const stats = [
    {
      icon: HomeIcon,
      label: 'Total Listings',
      value: myListings.length,
      color: 'text-primary',
      bg: isDark ? 'bg-primary/10' : 'bg-green-50',
    },
    {
      icon: BarChart3,
      label: 'For Rent',
      value: myListings.filter((l) => l.listingType === 'rent').length,
      color: 'text-blue-500',
      bg: isDark ? 'bg-blue-500/10' : 'bg-blue-50',
    },
    {
      icon: TrendingUp,
      label: 'For Sale',
      value: myListings.filter((l) => l.listingType === 'sale').length,
      color: 'text-amber-500',
      bg: isDark ? 'bg-amber-500/10' : 'bg-amber-50',
    },
    {
      icon: MessageSquare,
      label: 'Inquiries',
      value: mockInquiries.length,
      color: 'text-pink-500',
      bg: isDark ? 'bg-pink-500/10' : 'bg-pink-50',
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
              Manage your property listings and inquiries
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
                2
              </span>
            </button>
            <button
              onClick={() => setShowForm(!showForm)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-sm hover:bg-primary/90 transition-colors text-sm font-semibold"
            >
              {showForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              {showForm ? 'Cancel' : 'Add Listing'}
            </button>
          </div>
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
            {/* Create form */}
            {showForm && (
              <form
                onSubmit={handleSubmit}
                className={`rounded-xl border p-6 ${
                  isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100 shadow-sm'
                }`}
              >
                <h2 className="text-lg font-bold mb-4">New Listing</h2>
                {error && (
                  <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-sm text-sm text-red-700">
                    {error}
                  </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-xs mb-1">Title</label>
                    <input
                      className={inputClass}
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                      placeholder="e.g. Modern 2-Bedroom Apartment in Lekki"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs mb-1">Address</label>
                    <input
                      className={inputClass}
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      placeholder="Street, area"
                    />
                  </div>
                  <div>
                    <label className="block text-xs mb-1">City</label>
                    <select
                      className={inputClass}
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value as NigerianCity })}
                    >
                      {NIGERIAN_CITIES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs mb-1">Listing type</label>
                    <select
                      className={inputClass}
                      value={form.listingType}
                      onChange={(e) => setForm({ ...form, listingType: e.target.value as ListingType })}
                    >
                      <option value="rent">For Rent</option>
                      <option value="sale">For Sale</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs mb-1">
                      Price (₦{form.listingType === 'rent' ? ' / year' : ''})
                    </label>
                    <input
                      type="number"
                      className={inputClass}
                      value={form.price}
                      onChange={(e) => setForm({ ...form, price: e.target.value })}
                      placeholder="e.g. 4500000"
                    />
                  </div>
                  <div>
                    <label className="block text-xs mb-1">Property type</label>
                    <select
                      className={inputClass}
                      value={form.type}
                      onChange={(e) => setForm({ ...form, type: e.target.value })}
                    >
                      {PROPERTY_TYPES.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs mb-1">Bedrooms</label>
                    <input type="number" className={inputClass} value={form.bedrooms} onChange={(e) => setForm({ ...form, bedrooms: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-xs mb-1">Bathrooms</label>
                    <input type="number" className={inputClass} value={form.bathrooms} onChange={(e) => setForm({ ...form, bathrooms: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-xs mb-1">Size (sqft)</label>
                    <input type="number" className={inputClass} value={form.sqft} onChange={(e) => setForm({ ...form, sqft: e.target.value })} />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs mb-1">Image URL</label>
                    <input className={inputClass} value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="https://…" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs mb-1">Amenities (comma separated)</label>
                    <input className={inputClass} value={form.amenities} onChange={(e) => setForm({ ...form, amenities: e.target.value })} placeholder="24/7 Power, Borehole Water, Parking" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs mb-1">Description</label>
                    <textarea
                      rows={3}
                      className={`${inputClass} resize-none`}
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                    />
                  </div>
                </div>
                <div className="flex gap-3 mt-5">
                  <button type="submit" className="px-6 py-2.5 bg-primary text-white rounded-sm hover:bg-primary/90 text-sm font-semibold">
                    Publish Listing
                  </button>
                  <button type="button" onClick={resetForm} className={`px-6 py-2.5 rounded-sm text-sm border ${isDark ? 'border-gray-600' : 'border-gray-300'}`}>
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {/* Listings */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold">Your Listings</h2>
                <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                  {myListings.length} listings
                </span>
              </div>

              {myListings.length === 0 ? (
                <div
                  className={`rounded-xl border border-dashed p-12 text-center ${
                    isDark ? 'border-gray-700' : 'border-gray-200'
                  }`}
                >
                  <HomeIcon className={`mx-auto h-10 w-10 mb-4 ${isDark ? 'text-gray-600' : 'text-gray-300'}`} />
                  <p className="font-bold mb-1">No listings yet</p>
                  <p className={`text-sm mb-4 ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                    Click "Add Listing" to publish your first property.
                  </p>
                  <button
                    onClick={() => setShowForm(true)}
                    className="inline-flex items-center gap-2 px-5 py-2 bg-primary text-white rounded-sm text-sm font-semibold hover:bg-primary/90"
                  >
                    <Plus className="h-4 w-4" /> Add Your First Listing
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {myListings.map((l) => (
                    <div
                      key={l.id}
                      className={`flex flex-col sm:flex-row gap-4 rounded-xl border p-4 transition-all hover:-translate-y-0.5 ${
                        isDark
                          ? 'bg-gray-800 border-gray-700'
                          : 'bg-white border-gray-100 shadow-sm'
                      }`}
                    >
                      <Link to={`/listings/${l.id}`} className="shrink-0">
                        <img src={l.images[0]} alt="" className="w-full sm:w-24 h-24 rounded-lg object-cover hover:opacity-90 transition-opacity" />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <Link to={`/listings/${l.id}`} className="hover:text-primary transition-colors">
                            <h3 className="font-bold text-sm line-clamp-1">{l.title}</h3>
                          </Link>
                          {l.verified ? (
                            <span className="inline-flex items-center gap-1 text-green-600 text-[10px] font-medium whitespace-nowrap">
                              <BadgeCheck className="h-3.5 w-3.5" /> Verified
                            </span>
                          ) : (
                            <span className="text-[10px] text-amber-600 font-medium whitespace-nowrap">Pending Review</span>
                          )}
                        </div>
                        <p className={`text-xs flex items-center gap-1 mt-0.5 ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                          <MapPin className="h-3 w-3" /> {l.city}
                        </p>
                        <div className="flex flex-wrap items-center gap-3 mt-2">
                          <span className="text-sm font-bold text-primary">
                            {formatPrice(l.price, l.listingType)}
                          </span>
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                            l.listingType === 'rent'
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-amber-100 text-amber-700'
                          }`}>
                            For {l.listingType}
                          </span>
                          <div className={`flex items-center gap-2 text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                            <span className="flex items-center gap-0.5"><Bed className="h-3 w-3" />{l.bedrooms}</span>
                            <span className="flex items-center gap-0.5"><Bath className="h-3 w-3" />{l.bathrooms}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex sm:flex-col items-center gap-2">
                        <button
                          onClick={() => removeListing(l.id)}
                          aria-label="Delete listing"
                          className="p-2 rounded-lg hover:bg-red-50 text-red-500 transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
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
                      <h3 className="text-sm font-semibold">{inquiry.from}</h3>
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                          inquiry.status === 'new'
                            ? 'bg-blue-100 text-blue-700'
                            : inquiry.status === 'replied'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        {inquiry.status === 'new' ? 'New' : inquiry.status === 'replied' ? 'Replied' : 'Viewed'}
                      </span>
                    </div>
                    <p className="text-xs text-primary font-medium mb-1">{inquiry.property}</p>
                    <p className={`text-xs line-clamp-2 ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                      {inquiry.message}
                    </p>
                    <div className="flex items-center gap-2 mt-3">
                      <button className="text-[10px] px-3 py-1 bg-primary text-white rounded-sm font-medium hover:bg-primary/90">
                        Reply
                      </button>
                      <span className={`text-[10px] ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                        {new Date(inquiry.date).toLocaleDateString('en-NG', { month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Performance Tips */}
            <div
              className={`rounded-xl border p-5 ${
                isDark
                  ? 'bg-gradient-to-br from-gray-800 to-gray-800/50 border-gray-700'
                  : 'bg-gradient-to-br from-green-50 to-cream border-green-100'
              }`}
            >
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="h-5 w-5 text-primary" />
                <h3 className="font-bold text-sm">Listing Tips</h3>
              </div>
              <ul className="space-y-2">
                <li className={`text-xs flex items-start gap-2 ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                  <span className="text-primary mt-0.5">•</span>
                  Add high-quality photos to get 3x more views
                </li>
                <li className={`text-xs flex items-start gap-2 ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                  <span className="text-primary mt-0.5">•</span>
                  Respond to inquiries within 24 hours
                </li>
                <li className={`text-xs flex items-start gap-2 ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                  <span className="text-primary mt-0.5">•</span>
                  Get verified to build trust with potential tenants
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
