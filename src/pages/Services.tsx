import { Link } from 'react-router-dom';
import { useThemeStore } from '../store/themeStore';
import { Search, Home, Users, Video, ShieldCheck, BarChart3, Headphones, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import Illustration from '../../assets/illustration2.svg';
import Group7 from '../../assets/Group 7.svg';
import Image1 from '../../assets/image1.png';
import Image2 from '../../assets/image2.jpg';
import VerifiedIcon from '../../assets/2329 copy.svg';

const services = [
  {
    icon: Search,
    title: 'Property Search',
    description: 'Find verified homes across Lagos, Abuja, Ibadan, Ogun, and Port Harcourt. Filter by price, location, type, and amenities to find exactly what you need.',
    features: ['Advanced filters', 'Verified listings', 'Real-time availability'],
    image: Image1,
    link: '/listings',
  },
  {
    icon: Video,
    title: 'Virtual Tours',
    description: 'Explore properties from anywhere with immersive video tours and interactive 3D walkthroughs. Never waste time on a property that doesn\'t match your expectations.',
    features: ['HD video tours', '3D walkthroughs', 'Remote viewing'],
    image: Image2,
    link: '/listings',
  },
  {
    icon: Home,
    title: 'Property Listing',
    description: 'List your property in minutes. Upload photos, set your price, and reach thousands of qualified renters and buyers across Nigeria.',
    features: ['Easy listing process', 'Photo & video upload', 'Verified badge'],
    image: Image1,
    link: '/select-type',
  },
];

const features = [
  {
    icon: ShieldCheck,
    title: 'Verified Properties',
    description: 'Every property on Dukia is thoroughly vetted. Our verification process ensures you get accurate details, real photos, and legitimate listings.',
  },
  {
    icon: Users,
    title: 'Professional Network',
    description: 'Connect with trusted real estate professionals — agents, surveyors, lawyers, and contractors — all vetted and reviewed by our community.',
  },
  {
    icon: Headphones,
    title: 'Dedicated Support',
    description: 'Our team is here to help at every step. From your first search to closing the deal, we provide guidance and support when you need it.',
  },
  {
    icon: BarChart3,
    title: 'Market Insights',
    description: 'Get access to real-time market data, price trends, and neighborhood analytics to make informed decisions.',
  },
];

const forWho = [
  {
    icon: Search,
    title: 'For Renters & Buyers',
    description: 'Find your dream home with ease',
    points: [
      'Search thousands of verified listings',
      'Watch video tours before visiting',
      'Contact landlords directly',
      'Save favorites and get alerts',
    ],
    image: Image1,
  },
  {
    icon: Home,
    title: 'For Landlords & Sellers',
    description: 'List and manage your properties',
    points: [
      'List properties in minutes',
      'Reach qualified tenants and buyers',
      'Manage inquiries from one dashboard',
      'Get a verified badge for trust',
    ],
    image: Image2,
  },
  {
    icon: BarChart3,
    title: 'For Professionals',
    description: 'Grow your real estate business',
    points: [
      'Join our vetted professional network',
      'Get matched with clients',
      'Build your reputation with reviews',
      'Grow your business with Dukia',
    ],
    image: Image1,
  },
];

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

export default function Services() {
  const { isDark } = useThemeStore();

  return (
    <div className={`font-manrope min-h-screen ${isDark ? 'bg-gray-900 text-white' : 'bg-white text-ink'}`}>
      {/* Hero with Illustration */}
      <section className="py-16 pb-8 overflow-hidden">
        <div className="container mx-auto px-[5vw]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection from="left">
              <span className={`inline-block px-3 py-1 text-[11px] font-medium rounded-sm mb-4 ${
                isDark ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-muted'
              }`}>
                Products & Services
              </span>
              <h1 className="text-2xl lg:text-[2rem] font-semibold leading-[1.3] mb-5">
                Everything You Need for <span className="text-primary">Real Estate</span> in Nigeria
              </h1>
              <p className={`text-xs leading-[1.8] max-w-lg mb-6 ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                From searching for your next home to listing your property, Dukia provides the tools,
                technology, and support to make every real estate transaction seamless.
              </p>
              <div className="flex gap-3">
                <Link
                  to="/listings"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs bg-green-dark text-white rounded-sm hover:bg-primary transition-all duration-300 hover:gap-3"
                >
                  Get Started <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to="/about"
                  className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs border rounded-sm transition-all duration-300 hover:gap-3 ${
                    isDark ? 'border-gray-600 text-white hover:bg-gray-800' : 'border-ink text-ink hover:bg-gray-50'
                  }`}
                >
                  About Us
                </Link>
              </div>
            </AnimatedSection>
            <AnimatedSection from="right" className="relative">
              <div className="animate-float">
                <img src={Illustration} alt="Dukia services" className="w-full max-w-md mx-auto" />
              </div>
              <img src={Group7} alt="" className="absolute -top-6 -right-4 w-24 opacity-20 animate-pulse" />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Services with alternating layout */}
      <section className={`py-16 ${isDark ? 'bg-gray-800' : 'bg-gray-50'} overflow-hidden`}>
        <div className="container mx-auto px-[5vw]">
          <AnimatedSection className="text-center mb-12">
            <span className={`inline-block px-3 py-1 text-[11px] font-medium rounded-sm mb-4 ${
              isDark ? 'bg-gray-900 text-gray-300' : 'bg-white text-muted border border-line'
            }`}>
              What We Offer
            </span>
            <h2 className="text-xl lg:text-[1.6rem] font-semibold">Our Core Services</h2>
          </AnimatedSection>
          <div className="space-y-16">
            {services.map((service, i) => {
              const Icon = service.icon;
              const isReversed = i % 2 === 1;
              return (
                <div
                  key={i}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center`}
                >
                  <AnimatedSection from="left" delay={i * 100} className={isReversed ? 'lg:order-2' : ''}>
                    <div className={`w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20 transition-colors`}>
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-3">{service.title}</h3>
                    <p className={`text-xs leading-[1.8] mb-5 ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                      {service.description}
                    </p>
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, j) => (
                        <li key={j} className={`text-xs flex items-center gap-2 ${isDark ? 'text-gray-300' : 'text-muted'}`}>
                          <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to={service.link}
                      className="inline-flex items-center gap-2 text-xs text-primary font-medium hover:gap-3 transition-all duration-300"
                    >
                      Learn more <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </AnimatedSection>
                  <AnimatedSection from="right" delay={i * 100 + 200} className={`relative ${isReversed ? 'lg:order-1' : ''}`}>
                    <div className={`rounded-md overflow-hidden ${isDark ? 'border border-gray-700' : 'border border-line'}`}>
                      <img src={service.image} alt={service.title} className="w-full h-64 object-cover hover:scale-105 transition-transform duration-700" />
                    </div>
                    {i === 0 && (
                      <div className={`absolute -bottom-4 -right-4 p-3 rounded-md shadow-lg animate-float ${
                        isDark ? 'bg-gray-900 border border-gray-700' : 'bg-white border border-line'
                      }`}>
                        <div className="flex items-center gap-2">
                          <img src={VerifiedIcon} alt="" className="w-8 h-8" />
                          <div>
                            <p className="text-[11px] font-semibold">Verified</p>
                            <p className={`text-[9px] ${isDark ? 'text-gray-400' : 'text-muted'}`}>100% Trusted</p>
                          </div>
                        </div>
                      </div>
                    )}
                    {i === 1 && (
                      <div className={`absolute -bottom-4 -left-4 p-3 rounded-md shadow-lg animate-float`} style={{ animationDelay: '0.5s' }}>
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                            <Video className="h-4 w-4 text-white" />
                          </div>
                          <div>
                            <p className="text-[11px] font-semibold">3D Tours</p>
                            <p className={`text-[9px] ${isDark ? 'text-gray-400' : 'text-muted'}`}>Immersive viewing</p>
                          </div>
                        </div>
                      </div>
                    )}
                    {i === 2 && (
                      <div className={`absolute -bottom-4 -right-4 p-3 rounded-md shadow-lg animate-float`} style={{ animationDelay: '1s' }}>
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
                            <Home className="h-4 w-4 text-white" />
                          </div>
                          <div>
                            <p className="text-[11px] font-semibold">Quick List</p>
                            <p className={`text-[9px] ${isDark ? 'text-gray-400' : 'text-muted'}`}>List in minutes</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </AnimatedSection>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 overflow-hidden">
        <div className="container mx-auto px-[5vw]">
          <AnimatedSection className="text-center mb-10">
            <span className={`inline-block px-3 py-1 text-[11px] font-medium rounded-sm mb-4 ${
              isDark ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-muted'
            }`}>
              Why Choose Dukia
            </span>
            <h2 className="text-xl lg:text-[1.6rem] font-semibold">Built on Trust & Technology</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 stagger-children">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <AnimatedSection key={i} delay={i * 100}>
                  <div
                    className={`flex gap-4 p-6 rounded-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${
                      isDark ? 'bg-gray-800 border border-gray-700' : 'bg-gray-50 border border-line'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 hover:bg-primary/20 transition-colors">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold mb-2">{feature.title}</h3>
                      <p className={`text-xs leading-[1.7] ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who is it for */}
      <section className={`py-16 ${isDark ? 'bg-gray-800' : 'bg-gray-50'} overflow-hidden`}>
        <div className="container mx-auto px-[5vw]">
          <AnimatedSection className="text-center mb-10">
            <span className={`inline-block px-3 py-1 text-[11px] font-medium rounded-sm mb-4 ${
              isDark ? 'bg-gray-900 text-gray-300' : 'bg-white text-muted border border-line'
            }`}>
              Who It's For
            </span>
            <h2 className="text-xl lg:text-[1.6rem] font-semibold">Built for Everyone in Real Estate</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 stagger-children">
            {forWho.map((item, i) => {
              const Icon = item.icon;
              return (
                <AnimatedSection key={i} delay={i * 150}>
                  <div
                    className={`rounded-md overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-2 ${
                      isDark ? 'bg-gray-900 border border-gray-700' : 'bg-white border border-line'
                    }`}
                  >
                    <div className="relative h-40 overflow-hidden">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-4 left-4">
                        <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-2">
                          <Icon className="h-5 w-5 text-white" />
                        </div>
                        <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                      </div>
                    </div>
                    <div className="p-5">
                      <p className={`text-xs mb-4 ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                        {item.description}
                      </p>
                      <ul className="space-y-2">
                        {item.points.map((point, j) => (
                          <li key={j} className={`text-[11px] flex items-start gap-2 ${isDark ? 'text-gray-300' : 'text-muted'}`}>
                            <CheckCircle2 className="h-3.5 w-3.5 text-primary mt-0.5 shrink-0" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <AnimatedSection>
        <section className="py-16">
          <div className="container mx-auto px-[5vw]">
            <div className="relative bg-green-dark text-white rounded-md overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 opacity-10">
                <img src={Illustration} alt="" className="w-full h-full" />
              </div>
              <div className="absolute bottom-0 left-0 w-48 h-48 opacity-10">
                <img src={Group7} alt="" className="w-full h-full" />
              </div>
              <div className="relative p-10 md:p-14 text-center">
                <h2 className="text-xl lg:text-[1.6rem] font-semibold mb-3">Get Started with Dukia Today</h2>
                <p className="text-xs text-white/70 mb-6 max-w-md mx-auto leading-[1.8]">
                  Whether you're looking for a home or listing a property, Dukia has you covered.
                  Join thousands of satisfied users.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <Link
                    to="/listings"
                    className="inline-flex items-center gap-2 px-6 py-2.5 text-xs bg-white text-primary rounded-sm font-medium hover:bg-gray-100 transition-all duration-300 hover:gap-3"
                  >
                    Browse Listings <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to="/select-type"
                    className="inline-flex items-center gap-2 px-6 py-2.5 text-xs border border-white text-white rounded-sm font-medium hover:bg-white/10 transition-all duration-300"
                  >
                    List Your Property
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>
    </div>
  );
}
