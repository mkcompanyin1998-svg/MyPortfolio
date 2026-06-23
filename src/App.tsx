import { useState, useRef, useEffect, createContext, useContext, ReactNode, useMemo } from 'react';
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
  Download,
  Mail,
  Github,
  Linkedin,
  MapPin,
  Phone,
  ExternalLink,
  ChevronDown,
  Code2,
  Server,
  Cloud,
  Settings,
  Award,
  Send,
  Calendar,
  Building,
  Briefcase,
  Menu,
  X,
  Sun,
  Moon,
  Code,
  GraduationCap,
  Target,
  Zap,
  Users,
  Trophy,
  Monitor,
  Palette,
  Check,
  CheckCircle,
  Upload,
  FileText,
  XCircle,
  Loader2,
  ArrowUp,
  Search,
  Filter,
  Eye,
  Globe,
  Layers,
  Database,
  Shield,
  ShoppingBag,
  Heart,
  TrendingUp,
} from 'lucide-react';
import { createClient } from '@supabase/supabase-js';

// Supabase Configuration
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

const supabase = SUPABASE_URL && SUPABASE_ANON_KEY
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

// Social Links
const LINKEDIN_URL = 'https://www.linkedin.com/in/mallikarjun-lv-869b61413';
const GITHUB_URL = 'https://github.com/mkcompanyin1998-svg';
const EMAIL = 'mallikarjunlv999@gmail.com';
const PHONE_NUMBER = '+91 9902813123';

// Project Data
const projects = [
  {
    id: 1,
    name: 'YondrOne',
    website: 'https://www.yondrgroup.com/',
    industry: 'Digital Infrastructure & Data Centers',
    description: 'YondrOne is a global digital infrastructure and data center solutions platform providing scalable, secure, and sustainable enterprise solutions focused on cloud connectivity and mission-critical infrastructure.',
    shortDescription: 'Global digital infrastructure and data center solutions platform.',
    technologies: ['React', 'TypeScript', 'Node.js', 'REST APIs', 'Cloud Infrastructure'],
    features: ['Enterprise-grade solutions', 'Cloud connectivity', 'Data center management', 'Global infrastructure services', 'High availability systems'],
    image: 'https://plus.unsplash.com/premium_photo-1742710726597-bbe824af5f5a?w=800&h=500&fit=crop&q=80',
    icon: Database,
    gradient: 'from-blue-500 to-cyan-500',
    stats: { visitors: '50K+', uptime: '99.9%', regions: '15+' },
  },
  {
    id: 2,
    name: 'Global Banking & Finance System',
    website: 'https://www.globalbankingandfinance.com/',
    industry: 'Banking & Financial Services',
    description: 'A secure digital banking platform supporting account management, transactions, loans, investments, and financial reporting.',
    shortDescription: 'Secure digital banking platform with comprehensive financial services.',
    technologies: ['React', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    features: ['Secure authentication', 'Account management', 'Fund transfers', 'Loan management', 'Financial reporting', 'Transaction tracking', 'Customer dashboard'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop&q=80',
    icon: Shield,
    gradient: 'from-emerald-500 to-green-500',
    stats: { users: '100K+', transactions: '1M+', security: 'Bank-grade' },
  },
  {
    id: 3,
    name: 'ShopNexa',
    website: 'https://shopnexas.com/',
    industry: 'E-Commerce',
    description: 'Modern e-commerce platform with secure payments, product management, order tracking, and responsive shopping experiences.',
    shortDescription: 'Modern e-commerce platform with secure checkout and order tracking.',
    technologies: ['React', 'JavaScript', 'Node.js', 'MongoDB', 'Stripe'],
    features: ['Product catalog', 'Shopping cart', 'Secure checkout', 'Payment integration', 'Order tracking', 'User authentication', 'Responsive design'],
    image: 'https://images.unsplash.com/photo-1688561808434-886a6dd97b8c?w=800&h=500&fit=crop&q=80',
    icon: ShoppingBag,
    gradient: 'from-purple-500 to-pink-500',
    stats: { products: '10K+', orders: '25K+', customers: '5K+' },
  },
  {
    id: 4,
    name: 'CareBridge Health',
    website: 'https://www.carebridgehealth.com/',
    industry: 'Healthcare Technology',
    description: 'Healthcare technology platform focused on patient care management and digital healthcare transformation.',
    shortDescription: 'Healthcare platform for patient care and digital transformation.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Healthcare APIs', 'Cloud Services'],
    features: ['Patient management', 'Healthcare coordination', 'Secure medical data handling', 'Digital healthcare services', 'User-friendly dashboards'],
    image: 'https://plus.unsplash.com/premium_photo-1661311824158-44087bce8788?w=800&h=500&fit=crop&q=80',
    icon: Heart,
    gradient: 'from-rose-500 to-orange-500',
    stats: { patients: '20K+', providers: '500+', satisfaction: '98%' },
  },
];

// Industry categories for filtering
const industries = ['All', 'Digital Infrastructure & Data Centers', 'Banking & Financial Services', 'E-Commerce', 'Healthcare Technology'];

// Theme Context
type Theme = 'dark' | 'light';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
}

function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    const saved = localStorage.getItem('theme') as Theme;
    if (saved) setTheme(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.classList.toggle('light', theme === 'light');
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme: () => setTheme(theme === 'dark' ? 'light' : 'dark') }}>
      {children}
    </ThemeContext.Provider>
  );
}

