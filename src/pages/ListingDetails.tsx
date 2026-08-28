import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Bed, Bath, Square, MapPin, Heart, Share2, MessageCircle,
  CheckCircle2, Video, Box, Check, ZoomIn, RotateCcw, Move,
} from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { useAllListings } from '../store/listingsStore';
import { useFavoritesStore } from '../store/favoritesStore';
import { useThemeStore } from '../store/themeStore';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { formatNaira, priceSuffix } from '../utils/format';

/* ── Animation Helper ───────────────────────────────────────── */

function AnimatedSection({ children, className = '', delay = 0, from = 'up' }: { children: React.ReactNode; className?: string; delay?: number; from?: 'up' | 'left' | 'right' | 'scale' }) {
  const { ref, isVisible } = useScrollAnimation();
  const fromClass = from === 'left' ? 'from-left' : from === 'right' ? 'from-right' : from === 'scale' ? 'scale-in' : '';
  return (
    <div
      ref={ref}
      className={`${className} animate-on-scroll ${fromClass} ${isVisible ? 'animate-in' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ── 3D Room Scene ───────────────────────────────────────────── */

function RoomScene() {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 8, 5]} intensity={0.8} castShadow />
      <pointLight position={[-3, 4, 0]} intensity={0.3} color="#ffe4c4" />
      <Environment preset="apartment" />

      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color="#e8dcc8" roughness={0.6} />
      </mesh>

      {/* Back wall */}
      <mesh position={[0, 2.5, -4]} receiveShadow>
        <boxGeometry args={[12, 5, 0.15]} />
        <meshStandardMaterial color="#f5f0e8" roughness={0.9} />
      </mesh>

      {/* Left wall */}
      <mesh position={[-6, 2.5, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[8, 5, 0.15]} />
        <meshStandardMaterial color="#ede6da" roughness={0.9} />
      </mesh>

      {/* Right wall */}
      <mesh position={[6, 2.5, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[8, 5, 0.15]} />
        <meshStandardMaterial color="#ede6da" roughness={0.9} />
      </mesh>

      {/* Window on back wall */}
      <mesh position={[2.5, 3, -3.9]}>
        <boxGeometry args={[2.5, 2, 0.05]} />
        <meshStandardMaterial color="#d4e8f0" transparent opacity={0.5} />
      </mesh>
      {/* Window frame */}
      <mesh position={[2.5, 3, -3.88]}>
        <boxGeometry args={[2.6, 0.06, 0.02]} />
        <meshStandardMaterial color="#8b7355" />
      </mesh>
      <mesh position={[2.5, 3, -3.88]}>
        <boxGeometry args={[0.06, 2.1, 0.02]} />
        <meshStandardMaterial color="#8b7355" />
      </mesh>

      {/* Sofa */}
      <group position={[-2, 0.45, -2]}>
        {/* Seat */}
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[3, 0.5, 1.2]} />
          <meshStandardMaterial color="#1F4D41" roughness={0.8} />
        </mesh>
        {/* Backrest */}
        <mesh position={[0, 0.5, -0.5]} castShadow>
          <boxGeometry args={[3, 0.6, 0.3]} />
          <meshStandardMaterial color="#1a4237" roughness={0.8} />
        </mesh>
        {/* Left arm */}
        <mesh position={[-1.4, 0.35, 0]} castShadow>
          <boxGeometry args={[0.2, 0.7, 1.2]} />
          <meshStandardMaterial color="#1a4237" roughness={0.8} />
        </mesh>
        {/* Right arm */}
        <mesh position={[1.4, 0.35, 0]} castShadow>
          <boxGeometry args={[0.2, 0.7, 1.2]} />
          <meshStandardMaterial color="#1a4237" roughness={0.8} />
        </mesh>
        {/* Cushions */}
        <mesh position={[-0.7, 0.35, 0.1]} castShadow>
          <boxGeometry args={[1.1, 0.15, 0.9]} />
          <meshStandardMaterial color="#2E6B5B" roughness={0.9} />
        </mesh>
        <mesh position={[0.7, 0.35, 0.1]} castShadow>
          <boxGeometry args={[1.1, 0.15, 0.9]} />
          <meshStandardMaterial color="#2E6B5B" roughness={0.9} />
        </mesh>
      </group>

      {/* Coffee table */}
      <group position={[0, 0.25, 0]}>
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[1.8, 0.08, 0.8]} />
          <meshStandardMaterial color="#8b7355" roughness={0.4} />
        </mesh>
        <mesh position={[-0.75, -0.2, 0]} castShadow>
          <boxGeometry args={[0.08, 0.4, 0.08]} />
          <meshStandardMaterial color="#6b5535" roughness={0.5} />
        </mesh>
        <mesh position={[0.75, -0.2, 0]} castShadow>
          <boxGeometry args={[0.08, 0.4, 0.08]} />
          <meshStandardMaterial color="#6b5535" roughness={0.5} />
        </mesh>
        {/* Book on table */}
        <mesh position={[0.3, 0.08, 0.1]} castShadow>
          <boxGeometry args={[0.3, 0.06, 0.2]} />
          <meshStandardMaterial color="#E0A82E" roughness={0.7} />
        </mesh>
      </group>

      {/* TV unit on left wall */}
      <group position={[-5.85, 1.2, 0]}>
        {/* TV stand */}
        <mesh position={[0.3, 0, 0]} castShadow>
          <boxGeometry args={[0.8, 0.5, 2.5]} />
          <meshStandardMaterial color="#f5f0e8" roughness={0.8} />
        </mesh>
        {/* TV */}
        <mesh position={[0.3, 1, 0]} castShadow>
          <boxGeometry args={[0.08, 1.2, 2]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.3} />
        </mesh>
        {/* TV screen */}
        <mesh position={[0.26, 1, 0]}>
          <boxGeometry args={[0.01, 1.1, 1.9]} />
          <meshStandardMaterial color="#2a2a2a" emissive="#111111" emissiveIntensity={0.1} />
        </mesh>
      </group>

      {/* Rug */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
        <planeGeometry args={[4, 3]} />
        <meshStandardMaterial color="#d4c4a8" roughness={1} />
      </mesh>

      {/* Plant */}
      <group position={[4, 0, -3]}>
        {/* Pot */}
        <mesh position={[0, 0.3, 0]} castShadow>
          <cylinderGeometry args={[0.25, 0.2, 0.6, 16]} />
          <meshStandardMaterial color="#c4956a" roughness={0.8} />
        </mesh>
        {/* Leaves */}
        <mesh position={[0, 0.9, 0]} castShadow>
          <sphereGeometry args={[0.4, 16, 16]} />
          <meshStandardMaterial color="#2d5a27" roughness={0.9} />
        </mesh>
        <mesh position={[0.15, 1.1, 0.1]} castShadow>
          <sphereGeometry args={[0.25, 12, 12]} />
          <meshStandardMaterial color="#3a7a32" roughness={0.9} />
        </mesh>
        <mesh position={[-0.15, 1.15, -0.1]} castShadow>
          <sphereGeometry args={[0.22, 12, 12]} />
          <meshStandardMaterial color="#4a8a42" roughness={0.9} />
        </mesh>
      </group>

      {/* Ceiling light */}
      <mesh position={[0, 4.9, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 0.1, 16]} />
        <meshStandardMaterial color="#f5f0e8" />
      </mesh>
      <mesh position={[0, 4.7, 0]}>
        <cylinderGeometry args={[0.02, 0.15, 0.3, 8]} />
        <meshStandardMaterial color="#8b7355" />
      </mesh>

      <OrbitControls
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        minDistance={3}
        maxDistance={10}
        maxPolarAngle={Math.PI / 2.1}
        target={[0, 1.5, 0]}
      />
    </>
  );
}

/* ── Main Component ──────────────────────────────────────────── */

export default function ListingDetails() {
  const { id } = useParams<{ id: string }>();
  const properties = useAllListings();
  const property = properties.find((p) => p.id === parseInt(id || '1'));
  const { isDark } = useThemeStore();

  const favorited = useFavoritesStore((s) => s.ids.includes(property?.id ?? -1));
  const toggleFavorite = useFavoritesStore((s) => s.toggle);
  const [activeTab, setActiveTab] = useState<'video' | '3d'>('video');
  const [activeImage, setActiveImage] = useState(0);
  const [shared, setShared] = useState(false);

  // Contact form
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!property) {
    return (
      <div className={`min-h-screen flex items-center justify-center font-manrope ${
        isDark ? 'bg-gray-900 text-white' : 'bg-white text-ink'
      }`}>
        <div className="text-center">
          <p className="text-sm mb-4">Property not found.</p>
          <Link to="/listings" className="text-xs text-primary font-medium hover:underline">
            Back to listings
          </Link>
        </div>
      </div>
    );
  }

  const images = property.images.length ? property.images : [''];

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: property.title, url });
      } else {
        await navigator.clipboard.writeText(url);
        setShared(true);
        window.setTimeout(() => setShared(false), 2000);
      }
    } catch {
      /* user dismissed the share sheet */
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setFormError('Please fill in all fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    setSubmitted(true);
  };

  const contactLabel = property.listingType === 'sale' ? 'Contact Seller' : 'Contact Landlord';

  return (
    <div className={`font-manrope min-h-screen ${isDark ? 'bg-gray-900 text-white' : 'bg-white text-ink'}`}>
      {/* Media Section */}
      <div className={`border-b ${isDark ? 'border-gray-800' : 'border-line'}`}>
        <div className="container mx-auto px-[5vw] py-8">
          {/* Tab Navigation */}
          <AnimatedSection className="flex gap-3 mb-6">
            <button
              onClick={() => setActiveTab('video')}
              className={`px-5 py-2 text-xs font-medium rounded-sm transition-all duration-300 hover:scale-105 ${
                activeTab === 'video'
                  ? 'bg-green-dark text-white'
                  : isDark
                  ? 'bg-gray-800 text-gray-400 hover:text-white'
                  : 'bg-gray-100 text-muted hover:text-ink'
              }`}
            >
              <div className="flex items-center gap-2">
                <Video className="h-3.5 w-3.5" />
                <span>Video Tour</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('3d')}
              className={`px-5 py-2 text-xs font-medium rounded-sm transition-all duration-300 hover:scale-105 ${
                activeTab === '3d'
                  ? 'bg-green-dark text-white'
                  : isDark
                  ? 'bg-gray-800 text-gray-400 hover:text-white'
                  : 'bg-gray-100 text-muted hover:text-ink'
              }`}
            >
              <div className="flex items-center gap-2">
                <Box className="h-3.5 w-3.5" />
                <span>3D Walkthrough</span>
              </div>
            </button>
          </AnimatedSection>

          {/* Media Viewer */}
          <AnimatedSection from="scale" className={`rounded-md overflow-hidden aspect-video relative ${
            isDark ? 'bg-gray-800' : 'bg-gray-900'
          }`}>
            {activeTab === 'video' ? (
              property.videoUrl ? (
                <video
                  src={property.videoUrl}
                  controls
                  className="w-full h-full object-cover"
                  poster={images[0]}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                  Video tour coming soon
                </div>
              )
            ) : (
              <>
                <Canvas camera={{ position: [6, 4, 6] }} shadows>
                  <RoomScene />
                </Canvas>
                {/* 3D controls hint */}
                <div className="absolute bottom-4 left-4 flex items-center gap-3 bg-black/50 text-white text-[10px] px-3 py-2 rounded-sm backdrop-blur-sm">
                  <span className="flex items-center gap-1"><Move className="h-3 w-3" /> Drag to rotate</span>
                  <span className="flex items-center gap-1"><ZoomIn className="h-3 w-3" /> Scroll to zoom</span>
                  <span className="flex items-center gap-1"><RotateCcw className="h-3 w-3" /> Right-click to pan</span>
                </div>
              </>
            )}
          </AnimatedSection>

          {/* Thumbnail gallery */}
          {images.length > 1 && (
            <AnimatedSection delay={200} className="flex gap-2 mt-4 overflow-x-auto pb-1">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`relative flex-shrink-0 rounded-sm overflow-hidden border-2 transition-all duration-300 hover:scale-105 ${
                    activeImage === idx ? 'border-primary' : 'border-transparent'
                  }`}
                >
                  <img src={img} alt={`${property.title} ${idx + 1}`} className="w-24 h-16 object-cover" />
                </button>
              ))}
            </AnimatedSection>
          )}
        </div>
      </div>

      {/* Property Details */}
      <div className="container mx-auto px-[5vw] py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="flex-1">
            {/* Header */}
            <AnimatedSection className="mb-6">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className={`inline-block px-3 py-1 text-[11px] font-medium rounded-sm ${
                  isDark ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-muted'
                }`}>
                  For {property.listingType === 'sale' ? 'Sale' : 'Rent'}
                </span>
                <span className={`inline-block px-3 py-1 text-[11px] font-medium rounded-sm ${
                  isDark ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-muted'
                }`}>
                  {property.type}
                </span>
                {property.verified && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 text-[11px] font-medium rounded-sm bg-primary/10 text-primary">
                    <CheckCircle2 className="h-3 w-3" />
                    Verified
                  </span>
                )}
              </div>
              <div className="flex justify-between items-start gap-4">
                <h1 className="text-xl lg:text-[1.6rem] font-semibold">{property.title}</h1>
                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={() => toggleFavorite(property.id)}
                    aria-label={favorited ? 'Remove from favorites' : 'Save to favorites'}
                    className={`p-2.5 rounded-sm transition-all duration-300 hover:scale-110 ${
                      isDark
                        ? 'border border-gray-700 hover:bg-gray-800'
                        : 'border border-line hover:bg-gray-50'
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${favorited ? 'fill-red-500 text-red-500' : isDark ? 'text-gray-400' : 'text-muted'}`} />
                  </button>
                  <button
                    onClick={handleShare}
                    aria-label="Share this property"
                    className={`p-2.5 rounded-sm transition-all duration-300 relative hover:scale-110 ${
                      isDark
                        ? 'border border-gray-700 hover:bg-gray-800'
                        : 'border border-line hover:bg-gray-50'
                    }`}
                  >
                    {shared ? (
                      <Check className="h-4 w-4 text-green-600" />
                    ) : (
                      <Share2 className={`h-4 w-4 ${isDark ? 'text-gray-400' : 'text-muted'}`} />
                    )}
                  </button>
                </div>
              </div>
              <div className={`flex items-center mt-2 text-xs ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                <MapPin className="h-3.5 w-3.5 mr-1" />
                <span>{property.address}</span>
              </div>
            </AnimatedSection>

            {/* Price & Stats */}
            <AnimatedSection delay={100} className={`py-5 mb-6 border-t border-b ${isDark ? 'border-gray-800' : 'border-line'}`}>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="text-2xl font-bold text-primary">
                  {formatNaira(property.price)}
                  <span className={`text-xs font-medium ml-1 ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                    {priceSuffix(property.listingType)}
                  </span>
                </div>
                <div className={`flex items-center gap-6 text-xs ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                  <div className="flex items-center gap-1.5 hover:text-primary transition-colors">
                    <Bed className="h-4 w-4" />
                    <span>{property.bedrooms} Beds</span>
                  </div>
                  <div className="flex items-center gap-1.5 hover:text-primary transition-colors">
                    <Bath className="h-4 w-4" />
                    <span>{property.bathrooms} Baths</span>
                  </div>
                  <div className="flex items-center gap-1.5 hover:text-primary transition-colors">
                    <Square className="h-4 w-4" />
                    <span>{property.sqft} sqft</span>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Amenities */}
            <AnimatedSection delay={200} className="mb-8">
              <h2 className="text-sm font-semibold mb-4">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 stagger-children">
                {property.amenities.map((amenity, idx) => (
                  <AnimatedSection key={idx} delay={idx * 50}>
                    <div
                      className={`flex items-center gap-2 px-3 py-2 rounded-sm text-xs hover:shadow-md transition-all duration-300 ${
                        isDark ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'bg-gray-50 text-muted hover:bg-gray-100'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
                      <span>{amenity}</span>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </AnimatedSection>

            {/* Description */}
            <AnimatedSection delay={300} className="mb-8">
              <h2 className="text-sm font-semibold mb-3">Description</h2>
              <p className={`text-xs leading-[1.8] ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                {property.description ||
                  `This beautiful ${property.type.toLowerCase()} in ${property.city} offers the perfect blend of modern comfort and convenience. Located in a prime neighborhood, you'll enjoy easy access to local shops, restaurants, and transport.`}
              </p>
            </AnimatedSection>

            {/* Location map */}
            <AnimatedSection delay={400}>
              <h2 className="text-sm font-semibold mb-3">Location</h2>
              <div className={`rounded-md overflow-hidden border ${isDark ? 'border-gray-700' : 'border-line'} aspect-video`}>
                <iframe
                  title={`Map showing ${property.title}`}
                  className="w-full h-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=${property.location.lng - 0.01}%2C${property.location.lat - 0.01}%2C${property.location.lng + 0.01}%2C${property.location.lat + 0.01}&layer=mapnik&marker=${property.location.lat}%2C${property.location.lng}`}
                />
              </div>
              <a
                href={`https://www.openstreetmap.org/?mlat=${property.location.lat}&mlon=${property.location.lng}#map=15/${property.location.lat}/${property.location.lng}`}
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-3 text-[11px] text-primary font-medium hover:underline transition-colors"
              >
                View larger map
              </a>
            </AnimatedSection>
          </div>

          {/* Sidebar */}
          <AnimatedSection from="right" delay={200} className="lg:w-80">
            <div className={`rounded-md p-6 sticky top-24 transition-shadow duration-300 hover:shadow-lg ${
              isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-line'
            }`}>
              {submitted ? (
                <div className="text-center py-6">
                  <div className="w-10 h-10 bg-green-dark rounded-full flex items-center justify-center mx-auto mb-4 animate-scale-in">
                    <Check className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="text-sm font-semibold mb-2">Message sent</h3>
                  <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                    Thanks {form.name.split(' ')[0]}, the {property.listingType === 'sale' ? 'seller' : 'landlord'} will
                    get back to you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit}>
                  <h3 className="text-sm font-semibold mb-4">Interested in this property?</h3>
                  {formError && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-sm text-[11px] text-red-700">
                      {formError}
                    </div>
                  )}
                  <div className="space-y-3 mb-5">
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your Name"
                      className={`w-full px-3 py-2.5 text-xs rounded-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300 ${
                        isDark
                          ? 'bg-gray-700 border border-gray-600 text-white placeholder-gray-400 hover:border-gray-500'
                          : 'bg-white border border-line text-ink placeholder-muted hover:border-gray-300'
                      }`}
                    />
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="Your Email"
                      className={`w-full px-3 py-2.5 text-xs rounded-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300 ${
                        isDark
                          ? 'bg-gray-700 border border-gray-600 text-white placeholder-gray-400 hover:border-gray-500'
                          : 'bg-white border border-line text-ink placeholder-muted hover:border-gray-300'
                      }`}
                    />
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us a bit about yourself..."
                      rows={4}
                      className={`w-full px-3 py-2.5 text-xs rounded-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none transition-all duration-300 ${
                        isDark
                          ? 'bg-gray-700 border border-gray-600 text-white placeholder-gray-400 hover:border-gray-500'
                          : 'bg-white border border-line text-ink placeholder-muted hover:border-gray-300'
                      }`}
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-green-dark hover:bg-primary text-white py-2.5 rounded-sm text-xs font-medium transition-all duration-300 flex items-center justify-center gap-2 hover:gap-3"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{contactLabel}</span>
                  </button>
                </form>
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
}
