import { Link } from 'react-router-dom';
import { Bed, Bath, Square, MapPin, Heart, BadgeCheck } from 'lucide-react';
import { Property } from '../types';
import { formatPrice } from '../utils/format';
import { useFavoritesStore } from '../store/favoritesStore';
import { useThemeStore } from '../store/themeStore';

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const favorite = useFavoritesStore((s) => s.ids.includes(property.id));
  const toggle = useFavoritesStore((s) => s.toggle);
  const { isDark } = useThemeStore();

  return (
    <Link to={`/listings/${property.id}`} className="group">
      <div className={`rounded-md overflow-hidden transition-all duration-300 transform hover:-translate-y-1 ${
        isDark
          ? 'bg-gray-800 border border-gray-700 hover:border-gray-600'
          : 'bg-white border border-line hover:shadow-lg'
      }`}>
        <div className="relative">
          <img
            src={property.images[0]}
            alt={property.title}
            className="w-full h-56 object-cover"
          />
          <button
            onClick={(e) => {
              e.preventDefault();
              toggle(property.id);
            }}
            aria-label={favorite ? 'Remove from favorites' : 'Save to favorites'}
            className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md hover:bg-red-50 transition-colors"
          >
            <Heart
              className={`h-4 w-4 ${favorite ? 'fill-red-500 text-red-500' : 'text-gray-500'}`}
            />
          </button>
          <div className="absolute bottom-4 left-4 flex items-center gap-2">
            <span className="bg-green-dark text-white px-3 py-1 rounded-sm text-[11px] font-medium capitalize">
              For {property.listingType}
            </span>
            <span className="bg-white/90 text-primary px-3 py-1 rounded-sm text-[11px] font-medium">
              {property.type}
            </span>
          </div>
        </div>
        <div className="p-4">
          <div className="flex justify-between items-start mb-2">
            <div className="min-w-0">
              <h3 className={`text-sm font-semibold group-hover:text-primary transition-colors truncate flex items-center gap-1 ${
                isDark ? 'text-white' : 'text-ink'
              }`}>
                {property.title}
                {property.verified && (
                  <BadgeCheck className="h-4 w-4 text-primary shrink-0" aria-label="Verified" />
                )}
              </h3>
              <div className={`flex items-center mt-1 ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                <MapPin className="h-3 w-3 mr-1 shrink-0" />
                <span className="text-[11px] truncate">{property.address}</span>
              </div>
            </div>
          </div>
          <p className="text-sm font-bold text-primary mb-3">
            {formatPrice(property.price, property.listingType)}
          </p>
          <div className={`flex items-center space-x-5 ${isDark ? 'text-gray-400' : 'text-muted'}`}>
            <div className="flex items-center space-x-1">
              <Bed className="h-3.5 w-3.5" />
              <span className="text-[11px]">{property.bedrooms} Beds</span>
            </div>
            <div className="flex items-center space-x-1">
              <Bath className="h-3.5 w-3.5" />
              <span className="text-[11px]">{property.bathrooms} Baths</span>
            </div>
            <div className="flex items-center space-x-1">
              <Square className="h-3.5 w-3.5" />
              <span className="text-[11px]">{property.sqft} sqft</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