// MK Logo Component
function MKLogo() {
  const { theme } = useTheme();

  return (
    <motion.div
      className="relative w-12 h-12 flex items-center justify-center"
      whileHover={{ scale: 1.1, rotate: 5 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className={`absolute inset-0 rounded-xl bg-gradient-to-br from-pink-500 via-purple-500 to-cyan-500 opacity-80`} />
      <div className={`absolute inset-[2px] rounded-lg ${theme === 'dark' ? 'bg-[#0d0d1a]' : 'bg-white'}`} />
      <span className="relative text-xl font-bold gradient-text">MK</span>
      <motion.div
        className="absolute inset-0 rounded-xl opacity-50"
        animate={{
          boxShadow: [
            '0 0 10px rgba(236, 72, 153, 0.5)',
            '0 0 20px rgba(168, 85, 247, 0.5)',
            '0 0 10px rgba(6, 182, 212, 0.5)',
            '0 0 10px rgba(236, 72, 153, 0.5)',
          ],
        }}
        transition={{ duration: 3, repeat: Infinity }}
      />
    </motion.div>
  );
}

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4 },
};

const staggerContainer = {
  animate: {
    transition: { staggerChildren: 0.05 },
  },
};

function App() {
  return (
    <ThemeProvider>
      <MainContent />
    </ThemeProvider>
  );
}

function MainContent() {
  const { theme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Education', href: '#education' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`min-h-screen text-white overflow-x-hidden ${theme === 'light' ? 'light-mode' : ''}`}>
      <ScrollProgress />
      <Navigation navLinks={navLinks} isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <AchievementsSection />
      <EducationSection />
      <CertificationsSection />
      <ContactSection />
      <Footer />
      <FloatingContactButton />
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            onClick={scrollToTop}
            className="fixed bottom-24 right-8 z-50 p-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 shadow-lg shadow-pink-500/30"
          >
            <ArrowUp size={20} className="text-white" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 origin-left z-[60]"
    />
  );
}

function smoothScrollTo(elementId: string) {
  const element = document.getElementById(elementId);
  if (element) {
    const offsetTop = element.offsetTop - 80;
    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
  }
}

function Navigation({
  navLinks,
  isMenuOpen,
  setIsMenuOpen,
}: {
  navLinks: { name: string; href: string }[];
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
}) {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = navLinks.map((link) => link.href.replace('#', ''));
      const current = sections.find((id) => {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navLinks]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const sectionId = href.replace('#', '');
    smoothScrollTo(sectionId);
    setIsMenuOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? (theme === 'dark' ? 'glass-dark py-3' : 'glass-light py-3') : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <a href="#" className="block">
            <MKLogo />
          </a>

          <div className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-sm font-medium transition-colors relative group ${
                  activeSection === link.href.replace('#', '')
                    ? 'text-pink-400'
                    : theme === 'dark'
                    ? 'text-gray-300 hover:text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
                whileHover={{ y: -2 }}
              >
                {link.name}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-pink-500 to-purple-500 transition-all duration-300 ${
                    activeSection === link.href.replace('#', '') ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </motion.a>
            ))}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl glass-card hover:bg-white/10 transition-all"
            >
              {theme === 'dark' ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} className="text-purple-500" />}
            </button>
          </div>

          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl glass-card hover:bg-white/10 transition-all"
            >
              {theme === 'dark' ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} className="text-purple-500" />}
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`p-2 transition-colors ${theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden mt-4 pb-4"
            >
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`block py-2 transition-colors ${theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
                >
                  {link.name}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}

