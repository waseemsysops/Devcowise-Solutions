/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, Twitter, Github, Award, ArrowUpRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { SERVICES, INDUSTRIES } from '../data';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 6000);
    }
  };

  return (
    <footer className="bg-[#07111F] text-slate-300 border-t border-slate-800/80 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Company Column */}
        <div className="lg:col-span-2 space-y-6">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center space-x-3 cursor-pointer text-left"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#2F80ED] to-[#00C2FF] flex items-center justify-center shadow-lg shadow-blue-500/20">
              <ShieldCheck className="text-white w-5.5 h-5.5" />
            </div>
            <div>
              <span className="font-sans text-xl font-bold tracking-tight text-white block leading-none">
                DevCoWise
              </span>
              <span className="text-[10px] font-mono tracking-wider text-slate-400 block uppercase">
                Technologies
              </span>
            </div>
          </button>
          <p className="text-sm text-slate-400 max-w-sm">
            Delivering elite digital engineering, cognitive AI automation pipelines, and resilient cloud transformations for global enterprise organizations.
          </p>
          {/* Newsletter */}
          <div className="space-y-3">
            <h5 className="text-xs font-mono tracking-wider text-slate-400 uppercase">Subscribe to Enterprise Insights</h5>
            {subscribed ? (
              <div className="flex items-center space-x-2 p-3 bg-emerald-950/30 border border-emerald-500/30 rounded-xl text-emerald-400 text-xs font-sans">
                <CheckCircle2 className="w-4.5 h-4.5 shrink-0" />
                <span>Subscription saved! Expect our monthly research paper.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2 max-w-sm">
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-slate-900/50 border border-slate-800 focus:border-[#2F80ED] rounded-xl px-3.5 py-2 text-sm text-white w-full outline-none transition-all"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-[#2F80ED] to-[#00C2FF] text-white font-semibold text-xs rounded-xl hover:opacity-95 cursor-pointer flex items-center space-x-1.5"
                >
                  <span>Subscribe</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Services Sitemap */}
        <div className="space-y-4">
          <h4 className="font-sans text-sm font-bold text-white tracking-tight">Capabilities</h4>
          <ul className="space-y-2.5 text-sm">
            {SERVICES.slice(0, 5).map((srv) => (
              <li key={srv.id}>
                <button
                  onClick={() => onNavigate(`services/${srv.id}`)}
                  className="hover:text-white transition-colors cursor-pointer text-left text-slate-400 hover:underline"
                >
                  {srv.title.replace(' Solutions', '').replace(' Services', '')}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Industries Sitemap */}
        <div className="space-y-4">
          <h4 className="font-sans text-sm font-bold text-white tracking-tight">Sectors</h4>
          <ul className="space-y-2.5 text-sm">
            {INDUSTRIES.slice(0, 5).map((ind) => (
              <li key={ind.id}>
                <button
                  onClick={() => onNavigate(`industries/${ind.id}`)}
                  className="hover:text-white transition-colors cursor-pointer text-left text-slate-400 hover:underline"
                >
                  {ind.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Resources Sitemap */}
        <div className="space-y-4">
          <h4 className="font-sans text-sm font-bold text-white tracking-tight">Resources</h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <button onClick={() => onNavigate('case-studies')} className="hover:text-white text-slate-400 hover:underline cursor-pointer">
                Case Studies
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('insights')} className="hover:text-white text-slate-400 hover:underline cursor-pointer">
                Research & News
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('partners')} className="hover:text-white text-slate-400 hover:underline cursor-pointer">
                Alliances
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('careers')} className="hover:text-white text-slate-400 hover:underline cursor-pointer">
                Careers Portal
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('contact')} className="hover:text-white text-slate-400 hover:underline cursor-pointer">
                Inquiries
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Compliance Certifications */}
      <div className="max-w-7xl mx-auto px-6 border-t border-b border-slate-800/60 my-10 py-6 flex flex-wrap items-center justify-between gap-6">
        <div className="flex flex-wrap items-center gap-6">
          <span className="text-xs font-mono tracking-wider text-slate-500 uppercase">Recognized Credentials:</span>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1.5 px-3 py-1 bg-slate-900 border border-slate-800 rounded-lg text-[10px] font-mono tracking-wider text-slate-400">
              <Award className="w-3.5 h-3.5 text-[#00C2FF]" />
              <span>ISO/IEC 27001</span>
            </div>
            <div className="flex items-center space-x-1.5 px-3 py-1 bg-slate-900 border border-slate-800 rounded-lg text-[10px] font-mono tracking-wider text-slate-400">
              <Award className="w-3.5 h-3.5 text-[#2F80ED]" />
              <span>SOC 2 Type II Certified</span>
            </div>
            <div className="flex items-center space-x-1.5 px-3 py-1 bg-slate-900 border border-slate-800 rounded-lg text-[10px] font-mono tracking-wider text-slate-400">
              <Award className="w-3.5 h-3.5 text-[#00C2FF]" />
              <span>GDPR & HIPAA Compliant</span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <a href="#" className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl transition-all" aria-label="LinkedIn">
            <Linkedin className="w-4 h-4 text-slate-400 hover:text-white" />
          </a>
          <a href="#" className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl transition-all" aria-label="Twitter">
            <Twitter className="w-4 h-4 text-slate-400 hover:text-white" />
          </a>
          <a href="#" className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl transition-all" aria-label="GitHub">
            <Github className="w-4 h-4 text-slate-400 hover:text-white" />
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <span>© 2026 DevCoWise Technologies. All rights reserved.</span>
        <div className="flex items-center space-x-6">
          <a href="#" className="hover:text-slate-300">Privacy Policy</a>
          <a href="#" className="hover:text-slate-300">Terms of Service</a>
          <a href="#" className="hover:text-slate-300">SLA Agreement</a>
          <a href="#" className="hover:text-slate-300">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}
