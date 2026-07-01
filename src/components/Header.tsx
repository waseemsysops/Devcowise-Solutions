/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, Search, Globe, Sun, Moon, ChevronDown, ArrowRight, Sparkles, Building2, Terminal, ShieldAlert } from 'lucide-react';
import { SERVICES, INDUSTRIES } from '../data';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
}

export default function Header({ currentPath, onNavigate, darkMode, setDarkMode }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeMegaMenu, setActiveMegaMenu] = useState<'services' | 'industries' | null>(null);
  const [langOpen, setLangOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState('EN');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (path: string) => {
    onNavigate(path);
    setMobileMenuOpen(false);
    setActiveMegaMenu(null);
  };

  const filteredItems = searchQuery
    ? [
        ...SERVICES.map(s => ({ title: s.title, path: `services/${s.id}`, type: 'Service' })),
        ...INDUSTRIES.map(i => ({ title: i.name, path: `industries/${i.id}`, type: 'Industry' }))
      ].filter(item => item.title.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/90 dark:bg-[#07111F]/90 backdrop-blur-md shadow-sm border-b border-slate-200/50 dark:border-slate-800/50 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-3 cursor-pointer group text-left"
            id="nav-logo"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#2F80ED] to-[#00C2FF] flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform duration-300">
              <Terminal className="text-white w-5.5 h-5.5" />
            </div>
            <div>
              <span className="font-sans text-xl font-bold tracking-tight text-slate-900 dark:text-white block leading-none">
                DevCoWise
              </span>
              <span className="text-[10px] font-mono tracking-wider text-slate-500 dark:text-slate-400 block uppercase">
                Technologies
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {/* Services Mega Menu Trigger */}
            <div
              className="relative"
              onMouseEnter={() => setActiveMegaMenu('services')}
              onMouseLeave={() => setActiveMegaMenu(null)}
            >
              <button
                className={`flex items-center space-x-1 font-sans text-sm font-medium transition-colors cursor-pointer py-2 ${
                  currentPath.startsWith('services')
                    ? 'text-[#2F80ED]'
                    : 'text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span>Services</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeMegaMenu === 'services' ? 'rotate-180' : ''}`} />
              </button>

              {activeMegaMenu === 'services' && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[720px] bg-white dark:bg-[#07111F] rounded-2xl shadow-xl border border-slate-200/60 dark:border-slate-800/60 p-6 grid grid-cols-2 gap-4 animate-fade-in z-50">
                  <div className="col-span-2 pb-3 mb-1 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <span className="text-xs font-mono tracking-wider text-slate-400 uppercase">Core Enterprise Capabilities</span>
                    <button onClick={() => handleNavClick('services/ai-solutions')} className="text-xs font-medium text-[#2F80ED] hover:underline flex items-center space-x-1">
                      <span>View All Services</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  {SERVICES.map((srv) => (
                    <button
                      key={srv.id}
                      onClick={() => handleNavClick(`services/${srv.id}`)}
                      className="flex items-start space-x-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 text-left transition-all group"
                    >
                      <div className="p-2 bg-blue-50 dark:bg-blue-950/40 rounded-lg text-[#2F80ED] group-hover:scale-105 transition-transform">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-sans text-sm font-semibold text-slate-900 dark:text-white group-hover:text-[#2F80ED] transition-colors">
                          {srv.title}
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                          {srv.description}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Industries Mega Menu Trigger */}
            <div
              className="relative"
              onMouseEnter={() => setActiveMegaMenu('industries')}
              onMouseLeave={() => setActiveMegaMenu(null)}
            >
              <button
                className={`flex items-center space-x-1 font-sans text-sm font-medium transition-colors cursor-pointer py-2 ${
                  currentPath.startsWith('industries')
                    ? 'text-[#2F80ED]'
                    : 'text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span>Industries</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeMegaMenu === 'industries' ? 'rotate-180' : ''}`} />
              </button>

              {activeMegaMenu === 'industries' && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[640px] bg-white dark:bg-[#07111F] rounded-2xl shadow-xl border border-slate-200/60 dark:border-slate-800/60 p-6 grid grid-cols-2 gap-3 animate-fade-in z-50">
                  <div className="col-span-2 pb-3 mb-1 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <span className="text-xs font-mono tracking-wider text-slate-400 uppercase">Sectors We Specialize In</span>
                  </div>
                  {INDUSTRIES.map((ind) => (
                    <button
                      key={ind.id}
                      onClick={() => handleNavClick(`industries/${ind.id}`)}
                      className="flex items-center space-x-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 text-left transition-all group"
                    >
                      <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-300 group-hover:text-[#2F80ED] transition-colors">
                        <Building2 className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-sans text-sm font-semibold text-slate-900 dark:text-white group-hover:text-[#2F80ED]">
                          {ind.name}
                        </h4>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => handleNavClick('case-studies')}
              className={`font-sans text-sm font-medium transition-colors cursor-pointer ${
                currentPath === 'case-studies'
                  ? 'text-[#2F80ED]'
                  : 'text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Case Studies
            </button>

            <button
              onClick={() => handleNavClick('insights')}
              className={`font-sans text-sm font-medium transition-colors cursor-pointer ${
                currentPath === 'insights'
                  ? 'text-[#2F80ED]'
                  : 'text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Insights
            </button>

            <button
              onClick={() => handleNavClick('partners')}
              className={`font-sans text-sm font-medium transition-colors cursor-pointer ${
                currentPath === 'partners'
                  ? 'text-[#2F80ED]'
                  : 'text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Partners
            </button>

            <button
              onClick={() => handleNavClick('careers')}
              className={`font-sans text-sm font-medium transition-colors cursor-pointer ${
                currentPath === 'careers'
                  ? 'text-[#2F80ED]'
                  : 'text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Careers
            </button>
          </nav>

          {/* Action Buttons & Utilities */}
          <div className="hidden lg:flex items-center space-x-6">
            {/* Search Trigger */}
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer transition-colors"
              aria-label="Open Search"
            >
              <Search className="w-4.5 h-4.5" />
            </button>

            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center space-x-1.5 p-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer text-sm font-medium"
              >
                <Globe className="w-4 h-4" />
                <span>{selectedLang}</span>
              </button>
              {langOpen && (
                <div className="absolute right-0 mt-2 w-28 bg-white dark:bg-[#07111F] border border-slate-200 dark:border-slate-800 rounded-lg shadow-lg py-1.5 z-50">
                  {['EN', 'DE', 'SG', 'FR'].map((lang) => (
                    <button
                      key={lang}
                      onClick={() => {
                        setSelectedLang(lang);
                        setLangOpen(false);
                      }}
                      className="w-full text-left px-4 py-1.5 text-xs font-sans font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      {lang === 'EN' ? 'English' : lang === 'DE' ? 'Deutsch' : lang === 'SG' ? 'Singapore' : 'Français'}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Dark Mode Switcher */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer transition-colors"
              aria-label="Toggle Dark Mode"
            >
              {darkMode ? <Sun className="w-4.5 h-4.5 text-amber-400" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            {/* Primary Action */}
            <button
              onClick={() => handleNavClick('contact')}
              className="px-5 py-2.5 bg-gradient-to-r from-[#2F80ED] to-[#00C2FF] text-white font-sans font-semibold text-sm rounded-xl hover:opacity-95 shadow-lg shadow-blue-500/10 cursor-pointer transition-all"
            >
              Work With Us
            </button>
          </div>

          {/* Mobile Utility Row (Search/Dark/Menu) */}
          <div className="flex lg:hidden items-center space-x-3">
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 text-slate-600 dark:text-slate-300 hover:text-[#2F80ED]"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 text-slate-600 dark:text-slate-300 hover:text-amber-400"
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 dark:text-slate-200"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-[64px] bg-white dark:bg-[#07111F] z-40 overflow-y-auto p-6 flex flex-col justify-between border-t border-slate-100 dark:border-slate-800">
          <div className="space-y-6">
            <div>
              <span className="text-xs font-mono tracking-wider text-slate-400 uppercase block mb-3">Enterprise Services</span>
              <div className="grid grid-cols-1 gap-2.5">
                {SERVICES.map((srv) => (
                  <button
                    key={srv.id}
                    onClick={() => handleNavClick(`services/${srv.id}`)}
                    className="flex items-center space-x-2.5 py-1.5 px-3 rounded-lg bg-slate-50 dark:bg-slate-800/40 text-left text-sm font-semibold text-slate-800 dark:text-slate-200"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2F80ED]"></span>
                    <span>{srv.title}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="text-xs font-mono tracking-wider text-slate-400 uppercase block mb-3">Target Sectors</span>
              <div className="grid grid-cols-2 gap-2">
                {INDUSTRIES.map((ind) => (
                  <button
                    key={ind.id}
                    onClick={() => handleNavClick(`industries/${ind.id}`)}
                    className="flex items-center space-x-2 py-1 px-2.5 rounded-lg border border-slate-100 dark:border-slate-800 text-left text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    <span>{ind.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-100 dark:border-slate-800 pt-5 space-y-4">
              <button onClick={() => handleNavClick('case-studies')} className="block text-base font-semibold text-slate-800 dark:text-slate-200">
                Case Studies
              </button>
              <button onClick={() => handleNavClick('insights')} className="block text-base font-semibold text-slate-800 dark:text-slate-200">
                Insights
              </button>
              <button onClick={() => handleNavClick('partners')} className="block text-base font-semibold text-slate-800 dark:text-slate-200">
                Partners
              </button>
              <button onClick={() => handleNavClick('careers')} className="block text-base font-semibold text-slate-800 dark:text-slate-200">
                Careers
              </button>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={() => handleNavClick('contact')}
              className="w-full py-3 bg-gradient-to-r from-[#2F80ED] to-[#00C2FF] text-center text-white font-semibold text-sm rounded-xl shadow-lg"
            >
              Work With Us
            </button>
          </div>
        </div>
      )}

      {/* Global Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-start justify-center pt-24 px-4">
          <div className="bg-white dark:bg-[#07111F] w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-scale-in">
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center space-x-3 w-full">
                <Search className="w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search services, industries, resources..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border-none outline-none font-sans text-base text-slate-900 dark:text-white"
                  autoFocus
                />
              </div>
              <button
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery('');
                }}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 max-h-[360px] overflow-y-auto">
              {searchQuery === '' ? (
                <div>
                  <h5 className="text-xs font-mono tracking-wider text-slate-400 uppercase mb-3">Popular Searches</h5>
                  <div className="flex flex-wrap gap-2">
                    {['Generative AI', 'Cloud Migration', 'DevOps', 'Data Lakes', 'Banking Compliance', 'Cyber SOC'].map((tag) => (
                      <button
                        key={tag}
                        onClick={() => setSearchQuery(tag)}
                        className="px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 text-xs font-sans font-medium text-slate-700 dark:text-slate-300"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              ) : filteredItems.length > 0 ? (
                <div className="space-y-2">
                  <h5 className="text-xs font-mono tracking-wider text-slate-400 uppercase mb-2">Search Results</h5>
                  {filteredItems.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        handleNavClick(item.path);
                        setSearchOpen(false);
                        setSearchQuery('');
                      }}
                      className="w-full text-left p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 flex items-center justify-between group"
                    >
                      <div>
                        <span className="text-xs font-mono tracking-wider text-slate-400 block mb-0.5">{item.type}</span>
                        <span className="font-sans text-sm font-semibold text-slate-900 dark:text-white group-hover:text-[#2F80ED]">{item.title}</span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#2F80ED] group-hover:translate-x-1 transition-all" />
                    </button>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-slate-500">
                  <ShieldAlert className="w-8 h-8 mx-auto mb-2.5 text-slate-400" />
                  <p className="text-sm">No results found for "{searchQuery}". Try searching for 'AI' or 'Cloud'.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