function HeroSection() {
  const { theme } = useTheme();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  const stats = [
    { number: '6', label: 'Years Experience', icon: Calendar, color: 'from-pink-500 to-rose-500' },
    { number: '4+', label: 'Enterprise Projects', icon: Building, color: 'from-purple-500 to-indigo-500' },
    { number: '100%', label: 'Responsive Development', icon: Monitor, color: 'from-cyan-500 to-blue-500' },
    { number: 'Expert', label: 'React & Next.js', icon: Code2, color: 'from-emerald-500 to-green-500' },
  ];

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <motion.div style={{ y }} className="absolute inset-0 opacity-40">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-500/30 rounded-full filter blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/30 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/20 rounded-full filter blur-3xl" />
        <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-yellow-500/20 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </motion.div>

      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="relative inline-block">
            <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-full overflow-hidden glass-card glow mx-auto ring-4 ring-pink-500/50 ring-offset-4 ring-offset-transparent">
              <img src="/My_photo.jpeg" alt="Mallikarjun - Senior React Developer" className="w-full h-full object-cover" />
            </div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border-4 border-transparent border-t-pink-500 border-r-purple-500 border-b-cyan-500 border-l-emerald-500"
            />
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.4 }}>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4 text-shadow">
            <span className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>Hi, I'm </span>
            <span className="gradient-text">Mallikarjun</span>
          </h1>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.4 }} className={`text-lg sm:text-xl md:text-2xl mb-4 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
          <span className="gradient-text font-semibold">Senior React Developer</span>
          <span className="mx-2">|</span>
          <span>Next.js Developer</span>
          <span className="mx-2">|</span>
          <span>Frontend Engineer</span>
        </motion.div>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.4 }} className={`max-w-3xl mx-auto mb-10 text-base sm:text-lg ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
          Building scalable, high-performance web applications with React, Next.js, TypeScript, and modern frontend technologies.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.4 }} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <motion.a href="/Mk_Reactjs_.docx" download className="group relative px-8 py-4 rounded-xl font-semibold overflow-hidden gradient-border glow" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <span className="relative z-10 flex items-center gap-2 text-white"><Download size={20} />Download Resume</span>
            <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-90 group-hover:opacity-100 transition-opacity" />
          </motion.a>

          <motion.a href="#contact" onClick={(e) => { e.preventDefault(); smoothScrollTo('contact'); }} className="px-8 py-4 rounded-xl font-semibold glass-card hover:bg-pink-500/20 transition-all flex items-center gap-2 border border-pink-500/30" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Mail size={20} className="text-pink-400" />Contact Me
          </motion.a>

          <motion.a href="#projects" onClick={(e) => { e.preventDefault(); smoothScrollTo('projects'); }} className="px-8 py-4 rounded-xl font-semibold glass-card hover:bg-cyan-500/20 transition-all flex items-center gap-2 border border-cyan-500/30" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <ExternalLink size={20} className="text-cyan-400" />View Projects
          </motion.a>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.4 }} className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {stats.map((stat, index) => (
            <motion.div key={stat.label} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6 + index * 0.05, duration: 0.3 }} className="glass-card rounded-2xl p-4 text-center glow hover:scale-105 transition-transform cursor-default">
              <div className={`w-10 h-10 mx-auto mb-2 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold gradient-text">{stat.number}</div>
              <div className={`text-xs sm:text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.4 }} className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
            <ChevronDown size={32} className="text-pink-400" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function AboutSection() {
  const { theme } = useTheme();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div ref={ref} initial="initial" animate={isInView ? 'animate' : 'initial'} variants={staggerContainer} className="text-center mb-16">
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">About Me</span>
          </motion.h2>
          <motion.div variants={fadeInUp} className="w-24 h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }} className="max-w-4xl mx-auto">
          <div className="glass-card rounded-3xl p-8 md:p-12 glow relative overflow-hidden border border-pink-500/20">
            <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-br from-pink-500/20 to-transparent rounded-full filter blur-2xl" />
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-tl from-purple-500/20 to-transparent rounded-full filter blur-2xl" />
            <div className="absolute top-1/2 right-0 w-32 h-32 bg-gradient-to-l from-cyan-500/10 to-transparent rounded-full filter blur-xl" />

            <p className={`leading-relaxed mb-6 text-lg relative z-10 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              I am a <span className="text-pink-400 font-semibold">React Developer</span> with <span className="text-emerald-400 font-semibold">6 years of experience</span> in designing and developing scalable, responsive, and user-centric web applications.
            </p>
            <p className={`leading-relaxed mb-6 relative z-10 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              My expertise includes <span className="text-cyan-400">React.js</span>, <span className="text-cyan-400">Next.js</span>, <span className="text-cyan-400">TypeScript</span>, Redux Toolkit, React Query, Tailwind CSS, GraphQL, and cloud deployment technologies.
            </p>
            <p className={`leading-relaxed mb-6 relative z-10 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              I have successfully delivered <span className="text-purple-400 font-semibold">healthcare</span>, <span className="text-purple-400 font-semibold">banking</span>, <span className="text-purple-400 font-semibold">e-commerce</span>, and <span className="text-purple-400 font-semibold">data-center</span> enterprise applications while focusing on performance, accessibility, maintainability, and user experience.
            </p>
            <p className={`leading-relaxed relative z-10 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              I enjoy solving complex frontend challenges, mentoring developers, and building modern digital experiences.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SkillsSection() {
  const { theme } = useTheme();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const skillCategories = [
    { title: 'Frontend', icon: Code2, skills: [{ name: 'React.js', level: 95 }, { name: 'Next.js', level: 92 }, { name: 'TypeScript', level: 90 }, { name: 'JavaScript ES6+', level: 95 }, { name: 'Redux Toolkit', level: 88 }, { name: 'React Query', level: 85 }, { name: 'Zustand', level: 82 }, { name: 'Context API', level: 90 }], gradient: 'from-pink-500 to-rose-500', bg: 'bg-pink-500/20', text: 'text-pink-400' },
    { title: 'Styling', icon: Palette, skills: [{ name: 'Tailwind CSS', level: 95 }, { name: 'Bootstrap 5', level: 90 }, { name: 'Sass', level: 85 }, { name: 'Less', level: 80 }, { name: 'CSS3', level: 95 }], gradient: 'from-purple-500 to-indigo-500', bg: 'bg-purple-500/20', text: 'text-purple-400' },
    { title: 'Backend & APIs', icon: Server, skills: [{ name: 'REST APIs', level: 92 }, { name: 'GraphQL', level: 88 }, { name: 'Express.js', level: 80 }, { name: 'WebSocket', level: 75 }, { name: 'tRPC', level: 70 }], gradient: 'from-cyan-500 to-blue-500', bg: 'bg-cyan-500/20', text: 'text-cyan-400' },
    { title: 'Testing', icon: Check, skills: [{ name: 'Jest', level: 88 }, { name: 'Cypress', level: 85 }, { name: 'Playwright', level: 80 }, { name: 'React Testing Library', level: 90 }], gradient: 'from-emerald-500 to-green-500', bg: 'bg-emerald-500/20', text: 'text-emerald-400' },
    { title: 'Cloud & DevOps', icon: Cloud, skills: [{ name: 'AWS', level: 85 }, { name: 'EC2', level: 80 }, { name: 'Lambda', level: 78 }, { name: 'S3', level: 85 }, { name: 'Docker', level: 80 }, { name: 'CI/CD', level: 85 }, { name: 'Jenkins', level: 78 }], gradient: 'from-orange-500 to-amber-500', bg: 'bg-orange-500/20', text: 'text-orange-400' },
    { title: 'Tools', icon: Settings, skills: [{ name: 'Git', level: 95 }, { name: 'GitHub', level: 92 }, { name: 'GitLab', level: 85 }, { name: 'Bitbucket', level: 80 }, { name: 'Postman', level: 90 }, { name: 'VS Code', level: 95 }, { name: 'Figma', level: 75 }], gradient: 'from-yellow-500 to-orange-500', bg: 'bg-yellow-500/20', text: 'text-yellow-400' },
  ];

  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div ref={ref} initial="initial" animate={isInView ? 'animate' : 'initial'} variants={staggerContainer} className="text-center mb-16">
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4"><span className="gradient-text">Technical Skills</span></motion.h2>
          <motion.div variants={fadeInUp} className="w-24 h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div key={category.title} ref={ref} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.4, delay: categoryIndex * 0.05 }} className="glass-card rounded-2xl p-6 glow hover:scale-[1.02] transition-transform">
              <div className="flex items-center gap-4 mb-6">
                <div className={`p-3 rounded-xl ${category.bg}`}><category.icon className={category.text} size={24} /></div>
                <h3 className="text-lg font-bold">{category.title}</h3>
              </div>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div key={skill.name} initial={{ opacity: 0, x: -20 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.3, delay: 0.1 + skillIndex * 0.02 }}>
                    <div className="flex justify-between mb-1">
                      <span className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{skill.name}</span>
                      <span className={`text-xs font-semibold ${category.text}`}>{skill.level}%</span>
                    </div>
                    <div className={`h-2 rounded-full overflow-hidden ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-200'}`}>
                      <motion.div initial={{ width: 0 }} animate={isInView ? { width: `${skill.level}%` } : {}} transition={{ duration: 0.6, delay: 0.2 + skillIndex * 0.03 }} className={`h-full rounded-full bg-gradient-to-r ${category.gradient}`} />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Project Card Component
function ProjectCard({ project, onViewDetails }: { project: typeof projects[0]; onViewDetails: (project: typeof projects[0]) => void }) {
  const { theme } = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -10 }}
      className="glass-card rounded-2xl overflow-hidden glow group"
    >
      {/* Project Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${project.gradient} text-white`}>
            {project.industry.split(' ')[0]}
          </span>
        </div>
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-lg bg-gradient-to-br ${project.gradient}`}>
              <project.icon size={20} className="text-white" />
            </div>
            <h3 className="text-lg font-bold text-white truncate">{project.name}</h3>
          </div>
        </div>
      </div>

      {/* Project Content */}
      <div className="p-6">
        <p className={`text-sm mb-4 line-clamp-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
          {project.shortDescription}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.slice(0, 3).map((tech) => (
            <span key={tech} className="px-2 py-1 text-xs rounded-full bg-gradient-to-r from-pink-500/10 to-purple-500/10 text-gray-300 border border-white/10">
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="px-2 py-1 text-xs rounded-full bg-gray-500/10 text-gray-400">
              +{project.technologies.length - 3}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          {project.website !== '#' && (
            <motion.a
              href={project.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2 px-4 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 text-white text-sm font-medium flex items-center justify-center gap-2 hover:from-pink-600 hover:to-purple-600 transition-all"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Globe size={16} /> Visit
            </motion.a>
          )}
          <motion.button
            onClick={() => onViewDetails(project)}
            className={`flex-1 py-2 px-4 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all ${
              project.website === '#'
                ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white'
                : 'glass-card border border-pink-500/30 text-pink-400 hover:bg-pink-500/10'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Eye size={16} /> Details
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

// Project Modal Component
function ProjectModal({ project, onClose }: { project: typeof projects[0]; onClose: () => void }) {
  const { theme } = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className={`relative max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-3xl ${
          theme === 'dark' ? 'glass-card bg-[#0d0d1a]/95' : 'bg-white'
        } border border-pink-500/20`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full glass-card hover:bg-pink-500/20 transition-all z-10"
        >
          <X size={20} className="text-gray-400" />
        </button>

        {/* Project Image */}
        <div className="relative h-56 overflow-hidden rounded-t-3xl">
          <img src={project.image} alt={project.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          <div className="absolute bottom-4 left-4">
            <span className={`px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${project.gradient} text-white`}>
              {project.industry}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-xl bg-gradient-to-br ${project.gradient}`}>
              <project.icon size={24} className="text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold gradient-text">{project.name}</h2>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{project.industry}</p>
            </div>
          </div>

          <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>{project.description}</p>

          {/* Features */}
          <div>
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <Layers size={18} className="text-pink-400" />
              Key Features
            </h3>
            <ul className="grid grid-cols-2 gap-2">
              {project.features.map((feature, i) => (
                <li key={i} className={`flex items-center gap-2 text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                  <Check size={14} className="text-emerald-400 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Technologies */}
          <div>
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <Code size={18} className="text-cyan-400" />
              Technologies
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="px-3 py-1 rounded-full text-sm bg-gradient-to-r from-pink-500/10 to-purple-500/10 text-gray-300 border border-white/10">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div>
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <TrendingUp size={18} className="text-purple-400" />
              Project Statistics
            </h3>
            <div className="grid grid-cols-3 gap-4">
              {Object.entries(project.stats).map(([key, value]) => (
                <div key={key} className="glass-card rounded-xl p-3 text-center">
                  <div className="text-lg font-bold gradient-text">{value}</div>
                  <div className={`text-xs capitalize ${theme === 'dark' ? 'text-gray-500' : 'text-gray-600'}`}>{key}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Visit Website Button */}
          {project.website !== '#' && (
            <motion.a
              href={project.website}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 text-white font-medium flex items-center justify-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Globe size={18} /> Visit Website
            </motion.a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProjectsSection() {
  const { theme } = useTheme();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('All');
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.technologies.some(tech => tech.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesIndustry = selectedIndustry === 'All' || project.industry === selectedIndustry;
      return matchesSearch && matchesIndustry;
    });
  }, [searchQuery, selectedIndustry]);

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div ref={ref} initial="initial" animate={isInView ? 'animate' : 'initial'} variants={staggerContainer} className="text-center mb-16">
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Featured Projects</span>
          </motion.h2>
          <motion.div variants={fadeInUp} className="w-24 h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 mx-auto rounded-full" />
          <motion.p variants={fadeInUp} className={`mt-4 max-w-2xl mx-auto ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            Explore my portfolio of enterprise applications across healthcare, banking, e-commerce, and data center industries.
          </motion.p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex flex-col sm:flex-row gap-4 mb-10"
        >
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search projects by name, technology..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-12 pr-4 py-3 rounded-xl border transition-all ${
                theme === 'dark'
                  ? 'bg-white/5 border-pink-500/30 text-white placeholder-gray-500 focus:border-pink-500'
                  : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:border-pink-500'
              } outline-none focus:ring-2 focus:ring-pink-500/20`}
            />
          </div>

          {/* Filter */}
          <div className="relative">
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <select
              value={selectedIndustry}
              onChange={(e) => setSelectedIndustry(e.target.value)}
              className={`pl-12 pr-8 py-3 rounded-xl border appearance-none cursor-pointer transition-all ${
                theme === 'dark'
                  ? 'bg-white/5 border-pink-500/30 text-white focus:border-pink-500'
                  : 'bg-white border-gray-200 text-gray-900 focus:border-pink-500'
              } outline-none focus:ring-2 focus:ring-pink-500/20`}
            >
              {industries.map((industry) => (
                <option key={industry} value={industry} className="bg-gray-900">
                  {industry === 'All' ? 'All Industries' : industry}
                </option>
              ))}
            </select>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} onViewDetails={setSelectedProject} />
            ))}
          </AnimatePresence>
        </div>

        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>No projects found matching your criteria.</p>
          </motion.div>
        )}
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}

function ExperienceSection() {
  const { theme } = useTheme();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const experiences = [
    { company: 'Mphasis', role: 'Software Engineer', location: 'India', project: 'CareBridge Health', description: 'Healthcare platform providing virtual and home-based care.', achievements: ['Built Next.js SSR and SSG applications', 'Developed reusable React components', 'Integrated GraphQL and REST APIs', 'Optimized performance using lazy loading', 'Implemented CI/CD pipelines', 'Improved SEO and application speed'], techStack: ['React.js', 'Next.js', 'TypeScript', 'Redux Toolkit', 'Tailwind CSS', 'GraphQL', 'Jest', 'Cypress', 'AWS'], icon: Building, colorKey: 'blue' },
    { company: 'Mphasis', role: 'Software Engineer', location: 'India', project: 'ShopNexa', description: 'Enterprise E-Commerce Platform', achievements: ['Built scalable commerce applications', 'Implemented Adobe Commerce integrations', 'Developed headless commerce architecture', 'Improved SEO and page speed', 'Built responsive UI components'], techStack: ['React.js', 'Next.js', 'TypeScript', 'GraphQL', 'Magento 2', 'Tailwind CSS'], icon: Briefcase, colorKey: 'green' },
    { company: 'Accenture', role: 'Software Engineer', location: 'India', project: 'Global Banking & Finance System', description: 'Enterprise banking platform', achievements: ['Developed secure banking platform', 'Implemented SSR applications', 'Built reusable components', 'Managed application state', 'Integrated REST and GraphQL APIs', 'Improved performance by 30%'], techStack: ['React.js', 'Next.js', 'TypeScript', 'Redux Toolkit', 'GraphQL', 'AWS'], icon: Building, colorKey: 'purple' },
    { company: 'YondrOne', role: 'Software Engineer', location: 'India', project: 'Digital Data Center Platform', description: 'Enterprise data center management platform', achievements: ['Developed enterprise React applications', 'Built GraphQL integrations', 'Implemented AWS Lambda services', 'Developed SPA architecture', 'Worked in Agile teams'], techStack: ['React.js', 'JavaScript', 'GraphQL', 'AWS Lambda', 'Express.js'], icon: Server, colorKey: 'orange' },
  ];

  const colorMap: Record<string, {
    bg: string; text: string; border: string; hoverBorder: string;
    glow: string; gradient: string; dotGradient: string; tagBg: string;
  }> = {
    blue: {
      bg: 'bg-blue-500/20', text: 'text-blue-400', border: 'border-blue-500/30',
      hoverBorder: 'hover:border-blue-400', glow: 'hover:shadow-blue-500/25',
      gradient: 'from-blue-500 to-cyan-500', dotGradient: 'from-blue-500 to-cyan-400',
      tagBg: 'bg-blue-500/10',
    },
    green: {
      bg: 'bg-emerald-500/20', text: 'text-emerald-400', border: 'border-emerald-500/30',
      hoverBorder: 'hover:border-emerald-400', glow: 'hover:shadow-emerald-500/25',
      gradient: 'from-emerald-500 to-green-500', dotGradient: 'from-emerald-500 to-green-400',
      tagBg: 'bg-emerald-500/10',
    },
    purple: {
      bg: 'bg-purple-500/20', text: 'text-purple-400', border: 'border-purple-500/30',
      hoverBorder: 'hover:border-purple-400', glow: 'hover:shadow-purple-500/25',
      gradient: 'from-purple-500 to-indigo-500', dotGradient: 'from-purple-500 to-indigo-400',
      tagBg: 'bg-purple-500/10',
    },
    orange: {
      bg: 'bg-orange-500/20', text: 'text-orange-400', border: 'border-orange-500/30',
      hoverBorder: 'hover:border-orange-400', glow: 'hover:shadow-orange-500/25',
      gradient: 'from-orange-500 to-amber-500', dotGradient: 'from-orange-500 to-amber-400',
      tagBg: 'bg-orange-500/10',
    },
  };

  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div ref={ref} initial="initial" animate={isInView ? 'animate' : 'initial'} variants={staggerContainer} className="text-center mb-16">
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4"><span className="gradient-text">Work Experience</span></motion.h2>
          <motion.div variants={fadeInUp} className="w-24 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-orange-500 mx-auto rounded-full" />
        </motion.div>

        {/* Modern Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-orange-500 transform md:-translate-x-1/2 rounded-full" />

          {experiences.map((exp, index) => {
            const c = colorMap[exp.colorKey];
            return (
              <motion.div
                key={`${exp.company}-${exp.project}`}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className={`relative flex items-start gap-6 md:gap-12 mb-14 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Mobile timeline dot */}
                <div className="absolute left-6 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-br ${c.dotGradient} z-10 ring-4 ring-[#0d0d1a] shadow-lg md:hidden" style={{ top: '1.5rem' }} />

                {/* Desktop timeline dot */}
                <div className={`hidden md:block absolute left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-gradient-to-br ${c.dotGradient} z-10 ring-4 ring-[#0d0d1a] shadow-lg`} style={{ top: '2rem', boxShadow: `0 0 15px rgba(var-${exp.colorKey}), 0.4)` }} />

                {/* Content Card */}
                <div className={`flex-1 ml-14 md:ml-0 ${index % 2 === 0 ? '' : 'md:text-right'}`}>
                  <motion.div
                    whileHover={{ scale: 1.03, y: -4 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className={`glass-card rounded-2xl p-6 md:p-8 ${c.border} ${c.hoverBorder} border transition-all duration-300 ${c.glow} hover:shadow-2xl max-w-xl ${
                      index % 2 === 0 ? 'md:ml-auto' : 'md:mr-auto'
                    }`}
                  >
                    {/* Header */}
                    <div className={`flex items-center gap-3 mb-4 ${index % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${c.gradient}`}>
                        <exp.icon className="text-white" size={22} />
                      </div>
                      <div className={index % 2 === 0 ? '' : 'md:text-right'}>
                        <h3 className="text-xl font-bold">{exp.role}</h3>
                        <p className={`${c.text} font-semibold`}>{exp.company}</p>
                      </div>
                    </div>

                    {/* Project */}
                    <p className={`${c.text} font-semibold text-sm mb-3 flex items-center gap-1.5 ${index % 2 === 0 ? '' : 'md:flex-row-reverse md:justify-end'}`}>
                      <Briefcase size={14} />
                      {exp.project}
                    </p>

                    {/* Description */}
                    <p className={`text-sm mb-5 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{exp.description}</p>

                    {/* Achievements */}
                    <ul className={`space-y-2 mb-5 ${index % 2 === 0 ? '' : 'md:text-right'}`}>
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className={`text-sm flex items-start gap-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'} ${index % 2 === 0 ? '' : 'md:flex-row-reverse md:justify-end'}`}>
                          <Check size={14} className={`${c.text} mt-0.5 flex-shrink-0`} />
                          {achievement}
                        </li>
                      ))}
                    </ul>

                    {/* Tech Stack */}
                    <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? '' : 'md:justify-end'}`}>
                      {exp.techStack.map((tech) => (
                        <span key={tech} className={`px-2.5 py-1 text-xs font-medium rounded-full ${c.tagBg} ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} border ${c.border}`}>
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Location */}
                    <p className={`text-xs mt-5 flex items-center gap-1 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'} ${index % 2 === 0 ? '' : 'md:flex-row-reverse md:justify-end'}`}>
                      <MapPin size={12} />{exp.location}
                    </p>
                  </motion.div>
                </div>

                {/* Spacer for desktop alternating layout */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function AchievementsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const achievements = [
    { icon: Zap, title: '40% Faster', description: 'Improved page load speed', gradient: 'from-pink-500 to-rose-500', textColor: 'text-pink-400' },
    { icon: Users, title: '25% Increase', description: 'User engagement boost', gradient: 'from-purple-500 to-indigo-500', textColor: 'text-purple-400' },
    { icon: Server, title: '30% Reduction', description: 'API response times', gradient: 'from-cyan-500 to-blue-500', textColor: 'text-cyan-400' },
    { icon: Trophy, title: 'Mentorship', description: 'Mentored junior developers', gradient: 'from-orange-500 to-amber-500', textColor: 'text-orange-400' },
    { icon: Target, title: 'Turbopack', description: 'Modern build optimization', gradient: 'from-emerald-500 to-green-500', textColor: 'text-emerald-400' },
    { icon: Award, title: 'Enterprise Apps', description: '4+ major projects delivered', gradient: 'from-yellow-500 to-orange-500', textColor: 'text-yellow-400' },
  ];

  return (
    <section id="achievements" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-pink-500 rounded-full filter blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-purple-500 rounded-full filter blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div ref={ref} initial="initial" animate={isInView ? 'animate' : 'initial'} variants={staggerContainer} className="text-center mb-16">
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4"><span className="gradient-text">Key Achievements</span></motion.h2>
          <motion.div variants={fadeInUp} className="w-24 h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <motion.div key={achievement.title} ref={ref} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.4, delay: index * 0.05 }} whileHover={{ y: -5, scale: 1.02 }} className="glass-card rounded-2xl p-6 text-center group">
              <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${achievement.gradient} mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                <achievement.icon className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold gradient-text mb-2">{achievement.title}</h3>
              <p className={`${achievement.textColor} font-medium`}>{achievement.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function EducationSection() {
  const { theme } = useTheme();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="education" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div ref={ref} initial="initial" animate={isInView ? 'animate' : 'initial'} variants={staggerContainer} className="text-center mb-16">
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4"><span className="gradient-text">Education</span></motion.h2>
          <motion.div variants={fadeInUp} className="w-24 h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }} className="max-w-2xl mx-auto">
          <div className="glass-card rounded-3xl p-8 glow relative overflow-hidden border border-yellow-500/30">
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-yellow-500/20 to-transparent rounded-full filter blur-2xl" />
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-orange-500/20 to-transparent rounded-full filter blur-2xl" />

            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-yellow-500/20 to-orange-500/20">
                  <GraduationCap className="text-yellow-400" size={32} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Bachelor of Technology (B.Tech)</h3>
                  <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>Adarsh Management Institute of India</p>
                </div>
              </div>
              <div className={`flex items-center gap-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                <Calendar size={16} className="text-orange-400" />
                <span>2016 – 2020</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CertificationsSection() {
  const { theme } = useTheme();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const certifications = [
    { name: 'Advanced React and Redux', issuer: 'Udemy', icon: Code2, gradient: 'from-pink-500 to-rose-500' },
    { name: 'TypeScript Masterclass', issuer: 'Udemy', icon: Code, gradient: 'from-purple-500 to-indigo-500' },
    { name: 'Next.js & React Complete Guide', issuer: 'Udemy', icon: Server, gradient: 'from-cyan-500 to-blue-500' },
  ];

  return (
    <section id="certifications" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div ref={ref} initial="initial" animate={isInView ? 'animate' : 'initial'} variants={staggerContainer} className="text-center mb-16">
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4"><span className="gradient-text">Certifications</span></motion.h2>
          <motion.div variants={fadeInUp} className="w-24 h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {certifications.map((cert, index) => (
            <motion.div key={cert.name} ref={ref} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.4, delay: index * 0.1 }} whileHover={{ y: -5 }} className="glass-card rounded-2xl p-6 group">
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${cert.gradient} shadow-lg group-hover:scale-110 transition-transform`}>
                  <cert.icon className="text-white" size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-1 group-hover:gradient-text transition-all">{cert.name}</h3>
                  <p className={theme === 'dark' ? 'text-gray-400 text-sm' : 'text-gray-600 text-sm'}>{cert.issuer}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const { theme } = useTheme();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [fileUploading, setFileUploading] = useState(false);
  const [uploadedFileUrl, setUploadedFileUrl] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (file: File) => {
    if (!supabase) {
      alert('File upload requires Supabase configuration.');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('File size must be less than 5MB');
      return;
    }

    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
    if (!allowedTypes.includes(file.type)) {
      alert('Only images (JPEG, PNG, JPG, GIF), PDFs, Word documents, and text files are allowed');
      return;
    }

    setFileUploading(true);

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
      const filePath = `contact/${fileName}`;

      const { error: uploadError } = await supabase.storage.from('contact-attachments').upload(filePath, file);
      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage.from('contact-attachments').getPublicUrl(filePath);
      setUploadedFileUrl(publicUrl);
      setUploadedFile(file);
    } catch {
      alert('Failed to upload file. Please try again.');
      setUploadedFile(null);
    } finally {
      setFileUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Call the Edge Function
      const response = await fetch(`${SUPABASE_URL}/functions/v1/send-contact-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          message: formData.message,
          fileUrl: uploadedFileUrl || undefined,
          fileName: uploadedFile?.name || undefined,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
        setUploadedFile(null);
        setUploadedFileUrl('');if (supabase) {
          await supabase.from('contact_submissions').insert({
            name: formData.name,
            email: formData.email,
            message: `Phone: ${formData.phone}\nSubject: ${formData.subject}\n\n${formData.message}`,
            file_url: uploadedFileUrl || null,
            file_name: uploadedFile?.name || null,
          });
        }
      } else {
        throw new Error(result.error || 'Failed to send message');
      }
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const file = e.dataTransfer.files[0];
    if (file) handleFileUpload(file);
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div ref={ref} initial="initial" animate={isInView ? 'animate' : 'initial'} variants={staggerContainer} className="text-center mb-16">
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4"><span className="gradient-text">Get In Touch</span></motion.h2>
          <motion.div variants={fadeInUp} className="w-24 h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 mx-auto rounded-full" />
          <motion.p variants={fadeInUp} className={`mt-4 max-w-2xl mx-auto ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            Let's discuss how we can work together on your next project. HR representatives and recruiters are welcome to reach out with job opportunities.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <motion.div ref={ref} initial={{ opacity: 0, x: -50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.4 }}>
            <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-8 space-y-5 border border-pink-500/20">
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Your Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl border text-white placeholder-gray-500 focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 outline-none transition-all ${theme === 'dark' ? 'bg-white/5 border-pink-500/30' : 'bg-gray-100 border-gray-300 text-gray-900'}`}
                    placeholder="Your Name"
                    required
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Email Address *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl border text-white placeholder-gray-500 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all ${theme === 'dark' ? 'bg-white/5 border-purple-500/30' : 'bg-gray-100 border-gray-300 text-gray-900'}`}
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Phone Number</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl border text-white placeholder-gray-500 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all ${theme === 'dark' ? 'bg-white/5 border-cyan-500/30' : 'bg-gray-100 border-gray-300 text-gray-900'}`}
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Subject *</label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl border text-white placeholder-gray-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all ${theme === 'dark' ? 'bg-white/5 border-emerald-500/30' : 'bg-gray-100 border-gray-300 text-gray-900'}`}
                    placeholder="Job Opportunity / Project Inquiry"
                    required
                  />
                </div>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Message *</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  className={`w-full px-4 py-3 rounded-xl border text-white placeholder-gray-500 focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 outline-none transition-all resize-none ${theme === 'dark' ? 'bg-white/5 border-pink-500/30' : 'bg-gray-100 border-gray-300 text-gray-900'}`}
                  placeholder="Tell me about your project or job opportunity..."
                  required
                />
              </div>

              {/* File Upload */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Attachment (Optional)</label>
                <div
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${
                    theme === 'dark'
                      ? 'border-gray-600 hover:border-pink-500 bg-white/5'
                      : 'border-gray-300 hover:border-pink-500 bg-gray-50'
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".jpg,.jpeg,.png,.gif,.pdf,.doc,.docx,.txt"
                    onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
                    className="hidden"
                  />

                  {fileUploading ? (
                    <div className="flex items-center justify-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin text-pink-400" />
                      <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>Uploading...</span>
                    </div>
                  ) : uploadedFile ? (
                    <div className="flex items-center justify-center gap-2">
                      <FileText className="w-5 h-5 text-emerald-400" />
                      <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>{uploadedFile.name}</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setUploadedFile(null);
                          setUploadedFileUrl('');
                        }}
                        className="p-1 rounded-full hover:bg-red-500/20"
                      >
                        <XCircle size={16} className="text-red-400" />
                      </button>
                    </div>
                  ) : (
                    <div>
                      <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                      <p className={theme === 'dark' ? 'text-gray-400 text-sm' : 'text-gray-600 text-sm'}>
                        Drag & drop or click to upload
                      </p>
                      <p className={`text-xs mt-1 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'}`}>
                        PDF, DOC, DOCX, TXT, JPG, PNG, JPEG (max 5MB)
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting || fileUploading}
                className="w-full py-4 rounded-xl font-semibold bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 hover:from-pink-600 hover:via-purple-600 hover:to-cyan-600 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed text-white"
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Sending...
                  </>
                ) : submitStatus === 'success' ? (
                  <>
                    <CheckCircle size={18} />
                    Message Sent!
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </motion.button>

              {submitStatus === 'success' && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-emerald-400 text-center text-sm">
                  Your message has been sent successfully! I'll get back to you soon.
                </motion.p>
              )}

              {submitStatus === 'error' && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-400 text-center text-sm">
                  Failed to send message. Please try again or contact directly via email.
                </motion.p>
              )}
            </form>
          </motion.div>

          <motion.div ref={ref} initial={{ opacity: 0, x: 50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.4, delay: 0.1 }} className="space-y-6">
            <div className="glass-card rounded-3xl p-8 border border-pink-500/20">
              <h3 className="text-xl font-bold mb-6 gradient-text">Contact Information</h3>

              <div className="space-y-6">
                <a href={`mailto:${EMAIL}`} className={`flex items-center gap-4 transition-colors group ${theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}>
                  <div className="p-3 rounded-xl bg-pink-500/20 group-hover:bg-pink-500/30 transition-all">
                    <Mail className="text-pink-400" size={24} />
                  </div>
                  <div>
                    <p className={`text-sm ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'}`}>Email</p>
                    <p className="font-medium">{EMAIL}</p>
                  </div>
                </a>

                <a href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`} className={`flex items-center gap-4 transition-colors group ${theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}>
                  <div className="p-3 rounded-xl bg-purple-500/20 group-hover:bg-purple-500/30 transition-all">
                    <Phone className="text-purple-400" size={24} />
                  </div>
                  <div>
                    <p className={`text-sm ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'}`}>Phone</p>
                    <p className="font-medium">{PHONE_NUMBER}</p>
                  </div>
                </a>

                <div className={`flex items-center gap-4 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  <div className="p-3 rounded-xl bg-cyan-500/20">
                    <MapPin className="text-cyan-400" size={24} />
                  </div>
                  <div>
                    <p className={`text-sm ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'}`}>Location</p>
                    <p className="font-medium">Bangalore, India</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-3xl p-8 border border-purple-500/20">
              <h3 className="text-xl font-bold mb-6 gradient-text">Connect With Me</h3>

              <div className="grid grid-cols-3 gap-4">
                <motion.a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="py-4 rounded-xl glass-card hover:bg-pink-500/20 transition-all flex flex-col items-center justify-center gap-2 text-gray-300 hover:text-pink-400" whileHover={{ y: -3 }}>
                  <Linkedin size={28} />
                  <span className="font-medium text-sm">LinkedIn</span>
                </motion.a>
                <motion.a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="py-4 rounded-xl glass-card hover:bg-purple-500/20 transition-all flex flex-col items-center justify-center gap-2 text-gray-300 hover:text-purple-400" whileHover={{ y: -3 }}>
                  <Github size={28} />
                  <span className="font-medium text-sm">GitHub</span>
                </motion.a>
                <motion.a href={`mailto:${EMAIL}`} className="py-4 rounded-xl glass-card hover:bg-cyan-500/20 transition-all flex flex-col items-center justify-center gap-2 text-gray-300 hover:text-cyan-400" whileHover={{ y: -3 }}>
                  <Mail size={28} />
                  <span className="font-medium text-sm">Email</span>
                </motion.a>
              </div>
            </div>

            {/* HR/Recruiter Info */}
            <div className="glass-card rounded-3xl p-6 border border-emerald-500/20 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-emerald-500/20">
                  <Briefcase className="text-emerald-400" size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-2 text-emerald-400">For HR & Recruiters</h4>
                  <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                    I'm open to new opportunities. Feel free to attach your job descriptions, requirements documents, or any relevant materials. I'll respond within 24 hours.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FloatingContactButton() {
  return (
    <motion.a
      href="#contact"
      onClick={(e) => { e.preventDefault(); smoothScrollTo('contact'); }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, duration: 0.3 }}
      whileHover={{ scale: 1.1, rotate: 10 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-50 p-4 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 shadow-lg shadow-pink-500/30 flex items-center justify-center animate-pulse"
    >
      <Mail size={24} className="text-white" />
    </motion.a>
  );
}

function Footer() {
  const { theme } = useTheme();

  return (
    <footer className="py-12 border-t border-white/10 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute bottom-0 left-1/4 w-64 h-32 bg-pink-500 rounded-full filter blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-32 bg-cyan-500 rounded-full filter blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="flex justify-center mb-4">
          <MKLogo />
        </div>
        <p className={`text-sm mb-6 max-w-md mx-auto ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
          Senior React Developer | Building scalable, high-performance web applications
        </p>

        <div className="flex justify-center gap-4 mb-8">
          <motion.a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl glass-card hover:bg-pink-500/20 transition-all text-gray-400 hover:text-pink-400" whileHover={{ y: -3 }}>
            <Linkedin size={20} />
          </motion.a>
          <motion.a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl glass-card hover:bg-purple-500/20 transition-all text-gray-400 hover:text-purple-400" whileHover={{ y: -3 }}>
            <Github size={20} />
          </motion.a>
          <motion.a href={`mailto:${EMAIL}`} className="p-3 rounded-xl glass-card hover:bg-cyan-500/20 transition-all text-gray-400 hover:text-cyan-400" whileHover={{ y: -3 }}>
            <Mail size={20} />
          </motion.a>
        </div>

        <div className={`pt-8 border-t ${theme === 'dark' ? 'border-white/10' : 'border-gray-200'} text-sm ${theme === 'dark' ? 'text-gray-500' : 'text-gray-600'}`}>
          <p>© {new Date().getFullYear()} Mallikarjun. All rights reserved.</p>
          <p className="mt-2">Built with React, TypeScript, Tailwind CSS & Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}

export default App;
