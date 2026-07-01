/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  Brain,
  Cloud,
  BarChart3,
  Compass,
  Cpu,
  GitBranch,
  Shield,
  Network,
  Wallet,
  Stethoscope,
  ShoppingBag,
  Factory,
  Radio,
  Truck,
  Building2,
  ArrowRight,
  ChevronRight,
  Check,
  Award,
  Terminal,
  Briefcase,
  Users,
  CheckCircle2,
  Heart,
  Info,
  Lock,
  Plus,
  Minus,
  Sparkles,
  TrendingUp,
  FileText,
  Search,
  ChevronDown,
  ShieldAlert
} from 'lucide-react';

import {
  SERVICES,
  INDUSTRIES,
  STATS,
  OFFICE_LOCATIONS,
  INSIGHTS,
  PARTNERS,
  LEADERSHIP,
  CAREERS_LIST
} from './data';

import Header from './components/Header';
import Footer from './components/Footer';
import AIChatBot from './components/AIChatBot';
import EnterpriseDashboard from './components/EnterpriseDashboard';
import GlobalOfficesMap from './components/GlobalOfficesMap';
import ContactForm from './components/ContactForm';
import CaseStudiesFilter from './components/CaseStudiesFilter';
import CareersPortal from './components/CareersPortal';
import InteractiveTechStack from './components/InteractiveTechStack';

