import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Search, SlidersHorizontal } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import { useAllListings } from '../store/listingsStore';
import { useThemeStore } from '../store/themeStore';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { NIGERIAN_CITIES, PROPERTY_TYPES, ListingType } from '../types';

type SortKey = 'newest' | 'price-asc' | 'price-desc';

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

export default function Listings() {
  const { isDark } = useThemeStore();
  const [showFilters, setShowFilters] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const allListings = useAllListings();

  // Filter state — listingType is seeded from the URL (?type=rent|sale).
  const initialType = (searchParams.get('type') as ListingType | null) ?? 'all';
  const [listingType, setListingType] = useState<ListingType | 'all'>(initialType);
  const [query, setQuery] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [bedrooms, setBedrooms] = useState<string>('Any');
  const [city, setCity] = useState<string>('All');
  const [types, setTypes] = useState<string[]>([]);
  const [sort, setSort] = useState<SortKey>('newest');

  const toggleType = (t: string) =>
    setTypes((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));

  const setTypeTab = (t: ListingType | 'all') => {
    setListingType(t);
    if (t === 'all') searchParams.delete('type');
    else searchParams.set('type', t);
    setSearchParams(searchParams, { replace: true });
  };

  const results = useMemo(() => {
    const min = minPrice ? Number(minPrice) : 0;
    const max = maxPrice ? Number(maxPrice) : Infinity;
    const q = query.trim().toLowerCase();

    const filtered = allListings.filter((p) => {
      if (listingType !== 'all' && p.listingType !== listingType) return false;
      if (p.price < min || p.price > max) return false;
      if (city !== 'All' && p.city !== city) return false;
      if (types.length && !types.includes(p.type)) return false;
      if (bedrooms !== 'Any') {
        const want = parseInt(bedrooms, 10);
        if (bedrooms === '4+' ? p.bedrooms < 4 : p.bedrooms !== want) return false;
      }
      if (q && !`${p.title} ${p.address} ${p.city}`.toLowerCase().includes(q)) return false;
      return true;
    });

    const sorted = [...filtered];
    if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else sorted.sort((a, b) => (b.createdAt ?? '').localeCompare(a.createdAt ?? ''));
    return sorted;
  }, [allListings, listingType, minPrice, maxPrice, bedrooms, city, types, query, sort]);

  const resetFilters = () => {
    setMinPrice('');
    setMaxPrice('');
    setBedrooms('Any');
    setCity('All');
    setTypes([]);
    setQuery('');
  };

  return (
    <div className={`font-manrope min-h-screen ${isDark ? 'bg-gray-900 text-white' : 'bg-white text-ink'}`}>
      <div className="container mx-auto px-[5vw] py-10">
        {/* Rent / Sale / All tabs + search */}
        <AnimatedSection className="flex flex-col md:flex-row md:items-center gap-4 mb-8">
          <div className={`inline-flex rounded-sm p-1 ${isDark ? 'bg-gray-800' : 'bg-white border border-line'}`}>
            {(['all', 'rent', 'sale'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTypeTab(t)}
                className={`px-5 py-2 rounded-sm text-xs font-medium capitalize transition-all duration-300 ${
                  listingType === t
                    ? 'bg-green-dark text-white'
                    : isDark
                    ? 'text-gray-400 hover:text-white'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {t === 'all' ? 'All' : `For ${t}`}
              </button>
            ))}
          </div>
          <div className="relative flex-1">
            <Search className={`absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 ${isDark ? 'text-gray-500' : 'text-muted'}`} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, address or city…"
              className={`w-full pl-10 pr-4 py-2.5 text-xs rounded-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300 ${
                isDark
                  ? 'bg-gray-800 border border-gray-700 text-white placeholder-gray-500 hover:border-gray-600'
                  : 'bg-white border border-line text-ink placeholder-muted hover:border-gray-300'
              }`}
            />
          </div>
        </AnimatedSection>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <AnimatedSection from="left" className={`lg:w-72 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className={`rounded-md p-6 sticky top-24 transition-shadow duration-300 hover:shadow-lg ${
              isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-line'
            }`}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-semibold flex items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4" /> Filters
                </h3>
                <button onClick={resetFilters} className="text-xs text-primary hover:underline transition-colors">
                  Reset
                </button>
              </div>

              <div className="space-y-6">
                {/* Price Range */}
                <div>
                  <label className={`block text-xs font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-ink'}`}>
                    Price Range (₦)
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="number"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      placeholder="Min"
                      className={`w-full px-3 py-2 text-xs rounded-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300 ${
                        isDark
                          ? 'bg-gray-700 border border-gray-600 text-white placeholder-gray-400 hover:border-gray-500'
                          : 'bg-white border border-line text-ink placeholder-muted hover:border-gray-300'
                      }`}
                    />
                    <input
                      type="number"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      placeholder="Max"
                      className={`w-full px-3 py-2 text-xs rounded-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300 ${
                        isDark
                          ? 'bg-gray-700 border border-gray-600 text-white placeholder-gray-400 hover:border-gray-500'
                          : 'bg-white border border-line text-ink placeholder-muted hover:border-gray-300'
                      }`}
                    />
                  </div>
                </div>

                {/* City */}
                <div>
                  <label className={`block text-xs font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-ink'}`}>
                    City
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className={`w-full px-3 py-2 text-xs rounded-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300 ${
                      isDark
                        ? 'bg-gray-700 border border-gray-600 text-white hover:border-gray-500'
                        : 'bg-white border border-line text-ink hover:border-gray-300'
                    }`}
                  >
                    <option value="All">All cities</option>
                    {NIGERIAN_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Bedrooms */}
                <div>
                  <label className={`block text-xs font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-ink'}`}>
                    Bedrooms
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['Any', '1', '2', '3', '4+'].map((bed) => (
                      <button
                        key={bed}
                        onClick={() => setBedrooms(bed)}
                        className={`px-4 py-2 text-xs border rounded-sm transition-all duration-300 hover:scale-105 ${
                          bedrooms === bed
                            ? 'bg-green-dark text-white border-green-dark'
                            : isDark
                            ? 'border-gray-600 text-gray-300 hover:border-primary'
                            : 'border-line text-muted hover:border-primary'
                        }`}
                      >
                        {bed}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Property Type */}
                <div>
                  <label className={`block text-xs font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-ink'}`}>
                    Property Type
                  </label>
                  <div className="space-y-2">
                    {PROPERTY_TYPES.map((type) => (
                      <label key={type} className="flex items-center cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={types.includes(type)}
                          onChange={() => toggleType(type)}
                          className="w-4 h-4 accent-primary"
                        />
                        <span className={`ml-2 text-xs transition-colors ${isDark ? 'text-gray-300 group-hover:text-white' : 'text-muted group-hover:text-ink'}`}>{type}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Listings */}
          <div className="flex-1">
            <AnimatedSection className="flex flex-wrap justify-between items-center gap-4 mb-8">
              <div>
                <h1 className="text-xl lg:text-[1.6rem] font-semibold">
                  {listingType === 'sale'
                    ? 'Properties for Sale'
                    : listingType === 'rent'
                    ? 'Properties for Rent'
                    : 'Find Your Next Home'}
                </h1>
                <p className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                  {results.length} properties available
                </p>
              </div>
              <div className="flex items-center gap-3">
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortKey)}
                  className={`px-4 py-2 text-xs rounded-sm focus:outline-none focus:border-primary transition-all duration-300 ${
                    isDark
                      ? 'bg-gray-800 border border-gray-700 text-white hover:border-gray-600'
                      : 'bg-white border border-line text-ink hover:border-gray-300'
                  }`}
                >
                  <option value="newest">Newest</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`lg:hidden flex items-center space-x-2 px-4 py-2 text-xs rounded-sm transition-all duration-300 ${
                    isDark
                      ? 'border border-gray-700 bg-gray-800 text-white hover:border-gray-600'
                      : 'border border-line bg-white text-ink hover:border-gray-300'
                  }`}
                >
                  <Filter className="h-4 w-4" />
                  <span>Filters</span>
                </button>
              </div>
            </AnimatedSection>

            {results.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 stagger-children">
                {results.map((property, i) => (
                  <AnimatedSection key={property.id} delay={i * 100}>
                    <PropertyCard property={property} />
                  </AnimatedSection>
                ))}
              </div>
            ) : (
              <AnimatedSection from="scale">
                <div className={`rounded-md p-12 text-center ${isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-line'}`}>
                  <p className="text-sm font-semibold mb-2">No properties match your filters</p>
                  <p className={`text-xs mb-6 ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                    Try widening your price range or clearing some filters.
                  </p>
                  <button
                    onClick={resetFilters}
                    className="px-6 py-2 text-xs bg-green-dark text-white rounded-sm hover:bg-primary transition-all duration-300 hover:scale-105"
                  >
                    Clear filters
                  </button>
                </div>
              </AnimatedSection>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
