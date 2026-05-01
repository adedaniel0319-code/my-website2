/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Dumbbell, 
  Bolt, 
  Activity, 
  CheckCircle2, 
  ArrowRight, 
  Menu, 
  X,
  Instagram,
  Facebook,
  Twitter,
  MapPin,
  Mail,
  Share2,
  Check,
  MessageCircle,
  Phone
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const navLinks = [
  { name: 'Programs', href: '#programs' },
  { name: 'Trainers', href: '#trainers' },
  { name: 'Membership', href: '#membership' },
  { name: 'About', href: '#about' },
];

const stats = [
  { label: 'Active Members', value: '152+' },
  { label: 'Expert Programs', value: '16+' },
  { label: 'Gym Access', value: '24/7' },
  { label: 'Success Rate', value: '100%' },
];

const programs = [
  {
    title: 'Strength Training',
    description: 'Heavy-lifting protocols focused on progressive overload and structural hypertrophy. Perfect for building raw power.',
    icon: <Dumbbell className="w-8 h-8" />,
    category: 'STRENGTH'
  },
  {
    title: 'Elite Cardio/HIIT',
    description: 'High-intensity metabolic conditioning designed to maximize caloric burn and improve anaerobic threshold.',
    icon: <Bolt className="w-8 h-8" />,
    category: 'HIIT'
  },
  {
    title: 'Yoga & Mobility',
    description: 'Advanced mobility and recovery sessions to ensure joint health and functional flexibility for peak longevity.',
    icon: <Activity className="w-8 h-8" />,
    category: 'RECOVERY'
  }
];

