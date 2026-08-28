import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useFavoritesStore } from '../store/favoritesStore';
import { useAllListings } from '../store/listingsStore';
import { useThemeStore } from '../store/themeStore';
import PropertyCard from '../components/PropertyCard';

export default function Favorites() {
  const { isDark } = useThemeStore();
  const ids = useFavoritesStore((s) => s.ids);
  const listings = useAllListings();
  const saved = listings.filter((p) => ids.includes(p.id));

  return (
    <div className={`min-h-screen font-manrope ${isDark ? 'bg-gray-900 text-white' : 'bg-gray-50 text-ink'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-2xl font-semibold mb-1">Saved properties</h1>
        <p className={`text-sm mb-8 ${isDark ? 'text-gray-400' : 'text-muted'}`}>
          {saved.length} {saved.length === 1 ? 'property' : 'properties'} saved
        </p>

        {saved.length === 0 ? (
          <div className={`rounded-2xl border border-dashed py-20 text-center ${isDark ? 'border-gray-700' : 'border-gray-300'}`}>
            <Heart className={`mx-auto h-10 w-10 mb-4 ${isDark ? 'text-gray-600' : 'text-gray-300'}`} />
            <h2 className="text-lg font-medium mb-2">No saved properties yet</h2>
            <p className={`text-sm mb-6 ${isDark ? 'text-gray-400' : 'text-muted'}`}>
              Tap the heart on any listing to save it here.
            </p>
            <Link
              to="/listings"
              className="inline-flex items-center px-6 py-2.5 text-sm bg-primary text-white rounded-sm hover:bg-primary/90 transition-colors"
            >
              Browse listings
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {saved.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
