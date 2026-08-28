import { useState, useRef, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { useThemeStore } from '../store/themeStore';
import { useAuthStore } from '../store/authStore';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import Group7 from '../../assets/Group 7.svg';
import Group8 from '../../assets/Group 8.svg';
import Image1 from '../../assets/image1.png';
import Image2 from '../../assets/image2.jpg';
import VerifiedIcon from '../../assets/2329 copy.svg';
import UserIcon from '../../assets/user 1.svg';
import Testimonial1 from '../../assets/testimonial1.png';
import Testimonial2 from '../../assets/testimonial2.png';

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

export default function Home() {
  const { isDark } = useThemeStore();
  const navigate = useNavigate();
  const { setUserType } = useAuthStore();

  // FAQ state
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Testimonials carousel
  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const testimonials = [
    { id: 1, name: 'Chidinma A.', author: 'Tenant, Lekki', text: '"I found a verified 2-bedroom in Lekki within days. The video tour saved me three wasted inspection trips."', avatar: Testimonial1, color: 'green' },
    { id: 2, name: 'Emeka O.', author: 'Landlord, Ikoyi', text: '"Listing my Ikoyi duplex was effortless and I got serious, qualified enquiries almost immediately."', avatar: Testimonial2, color: 'cream' },
    { id: 3, name: 'Aisha B.', author: 'Buyer, Abuja', text: '"Transparent Naira pricing and no hidden agent games. I bought my Maitama flat with total confidence."', avatar: Testimonial1, color: 'green' },
    { id: 4, name: 'Tunde F.', author: 'Tenant, Ibadan', text: '"Clean listings and responsive agents. Renting in Bodija felt safe and genuinely premium."', avatar: Testimonial2, color: 'cream' },
    { id: 5, name: 'Ngozi P.', author: 'Seller, Port Harcourt', text: '"Great support from start to finish. My GRA property sold faster than I expected."', avatar: Testimonial1, color: 'green' },
  ];

  const totalSlides = testimonials.length;

  const goNext = useCallback(() => {
    setPrevIndex(currentIndex);
    setDirection('next');
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  }, [currentIndex, totalSlides]);

  const goPrev = useCallback(() => {
    setPrevIndex(currentIndex);
    setDirection('prev');
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [currentIndex, totalSlides]);

  const goToSlide = useCallback((index: number) => {
    setPrevIndex(currentIndex);
    const forwardDist = (index - currentIndex + totalSlides) % totalSlides;
    const backwardDist = totalSlides - forwardDist;
    setDirection(forwardDist <= backwardDist ? 'next' : 'prev');
    setCurrentIndex(index);
  }, [currentIndex, totalSlides]);

  // Auto-play
  useEffect(() => {
    if (isPaused) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }
    intervalRef.current = setInterval(() => {
      setDirection('next');
      setCurrentIndex((prev) => {
        setPrevIndex(prev);
        return (prev + 1) % totalSlides;
      });
    }, 5000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPaused, totalSlides]);

  const faqs = [
    { question: 'How do I apply for a rental property?', answer: 'Create an account, search for a property, and send your application online.' },
    { question: 'How do I list my property on the platform?', answer: 'Upload your property details, photos, and pricing, then submit for review.' },
    { question: 'Can I update an existing property listing?', answer: 'Yes, edit your listing details anytime from your dashboard.' },
    { question: 'How secure is my personal information?', answer: 'We use standard encryption and privacy controls to protect your data.' },
  ];

  return (
    <div className={`font-manrope ${isDark ? 'bg-gray-900 text-white' : 'bg-white text-ink'}`}>
      {/* Hero Section */}
      <section className="py-16 pb-[100px] overflow-hidden">
        <div className="container mx-auto px-[5vw]">
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-9 items-center">
            <AnimatedSection from="left">
              <h1 className="text-[32px] sm:text-[48px] md:text-[68px] leading-[1.15] mb-[18px]">
                Find <span className="text-accent">Real Estate</span><br />
                And Get Your<br />
                Dream Space
              </h1>
              <p className={`max-w-[430px] text-base leading-[1.7] mb-5 ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                Not just buying and renting — Dukia helps you discover verified homes across Lagos, Abuja, Ibadan, Ogun and Port Harcourt with immersive tours before you ever step outside.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => navigate('/select-type')}
                  className="inline-flex items-center gap-2 px-[30px] py-[10px] text-xs border border-green-dark bg-green-dark text-white rounded-sm hover:bg-primary transition-all duration-300 hover:gap-3"
                >
                  Get Started  <span style={{ marginLeft: '2px', fontSize: '10px' }}>↗</span>
                </button>
                <button className={`inline-flex items-center gap-2 px-[30px] py-[10px] text-xs border rounded-sm transition-all duration-300 hover:gap-3 ${isDark ? 'border-gray-400 bg-transparent text-white hover:bg-gray-800' : 'border-[#1d1d1d] bg-white text-[#1d1d1d] hover:bg-gray-50'}`}>
                  Learn More <ChevronRight size={12} />
                </button>
              </div>
            </AnimatedSection>
            <AnimatedSection from="right" className="relative flex items-center justify-center min-h-[320px] lg:min-h-[320px]">
              <div className="relative animate-float">
                <img src={Group7} alt="Group 7" className="relative z-10 w-full max-w-[420px]" />
                <img src={Group8} alt="Group 8" className="absolute right-0 bottom-[-20px] z-20 w-full max-w-[260px]" />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Trusted Section */}
      <AnimatedSection>
        <section id="about" className="py-[40px] pb-[22px] mb-[50px]">
          <div className="container mx-auto px-[5vw]">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <h2 className="text-2xl lg:text-[2rem]">Your Trusted Partner in<br />Real Estate Services</h2>
              <p className={`text-sm lg:text-[.9rem] leading-[1.7] ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                Discover a seamless way to find your next home or unlock the full potential of your property. Whether you're a renter, a homeowner, or a real estate professional, we're here to simplify your journey.
              </p>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Services Section */}
      <AnimatedSection>
        <section id="services" className="bg-green-dark text-white py-[50px]">
          <div className="container mx-auto px-[5vw]">
            <div className="grid gap-[18px]">
              <div className="flex items-center justify-between gap-6 py-5 border-b border-white/15 hover:bg-white/5 transition-colors px-4 -mx-4 rounded-md">
                <div>
                  <h3 className="text-xl lg:text-[1.6rem] mb-1">For Renters</h3>
                  <p className="text-xs lg:text-[.85rem] text-[#d6d6d6]">Find verified rental spaces near you.</p>
                </div>
                <Link
                  to="/listings"
                  className="text-white text-[11px] inline-flex items-center gap-1.5 hover:opacity-80 transition-all duration-300 hover:gap-3"
                >
                  Start your search <span style={{ marginLeft: '2px', fontSize: '10px' }}>↗</span>
                </Link>
              </div>
              <div className="flex items-center justify-between gap-6 py-5 border-b border-white/15 hover:bg-white/5 transition-colors px-4 -mx-4 rounded-md">
                <div>
                  <h3 className="text-xl lg:text-[1.6rem] mb-1">For Homeowners</h3>
                  <p className="text-xs lg:text-[.85rem] text-[#d6d6d6]">List your property easily and securely.</p>
                </div>
                <button
                  onClick={() => { setUserType('landlord'); navigate('/select-type'); }}
                  className="text-white text-[11px] inline-flex items-center gap-1.5 hover:opacity-80 transition-all duration-300 hover:gap-3"
                >
                  List your property today <span style={{ marginLeft: '2px', fontSize: '10px' }}>↗</span>
                </button>
              </div>
              <div className="flex items-center justify-between gap-6 py-5 hover:bg-white/5 transition-colors px-4 -mx-4 rounded-md">
                <div>
                  <h3 className="text-xl lg:text-[1.6rem] mb-1">Professional Real Estate Services</h3>
                  <p className="text-xs lg:text-[.85rem] text-[#d6d6d6]">Connect with the best real estate pros.</p>
                </div>
                <button
                  onClick={() => { setUserType('service'); navigate('/select-type'); }}
                  className="text-white text-[11px] inline-flex items-center gap-1.5 hover:opacity-80 transition-all duration-300 hover:gap-3"
                >
                  Find a professional <span style={{ marginLeft: '2px', fontSize: '10px' }}>↗</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* How It Works Section */}
      <section id="mentor" className="py-[42px] pb-[30px] my-[80px] overflow-hidden">
        <div className="container mx-auto px-[5vw]">
          <div className="grid grid-cols-1 lg:grid-cols-[0.7fr_1.3fr] gap-[100px] items-end">
            <AnimatedSection from="left">
              <h2 className="text-xl lg:text-[1.6rem] mb-[30px]">How It Works</h2>
              <div className="grid gap-3 stagger-children">
                <AnimatedSection delay={0}>
                  <div className="p-5 rounded-md bg-step-yellow text-xs text-ink hover:shadow-lg transition-shadow duration-300">
                    <h4 className="text-base mb-2">Sign Up</h4>
                    <p>Create your account in minutes and choose the path that fits your needs; renting, selling, or professional services.</p>
                  </div>
                </AnimatedSection>
                <AnimatedSection delay={100}>
                  <div className="p-5 rounded-md bg-step-purple text-xs text-ink hover:shadow-lg transition-shadow duration-300">
                    <h4 className="text-base mb-2">Search & List</h4>
                    <p>Use our intuitive tools to find your ideal space or showcase your property.</p>
                  </div>
                </AnimatedSection>
                <AnimatedSection delay={200}>
                  <div className="p-5 rounded-md bg-step-green text-xs text-ink hover:shadow-lg transition-shadow duration-300">
                    <h4 className="text-base mb-2">Connect & Close</h4>
                    <p>Communicate directly with renters, buyers, or real estate professionals and complete your transaction effortlessly.</p>
                  </div>
                </AnimatedSection>
              </div>
            </AnimatedSection>
            <AnimatedSection from="right" className="grid grid-cols-1 md:grid-cols-2 gap-[30px]">
              <img src={Image1} alt="Modern home" className="rounded-md h-[500px] object-cover w-full hover:scale-105 transition-transform duration-700" />
              <img src={Image2} alt="Minimal home" className="rounded-md h-[500px] object-cover w-full hover:scale-105 transition-transform duration-700" />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-[34px] pb-[26px] mb-[80px] overflow-hidden">
        <div className="container mx-auto px-[5vw]">
          <AnimatedSection className="flex flex-col md:flex-row items-start md:items-center justify-between gap-7 mb-8">
            <h2 className="text-xl lg:text-[1.6rem] leading-[1.7]">Why Choose Us?</h2>
            <p className={`text-xs max-w-[340px] ${isDark ? 'text-gray-400' : 'text-muted'}`}>
              No complicated process. We make the home search feel easy and safe.
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <AnimatedSection from="left" delay={0}>
              <div className="p-10 rounded-md bg-card-green text-center min-h-[600px] hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
                <h3 className="text-xl lg:text-[1.4rem] leading-[1.4] mb-5 text-ink">Verified Listings</h3>
                <p className={`text-base max-w-[400px] mx-auto mb-[30px] leading-[1.6] text-muted`}>
                  Every property and professional on our platform is thoroughly vetted for quality and reliability.
                </p>
                <img src={VerifiedIcon} alt="Verified" className="w-[300px] mx-auto mt-[18px] hover:scale-110 transition-transform duration-500" />
              </div>
            </AnimatedSection>
            <AnimatedSection from="right" delay={100}>
              <div className="p-10 rounded-md bg-card-cream text-center min-h-[600px] hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
                <h3 className="text-xl lg:text-[1.4rem] leading-[1.4] mb-5 text-ink">User-Friendly<br />Experience</h3>
                <p className={`text-base max-w-[400px] mx-auto mb-[30px] leading-[1.6] text-muted`}>
                  Our clean, minimal design ensures you find what you need without any hassle.
                </p>
                <img src={UserIcon} alt="User" className="w-[300px] mx-auto mt-[18px] hover:scale-110 transition-transform duration-500" />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <AnimatedSection>
        <section className="py-[34px] pb-[26px] mb-[80px]">
          <div className="container mx-auto px-[5vw]">
            <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-[22px] items-start">
              <div>
                <h2 className="text-xl lg:text-[1.6rem] leading-[1.4] mb-5">What others are<br />saying about Us</h2>
                <p className={`text-[12px] leading-[1.6] max-w-[350px] mb-2.5 ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                  Join our hundreds of clients embracing a smarter way to find and list property with Dukia.
                </p>
                <div className="flex flex-col gap-1.5 text-[11px] text-muted">
                  <div className="text-xs text-[#ffb400]">★★★★★</div>
                  <span className={isDark ? 'text-gray-400' : 'text-muted'}>Review from Trustpilot</span>
                </div>
              </div>
              <div
                className="relative"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
              >
                {/* Slide container */}
                <div className="relative min-h-[260px] md:min-h-[240px]">
                  {testimonials.map((t, i) => (
                    <div
                      key={t.id}
                      className={`absolute inset-0 transition-all duration-500 ease-in-out ${
                        i === currentIndex
                          ? 'opacity-100 translate-x-0 scale-100 z-10'
                          : i === prevIndex
                            ? direction === 'next'
                              ? 'opacity-0 -translate-x-8 scale-[0.97] z-0'
                              : 'opacity-0 translate-x-8 scale-[0.97] z-0'
                            : direction === 'next'
                              ? 'opacity-0 translate-x-8 scale-[0.97] z-0'
                              : 'opacity-0 -translate-x-8 scale-[0.97] z-0'
                      }`}
                      style={{ pointerEvents: i === currentIndex ? 'auto' : 'none' }}
                    >
                      <div className={`p-5 md:p-6 rounded-xl shadow-sm border ${
                        t.color === 'green'
                          ? 'bg-gradient-to-br from-[#e6f4ec] to-[#d4edda] border-[#b8dcc6]'
                          : 'bg-gradient-to-br from-[#fff6d6] to-[#fff3df] border-[#f0e0b0]'
                      }`}>
                        <div className="grid grid-cols-1 sm:grid-cols-[96px_1fr] gap-4 sm:gap-5 items-start sm:items-center">
                          <div className="flex sm:block items-center gap-3">
                            <img
                              src={t.avatar}
                              alt={t.name}
                              className="w-[72px] h-[72px] sm:w-[100px] sm:h-[100px] object-cover rounded-lg shadow-sm"
                            />
                          </div>
                          <div className="grid gap-2">
                            <h4 className="text-base font-semibold text-ink">{t.name}</h4>
                            <p className="text-[13px] leading-[1.6] text-[#4f4f4f]">{t.text}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-xs text-[#4f4f4f]">{t.author}</span>
                              <span className="text-[#ffb400] text-[11px]">★★★★★</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Navigation arrows */}
                <button
                  onClick={goPrev}
                  className="absolute top-1/2 -translate-y-1/2 -left-3 md:-left-4 w-9 h-9 rounded-full bg-primary text-white grid place-items-center cursor-pointer z-20 shadow-md hover:bg-primary-light transition-all duration-300 border-0 hover:scale-110"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={goNext}
                  className="absolute top-1/2 -translate-y-1/2 -right-3 md:-right-4 w-9 h-9 rounded-full bg-primary text-white grid place-items-center cursor-pointer z-20 shadow-md hover:bg-primary-light transition-all duration-300 border-0 hover:scale-110"
                  aria-label="Next testimonial"
                >
                  <ChevronRight size={18} />
                </button>

                {/* Dots with active ring */}
                <div className="flex justify-center items-center gap-2.5 mt-5">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => goToSlide(i)}
                      className={`relative w-2 h-2 rounded-full border-0 cursor-pointer transition-all duration-300 ${
                        i === currentIndex
                          ? 'bg-primary scale-100'
                          : 'bg-gray-300 hover:bg-gray-400 scale-75'
                      }`}
                      aria-label={`Go to testimonial ${i + 1}`}
                    >
                      {i === currentIndex && (
                        <span className="absolute inset-[-4px] rounded-full border-2 border-primary/30 animate-pulse" />
                      )}
                    </button>
                  ))}
                </div>

                {/* Auto-play progress bar */}
                <div className="mt-3 h-[2px] bg-gray-200 rounded-full overflow-hidden">
                  <div
                    key={currentIndex}
                    className={`h-full bg-primary rounded-full ${isPaused ? '' : 'animate-carousel-progress'}`}
                    style={{ animationDuration: '5s' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* FAQ Section */}
      <section className="py-[34px] pb-[30px] mb-[80px] overflow-hidden">
        <div className="container mx-auto px-[5vw]">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-7">
            <AnimatedSection from="left">
              <h2 className="text-xl lg:text-[1.6rem] mb-5">Frequently asked<br />Questions</h2>
              <p className={`text-xs max-w-[350px] leading-[1.6] ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                Have questions? We are here to help. Tap each question to learn more.
              </p>
            </AnimatedSection>
            <AnimatedSection from="right">
              <div className="grid gap-5">
                {faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className={`pb-4 ${idx !== faqs.length - 1 ? `border-b ${isDark ? 'border-gray-700' : 'border-line'}` : ''}`}
                  >
                    <button
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className={`w-full text-left flex justify-between items-center py-1.5 text-sm cursor-pointer bg-transparent border-0 transition-colors duration-300 ${isDark ? 'text-white hover:text-primary' : 'text-ink hover:text-primary'}`}
                    >
                      {faq.question}
                      <span className={`text-xl transition-transform duration-300 ${isDark ? 'text-white' : 'text-ink'} ${openFaq === idx ? 'rotate-45' : ''}`}>+</span>
                    </button>
                    <div className={`text-xs py-2 overflow-hidden transition-all duration-300 ${openFaq === idx ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                      <p className={isDark ? 'text-gray-400' : 'text-muted'}>{faq.answer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <AnimatedSection>
        <section className="py-[28px] pb-[40px] px-[5vw]">
          <div className="bg-green-accent text-center py-[50px] px-4 rounded-md hover:shadow-xl transition-shadow duration-300">
            <h2 className="text-xl lg:text-[1.6rem] max-w-[500px] mx-auto my-2.5 text-ink">
              Whether you're searching for your next home, looking to list your property, or in need of expert advice
            </h2>
            <p className="text-[11px] mb-4 text-ink">
              Dukia is here to guide you every step of the way.
            </p>
            <button
              onClick={() => navigate('/select-type')}
              className="inline-flex items-center px-[22px] py-2 text-[11px] border border-green-dark bg-green-dark text-white rounded-full hover:bg-primary transition-all duration-300 hover:scale-105"
            >
              Get started
            </button>
          </div>
        </section>
      </AnimatedSection>
    </div>
  );
}