const trainers = [
  {
    name: 'Marcus Thorne',
    role: 'STRENGTH LEAD',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800'
  },
  {
    name: 'Sarah Vance',
    role: 'HIIT SPECIALIST',
    image: '/image 1.jpg'
  },
  {
    name: 'Jaxson Reed',
    role: 'POWERLIFTING',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=800'
  },
  {
    name: 'Elena Kosta',
    role: 'MOBILITY COACH',
    image: '/image2.jpg'
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [isWhatsappOpen, setIsWhatsappOpen] = useState(false);

  const heroWords = ["BODY", "HEALTH", "MIND", "STRENGTH"];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    const wordTimer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % heroWords.length);
    }, 2500);

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(wordTimer);
    };
  }, []);

  return (
    <div className="min-h-screen bg-transparent text-[#e0e0e0] font-sans selection:bg-[#a3e635]/30 selection:text-white">
      {/* Header */}
      <header 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? 'glass border-b border-white/10 py-4' : 'bg-transparent py-8'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="text-2xl font-black italic tracking-tighter neon-text-lime">GYMJUNKIES</div>
          
          <div className="hidden md:flex gap-10 items-center">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href}
                className="text-[10px] font-black uppercase tracking-widest hover:neon-text-lime transition-all"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsJoinModalOpen(true)}
              className="hidden sm:block glass neon-border-lime text-[#a3e635] px-6 py-2 rounded-lg font-black text-[10px] uppercase tracking-widest hover:bg-[#a3e635]/10 active:scale-95 transition-all"
            >
              Join Force
            </button>
            <button 
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full glass border-b border-white/10 md:hidden overflow-hidden"
            >
              <div className="flex flex-col p-6 gap-4">
                {navLinks.map((link) => (
                  <a 
                    key={link.name}
                    href={link.href}
                    className="text-[10px] font-black tracking-widest uppercase"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                ))}
                <button 
                  onClick={() => { setIsMenuOpen(false); setIsJoinModalOpen(true); }}
                  className="w-full glass neon-border-lime text-[#a3e635] py-4 rounded-xl font-black uppercase tracking-widest text-[10px] mt-4"
                >
                  Initialize Membership
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

        {/* Join Modal Overlay */}
        <AnimatePresence>
          {isJoinModalOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsJoinModalOpen(false)}
                className="absolute inset-0 bg-[#050507]/90 backdrop-blur-sm"
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative w-full max-w-md glass p-10 rounded-2xl neon-border-lime shadow-[0_0_50px_rgba(163,230,53,0.15)]"
              >
                <button 
                  onClick={() => setIsJoinModalOpen(false)}
                  className="absolute top-6 right-6 text-white/40 hover:text-[#a3e635] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                
                <div className="label-tech mb-2">Protocol: Access</div>
                <h2 className="text-3xl font-black neon-text-lime uppercase tracking-tighter mb-8">Join the Force</h2>
                
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label className="label-tech mb-2 block">Full Designation</label>
                    <input 
                      required
                      type="text" 
                      placeholder="ENTER FULL NAME"
                      className="w-full glass border border-white/10 rounded-lg p-4 font-mono text-sm tracking-widest focus:outline-none focus:neon-border-lime transition-all uppercase"
                    />
                  </div>
                  <div>
                    <label className="label-tech mb-2 block">Communication Hub</label>
                    <input 
                      required
                      type="email" 
                      placeholder="EMAIL ADDRESS"
                      className="w-full glass border border-white/10 rounded-lg p-4 font-mono text-sm tracking-widest focus:outline-none focus:neon-border-lime transition-all uppercase"
                    />
                  </div>
                  <div>
                    <label className="label-tech mb-2 block">Mobile Link</label>
                    <input 
                      required
                      type="tel" 
                      placeholder="PHONE NUMBER"
                      className="w-full glass border border-white/10 rounded-lg p-4 font-mono text-sm tracking-widest focus:outline-none focus:neon-border-lime transition-all uppercase"
                    />
                  </div>
                  
                  <button className="w-full py-5 glass neon-border-lime text-[#a3e635] font-black uppercase tracking-[0.3em] text-[10px] shadow-[0_0_20px_rgba(163,230,53,0.2)] hover:scale-105 active:scale-95 transition-all mt-8">
                    Authorize Initialization
                  </button>
                  <p className="text-[8px] font-mono text-white/20 text-center uppercase tracking-widest mt-4">
                    Secure transmission guaranteed • Aether-Gym v.1.0
                  </p>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=2000" 
              alt="Gym Interior"
              className="w-full h-full object-cover opacity-20 grayscale brightness-50"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#050507] via-[#050507]/90 to-transparent"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="h-[1px] w-12 bg-[#a3e635]"></div>
                <span className="text-[#a3e635]/60 font-mono text-[10px] tracking-[0.4em] uppercase">
                  Protocol: Transcendence
                </span>
              </div>
              <h1 className="text-4xl sm:text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter mb-8 neon-text-lime uppercase">
                TRANSFORM <br />
                YOUR <span className="relative inline-block min-w-[200px] sm:min-w-[320px]">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={heroWords[wordIndex]}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                      className="absolute left-0 italic"
                    >
                      {heroWords[wordIndex]}
                    </motion.span>
                  </AnimatePresence>
                  <span className="invisible italic">{heroWords[3]}</span>
                </span> <br />
                &amp; LIFE
              </h1>
              <p className="text-lg text-white/60 mb-10 max-w-xl leading-relaxed font-light">
                Initializing physical reconfiguration. Access elite training infrastructure and peer-to-peer coaching networks today.
              </p>
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => setIsJoinModalOpen(true)}
                  className="glass neon-border-lime text-[#a3e635] px-10 py-5 rounded-lg font-black text-xs uppercase tracking-widest hover:bg-[#a3e635]/10 active:scale-95 transition-all"
                >
                  Access Portal
                </button>
                <button className="border border-white/10 text-white/40 px-10 py-5 rounded-lg font-black text-xs uppercase tracking-widest hover:border-white/30 transition-all">
                  Analyze Protocol
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="relative z-20 -mt-16 max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div 
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.05, borderColor: 'rgba(163, 230, 53, 0.5)' }}
                className="glass p-8 rounded-lg text-center flex flex-col items-center justify-center border border-white/5 transition-all duration-300"
              >
                <div className="text-[10px] font-mono text-white/40 uppercase tracking-[0.2em] mb-2">{stat.label}</div>
                <div className="text-4xl font-mono font-bold neon-text-lime">{stat.value}</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Programs Section */}
        <section id="programs" className="py-20 lg:py-32 max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 lg:mb-20 gap-8">
            <div className="max-w-xl">
              <div className="label-tech mb-4">Functional Modules</div>
              <h2 className="text-5xl font-black tracking-tighter mb-4 neon-text-lime uppercase">ELITE PROGRAMS</h2>
              <p className="text-white/50 text-lg font-light leading-relaxed">Scientifically designed training protocols tailored to your specific physiological goals.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {['STRENGTH', 'HIIT', 'RECOVERY'].map(tag => (
                <span key={tag} className="glass border border-white/10 px-6 py-2 rounded-md text-[10px] font-bold tracking-widest text-white/40">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {programs.map((program, i) => (
              <motion.div 
                key={program.title}
                whileHover={{ scale: 1.02 }}
                className="glass p-10 rounded-lg group hover:neon-border-lime transition-all"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="w-12 h-12 glass border border-[#a3e635]/20 rounded-md flex items-center justify-center mb-8 text-[#a3e635]">
                  {program.icon}
                </div>
                <div className="label-tech mb-2">Module {i + 1}</div>
                <h3 className="text-2xl font-black mb-4 group-hover:neon-text-lime transition-colors">
                  {program.title}
                </h3>
                <p className="text-white/40 mb-8 leading-relaxed text-sm font-light">
                  {program.description}
                </p>
                <a href="#" className="inline-flex items-center gap-2 text-[#a3e635] font-black uppercase tracking-widest text-[9px] group/link">
                  Execute <ArrowRight className="w-3 h-3 group-hover/link:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            ))}
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 lg:py-32 relative">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-lg overflow-hidden relative z-10 glass neon-border-lime p-2">
                <img 
                  src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=1200" 
                  alt="Elite Equipment"
                  className="w-full h-full object-cover rounded-md opacity-80"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 sm:-bottom-8 sm:-right-8 glass p-6 sm:p-10 rounded-lg z-20 neon-border-lime max-w-[200px] sm:max-w-[280px]">
                <div className="label-tech mb-2">Since Phase 01</div>
                <div className="neon-text-lime font-black text-3xl sm:text-5xl mb-3 font-mono">2018</div>
                <p className="text-white font-black leading-tight uppercase tracking-widest text-[10px] opacity-70">
                  Leading the revolution in performance-based fitness coaching.
                </p>
              </div>
            </div>

            <div>
              <div className="label-tech mb-6">Core Philosophy</div>
              <h2 className="text-5xl md:text-6xl font-black tracking-tighter mb-10 leading-[1.1] uppercase">
                BUILT FOR THE <br />
                <span className="neon-text-lime italic">RELENTLESS</span>
              </h2>
              <div className="space-y-6 text-white/50 text-lg leading-relaxed mb-12 font-light">
                <p>
                  Our ecosystem for excellence is rooted in the belief that everyone has untapped potential waiting to be unleashed through disciplined training.
                </p>
                <p>
                  Facility features competition-grade equipment, biometric tracking technology, and an atmosphere that demands your absolute best.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {[
                  'Competition Grade Hardware',
                  'Biometric Stream Delta',
                  'Certified Strategic Coaches'
                ].map(item => (
                  <div key={item} className="flex items-center gap-4 glass p-4 rounded-md">
                    <div className="status-dot"></div>
                    <span className="font-black text-white/80 uppercase tracking-widest text-[10px]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Trainers Section */}
        <section id="trainers" className="py-20 lg:py-32 max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 lg:mb-24">
            <div className="label-tech mb-4">Elite Human Assets</div>
            <h2 className="text-5xl font-black tracking-tighter mb-4 uppercase neon-text-lime">MEET THE ELITE</h2>
            <p className="text-white/40 max-w-2xl mx-auto text-lg font-light italic">
              Our specialists are precision-engineered to guide your transformation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {trainers.map((trainer, i) => (
              <motion.div 
                key={trainer.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative h-[500px] rounded-lg overflow-hidden glass neon-border-lime p-2"
              >
                <div className="w-full h-full relative overflow-hidden rounded-md">
                  <img 
                    src={trainer.image} 
                    alt={trainer.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-transparent to-transparent opacity-90"></div>
                  <div className="absolute bottom-8 left-8">
                    <h4 className="text-xl font-black uppercase tracking-tight text-white mb-2">{trainer.name}</h4>
                    <div className="inline-block glass border border-[#a3e635]/30 text-[#a3e635] text-[8px] font-black px-3 py-1 rounded-sm uppercase tracking-widest">
                      {trainer.role}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Membership Section */}
        <section id="membership" className="py-20 lg:py-32 bg-[#050507]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16 lg:mb-24">
              <div className="label-tech mb-4">Tier Selection</div>
              <h2 className="text-5xl font-black tracking-tighter mb-4 neon-text-lime uppercase">MEMBERSHIP TIERS</h2>
              <p className="text-white/40 text-lg font-light">Select the operational tier that matching your ambition.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
              {/* Basic */}
              <motion.div 
                whileHover={{ y: -8, scale: 1.02, borderColor: 'rgba(163, 230, 53, 0.6)' }}
                className="glass p-12 rounded-lg flex flex-col group transition-all duration-300 border border-transparent hover:shadow-[0_0_40px_rgba(163,230,53,0.1)]"
              >
                <h3 className="text-xl font-black mb-2 uppercase opacity-60 group-hover:opacity-100 group-hover:text-[#a3e635] transition-all">Level 01</h3>
                <div className="flex items-baseline gap-1 mb-12">
                  <span className="text-6xl font-mono font-bold group-hover:neon-text-lime transition-all">$49</span>
                  <span className="text-white/30 font-bold text-xs">/DEC</span>
                </div>
                <ul className="space-y-6 mb-16 flex-grow">
                  {[
                    { label: 'Standard Portal Access', active: true },
                    { label: 'Group Sync Sessions', active: true },
                    { label: 'Basic Sanitization', active: true },
                    { label: 'Full 24/7 Connectivity', active: false },
                  ].map((feature, i) => (
                    <li key={i} className={`flex gap-4 items-center transition-opacity ${feature.active ? 'text-white/60' : 'opacity-20'}`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${feature.active ? 'bg-[#a3e635] shadow-[0_0_8px_#a3e635]' : 'bg-white/40'}`}></div>
                      <span className="font-bold text-[10px] uppercase tracking-widest">{feature.label}</span>
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={() => setIsJoinModalOpen(true)}
                  className="w-full py-5 rounded-md glass text-white/60 font-black uppercase tracking-[0.2em] text-[10px] hover:neon-text-lime hover:neon-border-lime transition-all"
                >
                  Initialize
                </button>
              </motion.div>

              {/* Pro */}
              <motion.div 
                whileHover={{ y: -8, scale: 1.05, borderColor: 'rgba(163, 230, 53, 0.8)' }}
                className="glass p-12 rounded-xl border-[#a3e635]/40 relative lg:shadow-[0_0_50px_rgba(163,230,53,0.15)] lg:scale-105 z-10 flex flex-col border transition-all duration-300"
              >
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 glass border border-[#a3e635]/50 text-[#a3e635] px-6 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.3em] shadow-[0_0_15px_rgba(163,230,53,0.2)]">
                  Recommended Tier
                </div>
                <h3 className="text-xl font-black mb-2 uppercase neon-text-lime">Level 02</h3>
                <div className="flex items-baseline gap-1 mb-12">
                  <span className="text-7xl font-mono font-bold neon-text-lime">$89</span>
                  <span className="text-white/30 font-bold text-xs">/DEC</span>
                </div>
                <ul className="space-y-6 mb-16 flex-grow">
                  {[
                    'Everything in Lvl 01',
                    'Full 24/7 Connectivity',
                    'Biometric Stream Delta',
                    '1x Personal Sync Session',
                  ].map((feature, i) => (
                    <li key={i} className="flex gap-4 items-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#a3e635] shadow-[0_0_10px_#a3e635]"></div>
                      <span className="font-black text-white text-[10px] uppercase tracking-widest">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={() => setIsJoinModalOpen(true)}
                  className="w-full py-5 rounded-md glass neon-border-lime text-[#a3e635] font-black uppercase tracking-[0.3em] text-[10px] shadow-[0_0_20px_rgba(163,230,53,0.2)] hover:scale-105 active:scale-95 transition-all"
                >
                  Select Protocol
                </button>
              </motion.div>

              {/* Elite */}
              <motion.div 
                whileHover={{ y: -8, scale: 1.02, borderColor: 'rgba(163, 230, 53, 0.6)' }}
                className="glass p-12 rounded-lg flex flex-col group transition-all duration-300 border border-transparent hover:shadow-[0_0_40px_rgba(163,230,53,0.1)]"
              >
                <h3 className="text-xl font-black mb-2 uppercase opacity-60 group-hover:opacity-100 group-hover:text-[#a3e635] transition-all">Level 03</h3>
                <div className="flex items-baseline gap-1 mb-12">
                  <span className="text-6xl font-mono font-bold group-hover:neon-text-lime transition-all">$149</span>
                  <span className="text-white/30 font-bold text-xs">/DEC</span>
                </div>
                <ul className="space-y-6 mb-16 flex-grow">
                  {[
                    'Everything in Lvl 02',
                    'Unlimited Sync Cycles',
                    'Strategic Nutrition Flow',
                    'VIP Isolation Zone',
                  ].map((feature, i) => (
                    <li key={i} className="flex gap-4 items-center text-white/60">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#a3e635] shadow-[0_0_8px_#a3e635]"></div>
                      <span className="font-bold text-[10px] uppercase tracking-widest">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={() => setIsJoinModalOpen(true)}
                  className="w-full py-5 rounded-md glass text-white/60 font-black uppercase tracking-[0.2em] text-[10px] hover:neon-text-lime hover:neon-border-lime transition-all"
                >
                  Initialize
                </button>
              </motion.div>
            </div>
          </div>
        </section>
        {/* CTA Section */}
        <section className="py-40 relative overflow-hidden text-center">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#a3e635]/5 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1583454110551-21f2fa20019b?auto=format&fit=crop&q=80&w=2000" 
              alt="Background CTA"
              className="w-full h-full object-cover opacity-10 grayscale brightness-50"
            />
            <div className="absolute inset-0 bg-[#050507]/90"></div>
          </div>
          
          <div className="relative z-10 max-w-4xl mx-auto px-6">
            <div className="label-tech mb-8 neon-text-green">Transmission Pulse // Active</div>
            <h2 className="text-4xl sm:text-6xl md:text-[100px] lg:text-[12rem] font-black leading-[0.85] tracking-tighter mb-12 uppercase">
              START YOUR <br />
              <span className="italic neon-text-lime drop-shadow-[0_0_30px_rgba(163,230,53,0.3)]">JOURNEY</span> TODAY
            </h2>
            <p className="text-white/40 text-xl mb-16 max-w-2xl mx-auto font-light leading-relaxed">
               Initializing final handshake. Join the elite Aether-Gym node and begin your data-driven physical upgrade.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button 
                onClick={() => setIsJoinModalOpen(true)}
                className="glass neon-border-lime text-[#a3e635] px-16 py-7 rounded-lg font-black text-xs uppercase tracking-[0.3em] hover:scale-105 hover:bg-[#a3e635]/10 transition-all shadow-[0_0_50px_rgba(163,230,53,0.2)]"
              >
                JOIN NODE
              </button>
              <button className="border border-white/10 text-white/40 px-16 py-7 rounded-lg font-black text-xs uppercase tracking-[0.3em] hover:bg-white/5 transition-all">
                REQUEST DATA
              </button>
            </div>
            <div className="mt-20 text-[8px] font-mono text-white/10 tracking-[1em] uppercase">
              Secure Interface Established
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#050507] border-t border-white/5 py-32 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#a3e635]/50 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-20">
            <div className="text-center md:text-left">
              <div className="text-3xl font-black italic tracking-tighter neon-text-lime mb-4">GYMJUNKIES</div>
              <p className="text-white/20 text-[10px] max-w-xs font-mono uppercase tracking-widest leading-loose">
                SYSTEM ID: 48531964710 <br />
                © 2024 ELITE PERFORMANCE ENGINE. <br />
                BUILT FOR THE REVOLENTLESS.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-16">
              <div className="flex flex-col items-center md:items-start gap-6">
                <span className="label-tech">Directory</span>
                <div className="flex flex-col gap-4 text-[10px] font-black uppercase tracking-widest text-white/40">
                  {navLinks.map(link => (
                    <a key={link.name} href={link.href} className="hover:neon-text-lime transition-all">{link.name}</a>
                  ))}
                </div>
              </div>
              <div className="flex flex-col items-center md:items-start gap-6">
                <span className="label-tech">Social Array</span>
                <div className="flex gap-6">
                  {[
                    { Icon: Instagram, href: 'https://instagram.com' },
                    { Icon: Facebook, href: 'https://facebook.com' },
                    { Icon: Twitter, href: 'https://twitter.com' }
                  ].map(({ Icon, href }, i) => (
                    <a 
                      key={i} 
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 glass rounded-full flex items-center justify-center hover:neon-text-lime transition-all cursor-pointer group"
                    >
                      <Icon className="w-4 h-4 opacity-40 group-hover:opacity-100" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 justify-center relative">
              {/* WhatsApp Confirmation Card */}
              <AnimatePresence>
                {isWhatsappOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute bottom-20 left-1/2 -translate-x-1/2 w-[280px] max-w-[calc(100vw-2rem)] glass p-6 rounded-xl border border-[#a3e635]/30 z-50 shadow-[0_0_30px_rgba(163,230,53,0.1)]"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="label-tech">Secure Uplink</div>
                      <button onClick={() => setIsWhatsappOpen(false)} className="text-white/20 hover:text-[#a3e635]">
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                    <p className="text-white text-[10px] font-mono tracking-wider uppercase mb-6 leading-relaxed">
                      You are about to establish a direct WhatsApp connection with <span className="text-[#a3e635]">OPERATOR DANIEL</span>.
                    </p>
                    <a 
                      href="https://wa.me/2348150277864" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      onClick={() => setIsWhatsappOpen(false)}
                      className="block w-full py-3 glass neon-border-lime text-[#a3e635] text-center font-black uppercase tracking-[0.2em] text-[10px] hover:scale-105 transition-all"
                    >
                      Accept Handshake
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Location Card */}
              <AnimatePresence>
                {isLocationOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute bottom-20 left-1/2 -translate-x-1/2 w-64 max-w-[calc(100vw-2rem)] glass p-6 rounded-xl border border-[#a3e635]/30 z-50 text-center shadow-[0_0_30px_rgba(163,230,53,0.1)]"
                  >
                    <div className="label-tech mb-2">Base Coordinates</div>
                    <p className="text-white text-xs font-mono tracking-wider uppercase font-bold">
                      No 18, Shagamu Street, <br /> Ikeja
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div 
                onClick={() => { setIsWhatsappOpen(!isWhatsappOpen); setIsLocationOpen(false); }}
                title="WhatsApp Contact"
                className={`w-16 h-16 glass rounded-md flex items-center justify-center transition-colors cursor-pointer border border-white/5 group ${isWhatsappOpen ? 'neon-text-lime border-[#a3e635]/30 shadow-[0_0_15px_rgba(163,230,53,0.2)]' : 'text-white/20 hover:neon-text-lime'}`}
              >
                <Phone className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </div>

              <div 
                onClick={() => { setIsLocationOpen(!isLocationOpen); setIsWhatsappOpen(false); }}
                title="Location Details"
                className={`w-16 h-16 glass rounded-md flex items-center justify-center transition-colors cursor-pointer border border-white/5 group ${isLocationOpen ? 'neon-text-lime border-[#a3e635]/30 shadow-[0_0_15px_rgba(163,230,53,0.2)]' : 'text-white/20 hover:neon-text-lime'}`}
              >
                <MapPin className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </div>

              <a 
                href="mailto:danielorg@gmail.com"
                title="Email Transmission"
                className="w-16 h-16 glass rounded-md flex items-center justify-center text-white/20 hover:neon-text-lime transition-colors cursor-pointer border border-white/5 group"
              >
                <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>
          
          <div className="text-center pt-20 text-[9px] font-mono font-bold text-white/10 uppercase tracking-[1em]">
            // END TRANSMISSION // AETHER OS // GYMJUNKIES
          </div>
        </div>
      </footer>
    </div>
  );
}
