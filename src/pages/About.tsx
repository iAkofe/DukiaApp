import { Link } from 'react-router-dom';
import { useThemeStore } from '../store/themeStore';
import { Shield, Users, MapPin, Heart, ArrowRight, CheckCircle2, Play } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import Illustration from '../../assets/illustration.svg';
import Illustration2 from '../../assets/illustration2.svg';
import Group7 from '../../assets/Group 7.svg';
import Group8 from '../../assets/Group 8.svg';
import Image1 from '../../assets/image1.png';
import Image2 from '../../assets/image2.jpg';
import VerifiedIcon from '../../assets/2329 copy.svg';

const values = [
  {
    icon: Shield,
    title: 'Trust & Transparency',
    description: 'Every listing is verified. Every price is clear. No hidden fees, no surprises — just honest real estate.',
  },
  {
    icon: Users,
    title: 'Community First',
    description: 'We connect people with homes, not just properties. Our platform is built around the needs of real Nigerians.',
  },
  {
    icon: MapPin,
    title: 'Local Expertise',
    description: 'Deep knowledge of Lagos, Abuja, Ibadan, Ogun, and Port Harcourt markets ensures you find the right fit.',
  },
  {
    icon: Heart,
    title: 'Customer Care',
    description: 'From first search to final handshake, our support team is with you every step of the way.',
  },
];

const stats = [
  { value: '10,000+', label: 'Verified Properties' },
  { value: '5,000+', label: 'Happy Clients' },
  { value: '5', label: 'Cities Covered' },
  { value: '98%', label: 'Satisfaction Rate' },
];

const milestones = [
  { year: '2021', title: 'Founded', description: 'Dukia was born from a frustration with Nigeria\'s broken property search experience.' },
  { year: '2022', title: 'Lagos Launch', description: 'Launched in Lagos with 500+ verified listings and video tour technology.' },
  { year: '2023', title: 'Multi-City Expansion', description: 'Expanded to Abuja, Ibadan, Ogun, and Port Harcourt with 5,000+ properties.' },
  { year: '2024', title: '3D Walkthroughs', description: 'Introduced immersive 3D virtual tours, changing how Nigerians view properties.' },
];