// Lucide Icon mapper for dynamic database rendering
const IconMap: { [key: string]: any } = {
  Brain,
  Cloud,
  BarChart3,
  Compass,
  Cpu,
  GitBranch,
  Shield,
  Network,
  Wallet,
  Stethoscope,
  ShoppingBag,
  Factory,
  Radio,
  Truck,
  Building2
};

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>('home');
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [cookieConsent, setCookieConsent] = useState<boolean>(() => {
    return localStorage.getItem('cookie_consent_secured') === 'true';
  });
  const [insightCategory, setInsightCategory] = useState<string>('All');
  const [insightSearch, setInsightSearch] = useState<string>('');
  const [activePartnerTier, setActivePartnerTier] = useState<string>('All');

  // Animated rotating titles on the Home Hero
  const [heroIndex, setHeroIndex] = useState(0);
  const heroSpecialities = [
    'Cognitive AI Automations',
    'Resilient Cloud Topologies',
    'Elite SRE DevOps Pipelines',
    'Impenetrable Security Frameworks'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroSpecialities.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  // Update dark mode classes
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Handle virtual route changes & scroll to top
  const handleNavigate = (path: string) => {
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const saveCookieConsent = () => {
    localStorage.setItem('cookie_consent_secured', 'true');
    setCookieConsent(true);
  };

  // Render breadcrumbs helper
  const renderBreadcrumbs = () => {
    const parts = currentPath.split('/');
    return (
      <div className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200/40 dark:border-slate-800/60 py-3 px-6">
        <div className="max-w-7xl mx-auto flex items-center space-x-2 text-xs font-mono text-slate-500 dark:text-slate-400">
          <button onClick={() => handleNavigate('home')} className="hover:text-[#2F80ED] cursor-pointer transition-colors">HOME</button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
          <span className="uppercase text-slate-400">{parts[0]}</span>
          {parts[1] && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
              <span className="uppercase text-[#2F80ED] font-bold">{parts[1].replace('-', ' ')}</span>
            </>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#07111F] text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300 pt-[72px]">
      
      {/* Floating Diagnostics chat Advisor */}
      <AIChatBot />

      {/* Global Navigation Header */}
      <Header
        currentPath={currentPath}
        onNavigate={handleNavigate}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* Breadcrumbs for Subpages */}
      {currentPath !== 'home' && renderBreadcrumbs()}

      {/* RENDER PAGES CONDITIONALLY */}
      <main className="animate-fade-in">
        
        {/* ================= HOME PAGE ================= */}
        {currentPath === 'home' && (
          <div className="space-y-24">
            
            {/* Hero Section */}
            <section className="relative overflow-hidden py-16 sm:py-24 bg-gradient-to-b from-slate-50 via-white to-white dark:from-[#081324] dark:to-[#07111F]">
              {/* Decorative radial gradients */}
              <div className="absolute inset-0 bg-[radial-gradient(#2f80ed12_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>
              <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

              <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
                <div className="lg:col-span-6 space-y-6 text-left">
                  <div className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/40 rounded-full">
                    <Sparkles className="w-3.5 h-3.5 text-[#2F80ED]" />
                    <span className="text-[10px] sm:text-xs font-mono font-bold tracking-wider text-[#2F80ED] uppercase">COGNITIVE ENTERPRISE SYSTEMS</span>
                  </div>

                  <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-tight">
                    Architecting Resilient <br />
                    <span className="text-gradient">Digital Futures</span>
                  </h1>

                  {/* Dynamic rotating subheader */}
                  <div className="h-8 flex items-center">
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-mono font-bold flex items-center space-x-2">
                      <span className="w-1.5 h-4 bg-[#00C2FF] block rounded"></span>
                      <span>Delivery of {heroSpecialities[heroIndex]}</span>
                    </p>
                  </div>

                  <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-xl leading-relaxed">
                    We synchronize expert engineering capabilities with cognitive AI process automation to streamline cost, safety, and operational speed for Fortune 500 organizations.
                  </p>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                    <button
                      onClick={() => handleNavigate('contact')}
                      className="px-6 py-3 bg-gradient-to-r from-[#2F80ED] to-[#00C2FF] text-white font-sans font-semibold text-sm rounded-xl hover:opacity-95 shadow-lg shadow-blue-500/15 cursor-pointer text-center"
                    >
                      Initialize Scoping Review
                    </button>
                    <button
                      onClick={() => handleNavigate('case-studies')}
                      className="px-6 py-3 bg-white dark:bg-[#0E1B2D] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 font-semibold text-sm rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 text-center cursor-pointer"
                    >
                      Browse Case Studies
                    </button>
                  </div>

                  {/* Quick stats row */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-slate-100 dark:border-slate-800/80 pt-6 mt-6">
                    {STATS.map((st, i) => (
                      <div key={i} className="text-left">
                        <span className="font-display text-lg sm:text-xl font-bold text-slate-950 dark:text-white block">{st.value}</span>
                        <span className="text-[10px] text-slate-400 uppercase tracking-wider block mt-0.5 leading-snug">{st.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right side: Solutions Sandbox Live Preview Component (6 cols) */}
                <div className="lg:col-span-6 w-full">
                  <EnterpriseDashboard />
                </div>
              </div>
            </section>

            {/* AI Transformation Section */}
            <section className="max-w-7xl mx-auto px-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-5 space-y-5">
                  <span className="text-xs font-mono tracking-wider text-[#00C2FF] uppercase font-bold">SECURE COGNITIVE AUTOMATION</span>
                  <h3 className="font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white leading-tight">
                    Scale Generative AI Without risking corporate integrity
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    Corporate data remains private. Our secure Retrieval-Augmented Generation (RAG) models index databases on secure virtual subnets, blocking RAW model exposures while boosting support, search, and operations efficiency.
                  </p>
                  <ul className="space-y-3 text-xs font-medium">
                    <li className="flex items-center space-x-2.5">
                      <CheckCircle2 className="w-4.5 h-4.5 text-[#00C2FF]" />
                      <span>100% HIPAA and GDPR regulatory boundaries enforced</span>
                    </li>
                    <li className="flex items-center space-x-2.5">
                      <CheckCircle2 className="w-4.5 h-4.5 text-[#2F80ED]" />
                      <span>Private fine-tuned Llama & Gemma weight sandboxing</span>
                    </li>
                    <li className="flex items-center space-x-2.5">
                      <CheckCircle2 className="w-4.5 h-4.5 text-[#00C2FF]" />
                      <span>Sub-millisecond query indexing through vector databases</span>
                    </li>
                  </ul>
                  <button
                    onClick={() => handleNavigate('services/ai-solutions')}
                    className="text-xs font-bold text-[#2F80ED] hover:underline flex items-center space-x-1.5 pt-2"
                  >
                    <span>Read AI Capability Statement</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Interactive flowchart preview (7 cols) */}
                <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-900/30 border border-slate-200/50 dark:border-slate-800/80 rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 mb-2">
                    <span className="text-[10px] font-mono uppercase text-slate-400">Enterprise AI Inference Layer</span>
                    <span className="text-[10px] font-mono text-emerald-500 flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                      <span>SECURE PIPELINE ONLINE</span>
                    </span>
                  </div>

                  <div className="space-y-3.5">
                    {[
                      { step: '1. Semantic ingestion', info: 'Interprets legacy tables, stripping PII attributes locally.', color: 'border-blue-500/20 bg-blue-500/5' },
                      { step: '2. Vector indexing mapping', info: 'Indexes contents to Pinecone/Qdrant vector shards.', color: 'border-cyan-500/20 bg-cyan-500/5' },
                      { step: '3. LLM Guardrails check', info: 'Validates context boundary compliance before generating responses.', color: 'border-emerald-500/20 bg-emerald-500/5' }
                    ].map((st, idx) => (
                      <div key={idx} className={`p-3 rounded-xl border ${st.color} text-xs font-sans`}>
                        <h5 className="font-bold text-slate-900 dark:text-white mb-0.5">{st.step}</h5>
                        <p className="text-slate-500 dark:text-slate-400">{st.info}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Services Overview */}
            <section className="bg-slate-50/50 dark:bg-slate-900/10 py-16 border-t border-b border-slate-100 dark:border-slate-800/60">
              <div className="max-w-7xl mx-auto px-6 space-y-12">
                <div className="text-center max-w-2xl mx-auto space-y-3">
                  <span className="text-xs font-mono tracking-wider text-[#2F80ED] uppercase font-bold">CORE CAPABILITIES</span>
                  <h3 className="font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                    Elite Engineering for Multi-Scale Systems
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    We deploy multi-cloud infrastructures, custom high-throughput software layers, and impenetrable cybersecurity defenses backed by robust SLAs.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {SERVICES.map((srv) => {
                    const IconComponent = IconMap[srv.icon] || Brain;
                    return (
                      <div
                        key={srv.id}
                        onClick={() => handleNavigate(`services/${srv.id}`)}
                        className="group bg-white dark:bg-[#07111F] rounded-2xl border border-slate-200/60 dark:border-slate-800/80 p-5 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
                      >
                        <div className="space-y-4">
                          <div className="w-10 h-10 rounded-xl bg-blue-500/5 dark:bg-blue-950/20 border border-blue-500/10 flex items-center justify-center text-[#2F80ED] group-hover:scale-105 transition-transform duration-300">
                            <IconComponent className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="font-sans text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#2F80ED] transition-colors leading-tight">
                              {srv.title}
                            </h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 line-clamp-3 leading-relaxed">
                              {srv.description}
                            </p>
                          </div>
                        </div>

                        <div className="pt-4 border-t border-slate-100/50 dark:border-slate-800/50 mt-4 flex items-center justify-between text-[11px] font-semibold text-[#2F80ED]">
                          <span>Explore Capability</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Target Sectors / Industries */}
            <section className="max-w-7xl mx-auto px-6 space-y-12">
              <div className="text-center max-w-2xl mx-auto space-y-3">
                <span className="text-xs font-mono tracking-wider text-[#00C2FF] uppercase font-bold">SECTOR SPECIALIZATION</span>
                <h3 className="font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                  Engineered Solutions Built for Specific Industries
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Every sector demands specialized compliance and performance perimeters. Explore our custom industry blueprints.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {INDUSTRIES.map((ind) => {
                  const IconComponent = IconMap[ind.icon] || Wallet;
                  return (
                    <div
                      key={ind.id}
                      onClick={() => handleNavigate(`industries/${ind.id}`)}
                      className="group bg-slate-50/50 dark:bg-[#0C1B2D]/40 border border-slate-200/40 dark:border-slate-800/60 rounded-2xl p-5 hover:bg-white dark:hover:bg-[#07111F] hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
                    >
                      <div className="space-y-4">
                        <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center group-hover:text-[#2F80ED] transition-colors">
                          <IconComponent className="w-4.5 h-4.5" />
                        </div>
                        <div>
                          <h4 className="font-sans text-sm font-bold text-slate-900 dark:text-white">
                            {ind.name}
                          </h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
                            {ind.tagline}
                          </p>
                        </div>
                      </div>

                      <div className="pt-4 mt-3 flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#2F80ED]">
                        <span>Blueprints</span>
                        <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Global operations Map Section */}
            <section className="bg-slate-50/40 dark:bg-slate-900/10 py-16 border-t border-b border-slate-100 dark:border-slate-800/60">
              <div className="max-w-7xl mx-auto px-6 space-y-12">
                <div className="text-center max-w-2xl mx-auto space-y-3">
                  <span className="text-xs font-mono tracking-wider text-[#2F80ED] uppercase font-bold font-semibold">GLOBAL FOOTPRINT</span>
                  <h3 className="font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                    Unified 24/7 Operations across Continents
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    With offices in New York, London, Singapore, and Munich, we provide seamless Tier-3 engineering handovers, multi-region database failovers, and active 24/7 incident responses.
                  </p>
                </div>

                <GlobalOfficesMap />
              </div>
            </section>

            {/* Careers & Contact CTA cards split */}
            <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Card 1: Careers */}
              <div className="bg-[#081C3D] text-white p-8 rounded-3xl border border-slate-800 flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl group-hover:scale-125 transition-transform"></div>
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/15 flex items-center justify-center text-[#00C2FF]">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <h4 className="font-display text-2xl font-bold">Join Our Global Engineering Core</h4>
                  <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
                    We are actively seeking senior RAG developers, multi-region Kubernetes architects, and security specialists. Work on high-impact enterprise portfolios.
                  </p>
                </div>
                <button
                  onClick={() => handleNavigate('careers')}
                  className="mt-6 text-xs font-bold text-[#00C2FF] hover:underline flex items-center space-x-1.5 cursor-pointer self-start"
                >
                  <span>Explore Open Positions</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Card 2: Contact */}
              <div className="bg-gradient-to-tr from-[#2F80ED] to-[#00C2FF] text-white p-8 rounded-3xl flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-125 transition-transform"></div>
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center text-white">
                    <Terminal className="w-5 h-5" />
                  </div>
                  <h4 className="font-display text-2xl font-bold">Submit a Structural Project RFP</h4>
                  <p className="text-xs text-slate-100 leading-relaxed max-w-sm">
                    Request a formal scoping draft. Our solutions architects provide preliminary schemas, resource estimates, and timelines under NDA in 48 hours.
                  </p>
                </div>
                <button
                  onClick={() => handleNavigate('contact')}
                  className="mt-6 text-xs font-bold text-white hover:underline flex items-center space-x-1.5 cursor-pointer self-start"
                >
                  <span>Request Scoping Draft</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </section>

          </div>
        )}

        {/* ================= SERVICES PAGE (Deep Dives) ================= */}
        {currentPath.startsWith('services/') && (
          <section className="max-w-7xl mx-auto px-6 py-12 space-y-16">
            {(() => {
              const serviceId = currentPath.split('/')[1];
              const srv = SERVICES.find(s => s.id === serviceId) || SERVICES[0];
              const IconComponent = IconMap[srv.icon] || Brain;

              return (
                <div className="space-y-12 animate-fade-in">
                  
                  {/* Hero block */}
                  <div className="bg-[#081C3D] text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-blue-500/20 to-transparent rounded-full blur-3xl pointer-events-none"></div>
                    
                    <div className="lg:col-span-7 space-y-5 text-left relative z-10">
                      <div className="w-12 h-12 rounded-xl bg-[#2F80ED]/20 flex items-center justify-center text-[#00C2FF] border border-[#2F80ED]/30">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">{srv.title}</h2>
                      <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">{srv.description}</p>
                    </div>

                    {/* Quick Metrics display */}
                    <div className="lg:col-span-5 bg-slate-900/60 rounded-2xl border border-slate-800 p-6 grid grid-cols-3 gap-3 relative z-10 text-center">
                      {srv.metrics.map((met, idx) => (
                        <div key={idx} className="space-y-1">
                          <span className="text-[9px] font-mono text-slate-500 uppercase block">{met.label}</span>
                          <span className="text-base sm:text-lg font-bold text-[#00C2FF] font-mono block">{met.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Sub offerings Checklist */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                    <div className="lg:col-span-8 space-y-6 text-left">
                      <h4 className="font-display text-xl font-bold text-slate-950 dark:text-white">Core Capabilities Catalog</h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400">Our engineering teams operate using strict delivery methodologies, deploying highly secure code bases and continuous test verification loops.</p>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {srv.subServices.map((sub, i) => (
                          <div key={i} className="p-4 bg-slate-50 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800 rounded-xl flex items-start space-x-3">
                            <Check className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                            <span className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-medium leading-snug">{sub}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-4 bg-slate-50 dark:bg-slate-900/30 p-6 rounded-2xl border border-slate-200/60 dark:border-slate-800/80 space-y-4">
                      <h5 className="text-xs font-mono tracking-wider text-slate-400 uppercase font-bold">Solutions Scope</h5>
                      <ul className="space-y-3.5 text-xs">
                        {srv.features.map((feat, i) => (
                          <li key={i} className="flex items-start space-x-2">
                            <span className="text-[#2F80ED] font-bold">•</span>
                            <span className="text-slate-600 dark:text-slate-300 leading-normal">{feat}</span>
                          </li>
                        ))}
                      </ul>

                      <button
                        onClick={() => handleNavigate('contact')}
                        className="w-full py-2.5 bg-gradient-to-r from-[#2F80ED] to-[#00C2FF] text-center text-white font-semibold text-xs rounded-xl shadow cursor-pointer hover:opacity-95 block"
                      >
                        Initiate Scoping Discussion
                      </button>
                    </div>
                  </div>

                </div>
              );
            })()}
          </section>
        )}

        {/* ================= INDUSTRIES PAGE (Deep Dives) ================= */}
        {currentPath.startsWith('industries/') && (
          <section className="max-w-7xl mx-auto px-6 py-12 space-y-16">
            {(() => {
              const industryId = currentPath.split('/')[1];
              const ind = INDUSTRIES.find(i => i.id === industryId) || INDUSTRIES[0];
              const IconComponent = IconMap[ind.icon] || Wallet;

              return (
                <div className="space-y-12 animate-fade-in">
                  
                  {/* Hero block */}
                  <div className="bg-[#081C3D] text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-blue-500/20 to-transparent rounded-full blur-3xl pointer-events-none"></div>
                    
                    <div className="lg:col-span-7 space-y-5 text-left relative z-10">
                      <div className="w-12 h-12 rounded-xl bg-[#2F80ED]/20 flex items-center justify-center text-[#00C2FF] border border-[#2F80ED]/30">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">{ind.name}</h2>
                      <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">{ind.tagline}</p>
                    </div>

                    <div className="lg:col-span-5 bg-slate-900/60 rounded-2xl border border-slate-800 p-6 grid grid-cols-3 gap-3 relative z-10 text-center">
                      {ind.metrics.map((met, idx) => (
                        <div key={idx} className="space-y-1">
                          <span className="text-[9px] font-mono text-slate-500 uppercase block">{met.label}</span>
                          <span className="text-sm sm:text-base font-bold text-[#00C2FF] font-mono block">{met.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                    
                    {/* Operational Challenges (Danger red framed - extremely consulting style) */}
                    <div className="lg:col-span-4 p-5 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-4">
                      <div className="flex items-center space-x-2 text-rose-500 font-mono text-xs font-bold border-b border-rose-500/15 pb-2.5">
                        <ShieldAlert className="w-4 h-4 shrink-0" />
                        <span>OPERATIONAL CHALLENGES</span>
                      </div>
                      <ul className="space-y-3.5 text-xs">
                        {ind.challenges.map((chal, i) => (
                          <li key={i} className="flex items-start space-x-2.5">
                            <span className="text-rose-500 font-bold mt-0.5">•</span>
                            <span className="text-slate-800 dark:text-slate-200 leading-relaxed">{chal}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Solutions & Tech stack (8 cols) */}
                    <div className="lg:col-span-8 space-y-6 text-left">
                      <h4 className="font-display text-xl font-bold text-slate-950 dark:text-white">Our Strategic Delivery Framework</h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{ind.overview}</p>

                      <div className="space-y-3 pt-2">
                        <h5 className="text-xs font-mono tracking-wider text-slate-400 uppercase font-bold">Solutions Handled</h5>
                        <ul className="space-y-2.5 text-xs leading-normal">
                          {ind.solutions.map((sol, i) => (
                            <li key={i} className="flex items-start space-x-2">
                              <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                              <span className="text-slate-800 dark:text-slate-200">{sol}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Stack and outcome tags */}
                      <div className="space-y-6 pt-6 border-t border-slate-100 dark:border-slate-800">
                        <div className="space-y-3">
                          <h5 className="text-[10px] font-mono tracking-wider text-slate-400 uppercase font-bold">Business Outcomes</h5>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                            {ind.outcomes.map((out, i) => (
                              <div key={i} className="flex items-start space-x-2 bg-slate-50 dark:bg-slate-900/30 border border-slate-200/40 dark:border-slate-800/60 p-3 rounded-xl">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-1.5"></span>
                                <span className="text-slate-700 dark:text-slate-300 font-medium leading-relaxed">{out}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="pt-2">
                          <InteractiveTechStack 
                            techStack={ind.techStack} 
                            techStackDetails={ind.techStackDetails} 
                          />
                        </div>
                      </div>

                    </div>

                  </div>

                </div>
              );
            })()}
          </section>
        )}

        {/* ================= CASE STUDIES PAGE ================= */}
        {currentPath === 'case-studies' && (
          <section className="max-w-7xl mx-auto px-6 py-12 space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-mono tracking-wider text-[#2F80ED] uppercase font-bold">VERIFIABLE SUCCES</span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
                Enterprise Case Studies
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Explore real architectural blueprints, technical delivery checklists, and verifiable metrics logged across multi-region enterprise deployments.
              </p>
            </div>

            <CaseStudiesFilter />
          </section>
        )}

        {/* ================= INSIGHTS PAGE ================= */}
        {currentPath === 'insights' && (
          <section className="max-w-7xl mx-auto px-6 py-12 space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-mono tracking-wider text-[#00C2FF] uppercase font-bold">RESEARCH & NEWS</span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
                DevCoWise Insights Hub
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Stay updated with our research papers, monthly whitepapers, and operational blogs discussing FinOps cost checks, secure RAG setups, and Kubernetes rollouts.
              </p>
            </div>

            {/* Filter & Search Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-6">
              <div className="flex flex-wrap gap-1.5">
                {['All', 'Whitepaper', 'Research', 'Blog'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setInsightCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                      insightCategory === cat
                        ? 'bg-[#2F80ED] text-white shadow-sm'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                    }`}
                  >
                    {cat === 'All' ? 'All Content' : cat}
                  </button>
                ))}
              </div>

              {/* Search input bar */}
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search insights..."
                  value={insightSearch}
                  onChange={(e) => setInsightSearch(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-[#2F80ED]"
                />
              </div>
            </div>

            {/* Insights list */}
            {(() => {
              const filtered = INSIGHTS.filter(item => {
                const matchesCat = insightCategory === 'All' || item.category === insightCategory;
                const matchesSearch = item.title.toLowerCase().includes(insightSearch.toLowerCase()) ||
                  item.summary.toLowerCase().includes(insightSearch.toLowerCase()) ||
                  item.tags.some(t => t.toLowerCase().includes(insightSearch.toLowerCase()));
                return matchesCat && matchesSearch;
              });

              if (filtered.length === 0) {
                return (
                  <div className="text-center py-12 text-slate-500">
                    <FileText className="w-12 h-12 text-slate-300 mx-auto mb-2" />
                    <p className="text-sm">No research insights found matching your filters.</p>
                  </div>
                );
              }

              return (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filtered.map((item) => (
                    <article key={item.id} className="bg-white dark:bg-[#07111F] border border-slate-200/60 dark:border-slate-800/80 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
                      <div className="p-6 space-y-4">
                        <div className="flex items-center justify-between text-[10px] font-mono">
                          <span className="text-slate-400">{item.date}</span>
                          <span className="px-2 py-0.5 bg-blue-50 dark:bg-blue-950/40 text-[#2F80ED] border border-blue-100/30 rounded font-bold uppercase">{item.category}</span>
                        </div>
                        <h4 className="font-sans text-base font-bold text-slate-950 dark:text-white leading-snug line-clamp-2 hover:text-[#2F80ED] transition-colors cursor-pointer">
                          {item.title}
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                          {item.summary}
                        </p>
                      </div>

                      <div className="p-6 pt-0 mt-2 border-t border-slate-100/50 dark:border-slate-800/50">
                        {/* Author info */}
                        <div className="flex items-center justify-between text-xs pt-4">
                          <div className="flex items-center space-x-2.5">
                            <img src={item.author.avatar} alt={item.author.name} referrerPolicy="no-referrer" className="w-7 h-7 rounded-full object-cover" />
                            <div>
                              <h5 className="font-bold text-slate-900 dark:text-white leading-none">{item.author.name}</h5>
                              <span className="text-[10px] text-slate-400">{item.author.role}</span>
                            </div>
                          </div>
                          <span className="text-[10px] font-mono text-slate-400">{item.readTime}</span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              );
            })()}
          </section>
        )}

        {/* ================= PARTNERS PAGE ================= */}
        {currentPath === 'partners' && (
          <section className="max-w-7xl mx-auto px-6 py-12 space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-mono tracking-wider text-[#2F80ED] uppercase font-bold font-semibold">ALLIANCES</span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
                Strategic Technology Ecosystem
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                We maintain Gold and Premier status tiers with global cloud providers, allowing unified migrations, certified SLAs, and continuous sandbox capabilities.
              </p>
            </div>

            {/* Strategic Alliance Filters */}
            <div className="flex justify-center gap-1.5 border-b border-slate-150 dark:border-slate-800 pb-4">
              {['All', 'Strategic', 'Alliance', 'Technology'].map((tier) => (
                <button
                  key={tier}
                  onClick={() => setActivePartnerTier(tier)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                    activePartnerTier === tier
                      ? 'bg-[#081C3D] text-[#00C2FF] dark:bg-[#2F80ED] dark:text-white shadow-sm'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  {tier === 'All' ? 'All Alliances' : `${tier} Partner`}
                </button>
              ))}
            </div>

            {/* Partners layout grids */}
            {(() => {
              const filtered = activePartnerTier === 'All'
                ? PARTNERS
                : PARTNERS.filter(p => p.tier === activePartnerTier);

              return (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filtered.map((part) => (
                    <div key={part.name} className="bg-white dark:bg-[#07111F] border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-6 space-y-4 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                          <span className="text-sm font-bold text-slate-900 dark:text-white leading-tight">{part.name}</span>
                          <span className="text-[9px] font-mono px-2 py-0.5 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-500 border border-emerald-100/30 rounded font-bold uppercase">{part.tier}</span>
                        </div>
                        <span className="text-xs font-mono font-bold text-[#2F80ED] block">{part.logoType}</span>
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{part.description}</p>
                      </div>

                      {/* Certifications breakdown tags */}
                      <div className="border-t border-slate-100 dark:border-slate-800 pt-4 mt-2">
                        <span className="text-[10px] font-mono tracking-wider text-slate-400 uppercase block mb-2">Recognized Credentials:</span>
                        <div className="space-y-1">
                          {part.certifications.map((cert, idx) => (
                            <div key={idx} className="flex items-center space-x-2 text-[11px] text-slate-600 dark:text-slate-300">
                              <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                              <span className="truncate">{cert}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })()}
          </section>
        )}

        {/* ================= CAREERS PAGE ================= */}
        {currentPath === 'careers' && (
          <section className="max-w-7xl mx-auto px-6 py-12 space-y-16">
            <div className="text-center max-w-2xl mx-auto space-y-3 animate-fade-in">
              <span className="text-xs font-mono tracking-wider text-[#2F80ED] uppercase font-bold">WORK WITH US</span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
                Architect Careers At DevCoWise
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Join our elite global delivery core. Collaborate on multi-million concurrent user architectures, secure RAG clusters, and next-gen site reliability.
              </p>
            </div>

            {/* Core Values grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: 'Continuous learning Sabbatical', desc: '100% funding coverage for advanced Cloud architectures & deep AI model certifications.', icon: Award },
                { title: 'Type-safe Engineering Principles', desc: 'We value clean code metrics, strict code coverage tests, and automated validation tools.', icon: Terminal },
                { title: 'Fully Distributed Independence', desc: 'Work hybrid or fully remote, backed by top-of-the-line workspace hardware allocations.', icon: Compass }
              ].map((val, idx) => {
                const IconComponent = val.icon;
                return (
                  <div key={idx} className="p-5 bg-slate-50 dark:bg-slate-900/40 rounded-2xl border border-slate-200/40 dark:border-slate-800/80 space-y-3 text-left">
                    <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center text-[#2F80ED]">
                      <IconComponent className="w-4.5 h-4.5" />
                    </div>
                    <h4 className="font-sans text-sm font-bold text-slate-900 dark:text-white">{val.title}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">{val.desc}</p>
                  </div>
                );
              })}
            </div>

            <CareersPortal />
          </section>
        )}

        {/* ================= CONTACT PAGE ================= */}
        {currentPath === 'contact' && (
          <section className="max-w-7xl mx-auto px-6 py-12 space-y-16">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-mono tracking-wider text-[#2F80ED] uppercase font-bold font-semibold">PARTNER WITH US</span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
                Initiate Project Scoping Framework
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Submit your systems brief. Our Solutions architects provide custom preliminary architectures, budget plans, and timeline charts in 48 hours.
              </p>
            </div>

            <ContactForm />
          </section>
        )}

        {/* ================= COMPANY ABOUT US PAGE ================= */}
        {currentPath === 'company/about' && (
          <section className="max-w-7xl mx-auto px-6 py-12 space-y-16">
            
            {/* Mission Vision */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-5 text-left">
                <span className="text-xs font-mono tracking-wider text-[#2F80ED] uppercase font-bold">OUR STORY & VISION</span>
                <h3 className="font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                  Founded to modernise complex enterprise cores safely
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  DevCoWise Technologies was launched by senior technology consultants who recognized that standard legacy overhauls were too risky and slow.
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  By building automated coexistence layers and containerized microservice gateways, we allow clients to transition incrementally, sustaining peak transaction uptimes without business interruption.
                </p>
              </div>

              {/* Mission Vision cards split */}
              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800">
                  <span className="text-xs font-mono tracking-wider text-[#00C2FF] uppercase font-bold block mb-1">Corporate Mission</span>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                    To deliver continuous digital transformation with Zero Minute downtime. We empower companies to adopt cognitive AI pipelines and elastic clouds using reliable, verifiable delivery standards.
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800">
                  <span className="text-xs font-mono tracking-wider text-[#2F80ED] uppercase font-bold block mb-1">Our Core Values</span>
                  <div className="grid grid-cols-2 gap-2 text-xs pt-2">
                    <span className="flex items-center space-x-1.5">
                      <Check className="text-emerald-500 w-4 h-4 shrink-0" />
                      <span>Architectural honesty</span>
                    </span>
                    <span className="flex items-center space-x-1.5">
                      <Check className="text-emerald-500 w-4 h-4 shrink-0" />
                      <span>Continuous testing</span>
                    </span>
                    <span className="flex items-center space-x-1.5">
                      <Check className="text-emerald-500 w-4 h-4 shrink-0" />
                      <span>FinOps discipline</span>
                    </span>
                    <span className="flex items-center space-x-1.5">
                      <Check className="text-emerald-500 w-4 h-4 shrink-0" />
                      <span>Absolute security SLA</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Leadership team */}
            <div className="space-y-8">
              <div className="text-center space-y-2">
                <span className="text-xs font-mono tracking-wider text-slate-400 uppercase">THE EXECUTIVE TEAM</span>
                <h4 className="font-display text-2xl font-bold text-slate-950 dark:text-white">Corporate Leadership</h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {LEADERSHIP.map((m) => (
                  <div key={m.name} className="bg-slate-50/50 dark:bg-[#0C1B2D]/40 border border-slate-200/50 dark:border-slate-800/80 rounded-2xl overflow-hidden p-5 space-y-4">
                    <div className="h-56 rounded-xl overflow-hidden bg-slate-900">
                      <img src={m.image} alt={m.name} referrerPolicy="no-referrer" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300" />
                    </div>
                    <div className="space-y-1 text-left">
                      <h5 className="font-sans text-base font-bold text-slate-900 dark:text-white leading-none">{m.name}</h5>
                      <span className="text-xs text-[#2F80ED] font-medium block pt-1">{m.role}</span>
                      <p className="text-xs text-slate-500 dark:text-slate-400 pt-2 leading-relaxed">{m.bio}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sustainability CSR section */}
            <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="space-y-2 text-left">
                <span className="text-xs font-mono text-emerald-500 uppercase font-bold flex items-center space-x-1">
                  <Heart className="w-4 h-4" />
                  <span>Sustainability & CSR Pledge</span>
                </span>
                <h4 className="font-display text-xl font-bold text-slate-950 dark:text-white">Target Carbon-Neutral Delivery</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xl leading-relaxed">
                  Our cloud transformation blueprints utilize elastic auto-stopping schedules that reduce energy footprint calculations by an average of 45%. We offset 100% of our offices emission metrics annually.
                </p>
              </div>
              <div className="px-4 py-2.5 bg-emerald-950/20 border border-emerald-500/30 rounded-xl text-emerald-500 font-mono text-xs font-bold shrink-0">
                CARBON NEUTRAL SINCE 2024
              </div>
            </div>

          </section>
        )}

      </main>

      {/* Corporate Global Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Cookie Consent Banner */}
      {!cookieConsent && (
        <div className="fixed bottom-6 left-6 max-w-sm bg-white dark:bg-[#07111F] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-5 z-50 flex flex-col space-y-3.5 animate-scale-in text-left">
          <div className="flex items-start space-x-2.5">
            <Info className="w-5 h-5 text-[#2F80ED] shrink-0 mt-0.5" />
            <div>
              <h5 className="text-xs font-bold text-slate-950 dark:text-white leading-tight">Securing Your Browsing State</h5>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal mt-1">
                We use anonymous functional cookies to persist dark-mode selections, search indexes, and local forms. No marketing logs are created.
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={saveCookieConsent}
              className="px-4 py-1.5 bg-[#2F80ED] hover:bg-opacity-90 text-white font-semibold text-[10px] rounded-lg cursor-pointer transition-all"
            >
              Accept Compliance Rules
            </button>
            <button
              onClick={() => setCookieConsent(true)}
              className="px-4 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-semibold text-[10px] rounded-lg cursor-pointer transition-all"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
