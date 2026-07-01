/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { Upload, CheckCircle2, Calculator, Clock, Users, DollarSign, ArrowRight, FileText, X, Sparkles } from 'lucide-react';
import { SERVICES, INDUSTRIES } from '../data';

interface FormState {
  firstName: string;
  lastName: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  industry: string;
  serviceInterested: string;
  budget: string;
  description: string;
  newsletterOptIn: boolean;
}

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({
    firstName: '',
    lastName: '',
    company: '',
    email: '',
    phone: '',
    country: '',
    industry: '',
    serviceInterested: 'ai-solutions',
    budget: '$50,000 - $150,000',
    description: '',
    newsletterOptIn: true
  });

  const [files, setFiles] = useState<{ name: string; size: string }[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setForm(prev => ({ ...prev, [name]: checked }));
    } else {
      setForm(prev => ({ ...prev, [name]: value }));
    }
  };

  // Drag and drop mechanics
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const uploadedFiles = (Array.from(e.dataTransfer.files) as File[]).map(f => ({
        name: f.name,
        size: (f.size / 1024 / 1024).toFixed(2) + ' MB'
      }));
      setFiles(prev => [...prev, ...uploadedFiles]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const uploadedFiles = (Array.from(e.target.files) as File[]).map(f => ({
        name: f.name,
        size: (f.size / 1024 / 1024).toFixed(2) + ' MB'
      }));
      setFiles(prev => [...prev, ...uploadedFiles]);
    }
  };

  const removeFile = (idx: number) => {
    setFiles(prev => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  // Live client-side project advisor calculations based on Form
  const getResourceAllocation = () => {
    const b = form.budget;
    const srv = form.serviceInterested;

    let devs = 2;
    let archs = 1;
    let timeline = '8-12 Weeks';

    if (b.includes('$150,000 - $500,000')) {
      devs = 4;
      archs = 1;
      timeline = '12-18 Weeks';
    } else if (b.includes('$500,000+')) {
      devs = 8;
      archs = 2;
      timeline = '20-32 Weeks';
    }

    if (srv === 'digital-transformation' || srv === 'cybersecurity') {
      timeline = timeline.replace('Weeks', 'Weeks Audit Phase');
    }

    return { devs, archs, pm: 1, timeline };
  };

  const calculation = getResourceAllocation();

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* Left side: Calculator & Pitch Column (5 cols) */}
      <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
        <div className="bg-[#081C3D] text-white rounded-2xl p-6 shadow-xl border border-slate-800 relative overflow-hidden">
          {/* Subtle decoration gradient */}
          <div className="absolute top-0 right-0 w-44 h-44 bg-gradient-to-bl from-blue-500/20 to-cyan-500/0 rounded-full blur-2xl"></div>
          
          <div className="relative z-10 flex items-center space-x-2 text-xs font-mono tracking-wider text-[#00C2FF] uppercase font-bold mb-3">
            <Calculator className="w-4.5 h-4.5" />
            <span>Interactive Resource Estimator</span>
          </div>
          
          <h4 className="relative z-10 font-sans text-lg font-bold tracking-tight mb-2">Simulated Project Blueprint</h4>
          <p className="relative z-10 text-xs text-slate-400 mb-6 leading-relaxed">
            As you tweak the contact selections on the right, we compute real-time staff structures and timelines matching your specifications.
          </p>

          <div className="relative z-10 space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-slate-900/60 p-3 rounded-xl text-center border border-slate-800/80">
                <Users className="w-5 h-5 mx-auto text-[#00C2FF] mb-1.5" />
                <span className="text-[10px] font-mono text-slate-500 uppercase block">Engineers</span>
                <span className="text-sm font-bold font-mono">{calculation.devs} Devs</span>
              </div>
              <div className="bg-slate-900/60 p-3 rounded-xl text-center border border-slate-800/80">
                <Calculator className="w-5 h-5 mx-auto text-blue-400 mb-1.5" />
                <span className="text-[10px] font-mono text-slate-500 uppercase block">Architects</span>
                <span className="text-sm font-bold font-mono">{calculation.archs} Arc</span>
              </div>
              <div className="bg-slate-900/60 p-3 rounded-xl text-center border border-slate-800/80">
                <Clock className="w-5 h-5 mx-auto text-emerald-400 mb-1.5" />
                <span className="text-[10px] font-mono text-slate-500 uppercase block">Timeline</span>
                <span className="text-xs font-bold leading-none block pt-1 font-mono">{calculation.timeline.split(' ')[0]}</span>
              </div>
            </div>

            <div className="p-4 bg-slate-900/40 rounded-xl border border-slate-800/60 space-y-2.5 text-xs text-slate-300">
              <div className="flex items-center justify-between">
                <span>Core Solutions Lead:</span>
                <span className="font-semibold text-white">Dedicated PM Allocated</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Code Repository Security:</span>
                <span className="font-semibold text-emerald-400">CI/CD Standard Scan</span>
              </div>
              <div className="flex items-center justify-between">
                <span>SLA Support:</span>
                <span className="font-semibold text-[#00C2FF]">24/7 Priority Tier-3</span>
              </div>
            </div>

            <div className="pt-2 text-[11px] text-slate-400 text-center leading-normal">
              *Estimates are calculated using regional statistical metrics. Custom schedules will be detailed during discovery.
            </div>
          </div>
        </div>

        {/* Credentials pitch card */}
        <div className="p-6 bg-slate-50 dark:bg-slate-900/30 border border-slate-200/50 dark:border-slate-800/60 rounded-2xl space-y-4">
          <h5 className="text-xs font-mono tracking-wider text-slate-400 uppercase">Enterprise Onboarding SLA</h5>
          <ul className="space-y-3 text-xs leading-normal">
            <li className="flex items-start space-x-2">
              <span className="text-[#2F80ED] font-bold">•</span>
              <span><strong>Under 24 Hours:</strong> Initial technical scoping reply from an active engineering manager.</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-[#2F80ED] font-bold">•</span>
              <span><strong>Under 1 Week:</strong> Delivery of structural preliminary architecture blueprints and project schedules.</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-[#2F80ED] font-bold">•</span>
              <span><strong>Mutual NDA:</strong> Custom encrypted secure channels provisioned immediately.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Right side: Dynamic Form Canvas (7 cols) */}
      <div className="lg:col-span-7 bg-white dark:bg-[#07111F] rounded-2xl border border-slate-200 dark:border-slate-800/80 p-6 sm:p-8 shadow-xl">
        
        {submitted ? (
          <div className="py-12 text-center space-y-5 animate-scale-in">
            <div className="w-16 h-16 bg-emerald-500/10 border-2 border-emerald-500 rounded-full flex items-center justify-center mx-auto text-emerald-500 shadow-lg shadow-emerald-500/10">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-2 max-w-md mx-auto">
              <h3 className="font-sans text-xl font-bold text-slate-900 dark:text-white">Proposal Request Logged</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Thank you, <strong>{form.firstName}</strong>. Your digital transformation brief has been secured on our system. A senior solutions architect from our delivery team will contact you at <strong>{form.email}</strong>.
              </p>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-900/30 rounded-xl border border-slate-100 dark:border-slate-800 max-w-sm mx-auto text-left text-xs font-mono space-y-1 text-slate-600 dark:text-slate-400">
              <div className="flex justify-between font-bold border-b border-slate-200 dark:border-slate-800 pb-1.5 mb-1.5 text-slate-900 dark:text-white">
                <span>INQUIRY RECEIPT</span>
                <span>#{Math.floor(Math.random() * 900000 + 100000)}</span>
              </div>
              <p>COMPANY: {form.company}</p>
              <p>BUDGET: {form.budget}</p>
              <p>ESTIMATED TIMELINE: {calculation.timeline}</p>
              {files.length > 0 && <p>ATTACHMENTS: {files.length} document(s)</p>}
            </div>
            <button
              onClick={() => {
                setSubmitted(false);
                setForm({
                  firstName: '',
                  lastName: '',
                  company: '',
                  email: '',
                  phone: '',
                  country: '',
                  industry: '',
                  serviceInterested: 'ai-solutions',
                  budget: '$50,000 - $150,000',
                  description: '',
                  newsletterOptIn: true
                });
                setFiles([]);
              }}
              className="px-6 py-2.5 bg-gradient-to-tr from-[#2F80ED] to-[#00C2FF] text-white font-semibold text-xs rounded-xl shadow cursor-pointer hover:opacity-95"
            >
              Submit Another Brief
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">First Name *</label>
                <input
                  type="text"
                  name="firstName"
                  required
                  placeholder="Alistair"
                  value={form.firstName}
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#2F80ED] text-slate-900 dark:text-white"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Last Name *</label>
                <input
                  type="text"
                  name="lastName"
                  required
                  placeholder="Devlin"
                  value={form.lastName}
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#2F80ED] text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Corporate Email *</label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="ceo@company.com"
                  value={form.email}
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 dark:bg-slate-900/40 border border-[#2F80ED]/30 focus:border-[#2F80ED] dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm outline-none text-slate-900 dark:text-white"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Corporate Telephone</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+1 (555) 019-9230"
                  value={form.phone}
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#2F80ED] text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Company Name *</label>
                <input
                  type="text"
                  name="company"
                  required
                  placeholder="Enterprise Corp"
                  value={form.company}
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#2F80ED] text-slate-900 dark:text-white"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Country *</label>
                <input
                  type="text"
                  name="country"
                  required
                  placeholder="United States"
                  value={form.country}
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#2F80ED] text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Industry Segment *</label>
                <select
                  name="industry"
                  required
                  value={form.industry}
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#2F80ED] text-slate-900 dark:text-white"
                >
                  <option value="">Select Sector...</option>
                  {INDUSTRIES.map(i => (
                    <option key={i.id} value={i.id}>{i.name}</option>
                  ))}
                  <option value="other">Other/SME</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Core Service of Interest *</label>
                <select
                  name="serviceInterested"
                  required
                  value={form.serviceInterested}
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#2F80ED] text-slate-900 dark:text-white"
                >
                  {SERVICES.map(s => (
                    <option key={s.id} value={s.id}>{s.title}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Target Budget Allocation *</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {['$50,000 - $150,000', '$150,000 - $500,000', '$500,000+'].map((tier) => {
                  const isSelected = form.budget === tier;
                  return (
                    <button
                      type="button"
                      key={tier}
                      onClick={() => setForm(p => ({ ...p, budget: tier }))}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-semibold font-mono cursor-pointer transition-all ${
                        isSelected
                          ? 'border-[#2F80ED] bg-[#2F80ED]/5 text-[#2F80ED]'
                          : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                      }`}
                    >
                      {tier}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Project Scoping Description *</label>
              <textarea
                name="description"
                required
                rows={4}
                placeholder="Briefly describe your systems context, required outcomes, or scheduling milestones..."
                value={form.description}
                onChange={handleInputChange}
                className="w-full bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#2F80ED] text-slate-900 dark:text-white"
              ></textarea>
            </div>

            {/* Drag & Drop File Zone */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Scoping Documents (RFPs, Diagrams)</label>
              <div
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all ${
                  dragActive
                    ? 'border-[#2F80ED] bg-blue-50/10'
                    : 'border-slate-300 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/20'
                }`}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  className="hidden"
                  multiple
                  onChange={handleFileSelect}
                  accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.zip"
                />
                <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2.5 animate-pulse" />
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  <span className="font-semibold text-[#2F80ED]">Click to browse</span> or drag and drop your scoping documents here
                </p>
                <p className="text-[10px] text-slate-400 mt-1">PDF, Word, Images, ZIP up to 15MB each</p>
              </div>

              {/* Uploaded Files Tracker */}
              {files.length > 0 && (
                <div className="space-y-1.5 pt-2">
                  {files.map((file, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2 bg-slate-100 dark:bg-slate-800/60 border border-slate-200/40 rounded-xl text-xs">
                      <div className="flex items-center space-x-2 truncate pr-2">
                        <FileText className="w-4 h-4 text-[#2F80ED]" />
                        <span className="font-medium text-slate-800 dark:text-slate-200 truncate">{file.name}</span>
                        <span className="text-[10px] text-slate-400">({file.size})</span>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeFile(idx);
                        }}
                        className="text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Newsletter Opt in */}
            <div className="flex items-start space-x-2.5 pt-1">
              <input
                type="checkbox"
                name="newsletterOptIn"
                id="newsletterOptIn"
                checked={form.newsletterOptIn}
                onChange={handleInputChange}
                className="w-4 h-4 mt-0.5 rounded text-[#2F80ED] bg-slate-100 border-slate-300 accent-[#2F80ED]"
              />
              <label htmlFor="newsletterOptIn" className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
                I would like to receive the monthly <strong>DevCoWise Enterprise Whitepaper</strong> containing global IT market predictions and cloud migration reports.
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-[#2F80ED] to-[#00C2FF] text-white font-sans font-semibold text-sm rounded-xl shadow-lg hover:opacity-95 cursor-pointer flex items-center justify-center space-x-2"
            >
              <span>Initialize Project Engagement</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

      </div>
    </div>
  );
}