const team = [
  { name: 'Adaeze N.', role: 'Founder & CEO', bio: 'Real estate veteran with 12+ years transforming how Nigerians find homes. Passionate about using technology to solve everyday problems.' },
  { name: 'Tunde O.', role: 'Head of Product', bio: 'Tech enthusiast building tools that make property search effortless. Previously led product at two successful startups.' },
  { name: 'Funke A.', role: 'Head of Operations', bio: 'Ensuring every listing meets our quality standard across all cities. Operations expert with a keen eye for detail.' },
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

export default function About() {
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
                About Dukia
              </span>
              <h1 className="text-2xl lg:text-[2rem] font-semibold leading-[1.3] mb-5">
                Making Real Estate <span className="text-primary">Simple, Transparent,</span> and Accessible for Every Nigerian
              </h1>
              <p className={`text-xs leading-[1.8] max-w-lg mb-6 ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                Dukia was born from a simple frustration: finding a home in Nigeria shouldn't be stressful, confusing,
                or risky. We built a platform where every listing is verified, every price is real, and every
                interaction is safe.
              </p>
              <div className="flex gap-3">
                <Link
                  to="/listings"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs bg-green-dark text-white rounded-sm hover:bg-primary transition-all duration-300 hover:gap-3"
                >
                  Browse Listings <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to="/services"
                  className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs border rounded-sm transition-all duration-300 hover:gap-3 ${
                    isDark ? 'border-gray-600 text-white hover:bg-gray-800' : 'border-ink text-ink hover:bg-gray-50'
                  }`}
                >
                  Our Services
                </Link>
              </div>
            </AnimatedSection>
            <AnimatedSection from="right" className="relative">
              <div className="animate-float">
                <img src={Illustration} alt="Dukia illustration" className="w-full max-w-md mx-auto" />
              </div>
              <img src={Group7} alt="" className="absolute -top-6 -right-4 w-24 opacity-20 animate-pulse" />
              <img src={Group8} alt="" className="absolute -bottom-4 -left-4 w-20 opacity-20 animate-pulse" style={{ animationDelay: '1s' }} />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <AnimatedSection>
        <section className={`py-8 ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
          <div className="container mx-auto px-[5vw]">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="text-center group">
                  <p className="text-2xl font-bold text-primary mb-1 group-hover:scale-110 transition-transform duration-300">{stat.value}</p>
                  <p className={`text-[11px] ${isDark ? 'text-gray-400' : 'text-muted'}`}>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Mission with Image */}
      <section className="py-16 overflow-hidden">
        <div className="container mx-auto px-[5vw]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection from="left" className="relative order-2 lg:order-1">
              <div className={`rounded-md overflow-hidden ${isDark ? 'border border-gray-700' : 'border border-line'}`}>
                <img src={Image1} alt="Modern home" className="w-full h-80 object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <div className={`absolute -bottom-6 -right-6 p-4 rounded-md shadow-lg animate-float ${
                isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-line'
              }`}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Verified</p>
                    <p className={`text-[10px] ${isDark ? 'text-gray-400' : 'text-muted'}`}>Trusted by 5,000+ users</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
            <AnimatedSection from="right" className="order-1 lg:order-2">
              <span className={`inline-block px-3 py-1 text-[11px] font-medium rounded-sm mb-4 ${
                isDark ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-muted'
              }`}>
                Our Mission
              </span>
              <h2 className="text-xl lg:text-[1.6rem] font-semibold mb-5">
                Digitizing Real Estate Across Nigeria
              </h2>
              <p className={`text-xs leading-[1.8] mb-4 ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                To digitize and simplify real estate transactions across Nigeria by providing a trusted,
                transparent platform where renters, buyers, landlords, and professionals can connect
                with confidence.
              </p>
              <p className={`text-xs leading-[1.8] mb-6 ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                We believe technology should remove friction, not add it. That's why Dukia offers immersive
                video tours, verified listings, and Naira-transparent pricing — so you never waste time
                on properties that don't match your needs.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {stats.slice(0, 2).map((stat, i) => (
                  <div
                    key={i}
                    className={`p-4 rounded-md hover:shadow-lg transition-shadow duration-300 ${
                      isDark ? 'bg-gray-800 border border-gray-700' : 'bg-gray-50 border border-line'
                    }`}
                  >
                    <p className="text-lg font-bold text-primary mb-1">{stat.value}</p>
                    <p className={`text-[11px] ${isDark ? 'text-gray-400' : 'text-muted'}`}>{stat.label}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className={`py-16 ${isDark ? 'bg-gray-800' : 'bg-gray-50'} overflow-hidden`}>
        <div className="container mx-auto px-[5vw]">
          <AnimatedSection className="text-center mb-10">
            <span className={`inline-block px-3 py-1 text-[11px] font-medium rounded-sm mb-4 ${
              isDark ? 'bg-gray-900 text-gray-300' : 'bg-white text-muted border border-line'
            }`}>
              Our Values
            </span>
            <h2 className="text-xl lg:text-[1.6rem] font-semibold">What We Stand For</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 stagger-children">
            {values.map((value, i) => {
              const Icon = value.icon;
              return (
                <AnimatedSection key={i} delay={i * 100}>
                  <div
                    className={`flex gap-4 p-6 rounded-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${
                      isDark ? 'bg-gray-900 border border-gray-700' : 'bg-white border border-line'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold mb-2">{value.title}</h3>
                      <p className={`text-xs leading-[1.7] ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                        {value.description}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Journey / Timeline */}
      <section className="py-16 overflow-hidden">
        <div className="container mx-auto px-[5vw]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <AnimatedSection from="left">
              <span className={`inline-block px-3 py-1 text-[11px] font-medium rounded-sm mb-4 ${
                isDark ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-muted'
              }`}>
                Our Journey
              </span>
              <h2 className="text-xl lg:text-[1.6rem] font-semibold mb-8">From Idea to Impact</h2>
              <div className="space-y-6">
                {milestones.map((milestone, i) => (
                  <AnimatedSection key={i} delay={i * 150}>
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center text-[11px] font-bold shrink-0 hover:scale-110 transition-transform duration-300">
                          {milestone.year.slice(2)}
                        </div>
                        {i < milestones.length - 1 && (
                          <div className={`w-px flex-1 mt-2 ${isDark ? 'bg-gray-700' : 'bg-line'}`} />
                        )}
                      </div>
                      <div className="pb-6">
                        <p className="text-[11px] text-primary font-medium mb-1">{milestone.year}</p>
                        <h3 className="text-sm font-semibold mb-1">{milestone.title}</h3>
                        <p className={`text-xs leading-[1.7] ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                          {milestone.description}
                        </p>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </AnimatedSection>
            <AnimatedSection from="right" className="relative">
              <div className={`rounded-md overflow-hidden ${isDark ? 'border border-gray-700' : 'border border-line'}`}>
                <img src={Image2} alt="Minimal home" className="w-full h-96 object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <div className={`absolute -top-6 -left-6 p-4 rounded-md shadow-lg animate-float ${
                isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-line'
              }`}>
                <img src={VerifiedIcon} alt="Verified" className="w-12 h-12" />
              </div>
              {/* Play button overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition-transform">
                  <Play className="h-6 w-6 text-primary ml-1" />
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className={`py-16 ${isDark ? 'bg-gray-800' : 'bg-gray-50'} overflow-hidden`}>
        <div className="container mx-auto px-[5vw]">
          <AnimatedSection className="text-center mb-10">
            <span className={`inline-block px-3 py-1 text-[11px] font-medium rounded-sm mb-4 ${
              isDark ? 'bg-gray-900 text-gray-300' : 'bg-white text-muted border border-line'
            }`}>
              Our Team
            </span>
            <h2 className="text-xl lg:text-[1.6rem] font-semibold">Meet the People Behind Dukia</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 stagger-children">
            {team.map((member, i) => (
              <AnimatedSection key={i} delay={i * 150}>
                <div
                  className={`p-6 rounded-md text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-2 ${
                    isDark ? 'bg-gray-900 border border-gray-700' : 'bg-white border border-line'
                  }`}
                >
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 hover:scale-110 transition-transform duration-300">
                    <span className="text-2xl font-bold text-primary">{member.name[0]}</span>
                  </div>
                  <h3 className="text-sm font-semibold mb-1">{member.name}</h3>
                  <p className="text-[11px] text-primary font-medium mb-3">{member.role}</p>
                  <p className={`text-xs leading-[1.7] ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                    {member.bio}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <AnimatedSection>
        <section className="py-16">
          <div className="container mx-auto px-[5vw]">
            <div className="relative bg-green-dark text-white rounded-md overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 opacity-10">
                <img src={Illustration2} alt="" className="w-full h-full" />
              </div>
              <div className="absolute bottom-0 left-0 w-48 h-48 opacity-10">
                <img src={Group7} alt="" className="w-full h-full" />
              </div>
              <div className="relative p-10 md:p-14 text-center">
                <h2 className="text-xl lg:text-[1.6rem] font-semibold mb-3">Ready to Find Your Next Home?</h2>
                <p className="text-xs text-white/70 mb-6 max-w-md mx-auto leading-[1.8]">
                  Join thousands of Nigerians who trust Dukia for their real estate needs.
                  Start your search today.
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
