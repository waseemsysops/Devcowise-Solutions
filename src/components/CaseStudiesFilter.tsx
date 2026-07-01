/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Quote, CheckCircle2, TrendingUp, Cpu, Server, Network, ArrowRight } from 'lucide-react';
import { CASE_STUDIES } from '../data';
import { CaseStudy } from '../types';

export default function CaseStudiesFilter() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);

  const categories = [
    'All',
    'Banking & Financial Services',
    'Healthcare & Life Sciences',
    'Retail & Consumer Goods',
    'Textile & Manufacturing',
    'Information Technology Services'
  ];

  const getDisplayCategory = (cat: string) => {
    if (cat === 'All') return 'All Sectors';
    if (cat === 'Information Technology Services') return 'IT Services';
    return cat.split(' & ')[0];
  };

  const filteredCaseStudies = selectedCategory === 'All'
    ? CASE_STUDIES
    : CASE_STUDIES.filter(cs => cs.industry === selectedCategory);

  return (
    <div className="space-y-8">
      {/* Category Filter Chips */}
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4.5 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
              selectedCategory === cat
                ? 'bg-[#081C3D] text-[#00C2FF] dark:bg-[#2F80ED] dark:text-white shadow-md'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700/80'
            }`}
          >
            {getDisplayCategory(cat)}
          </button>
        ))}
      </div>

      {/* Case Studies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCaseStudies.map((cs) => (
          <div
            key={cs.id}
            onClick={() => setActiveCase(cs)}
            className="group bg-white dark:bg-[#07111F] rounded-2xl border border-slate-200/60 dark:border-slate-800/80 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
          >
            <div>
              {/* Header Image */}
              <div className="relative h-48 overflow-hidden bg-slate-900">
                <img
                  src={cs.heroImage}
                  alt={cs.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute top-3 left-3 bg-white/90 dark:bg-[#07111F]/90 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-mono uppercase font-bold text-[#2F80ED]">
                  {getDisplayCategory(cs.industry)}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 space-y-3">
                <span className="text-[10px] font-mono tracking-wider text-slate-400 uppercase">{cs.client}</span>
                <h4 className="font-sans text-base font-bold text-slate-900 dark:text-white group-hover:text-[#2F80ED] transition-colors leading-snug">
                  {cs.title}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  {cs.tagline}
                </p>
              </div>
            </div>

            {/* Metrics Footer preview */}
            <div className="p-5 pt-0 border-t border-slate-100/50 dark:border-slate-800/50 mt-4 flex items-center justify-between">
              <div className="flex items-center space-x-1 text-emerald-500 font-mono text-xs font-bold">
                <TrendingUp className="w-4 h-4" />
                <span>{cs.metrics[0].value}{cs.metrics[0].suffix}</span>
                <span className="text-[10px] text-slate-400 dark:text-slate-500 font-sans font-normal">({cs.metrics[0].label.split(' ')[0]})</span>
              </div>
              <span className="text-xs font-semibold text-[#2F80ED] hover:underline flex items-center space-x-1 shrink-0">
                <span>View Architecture</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Case Study Deep-Dive Details Drawer (Modal) */}
      {activeCase && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-[#07111F] w-full max-w-4xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh] animate-scale-in">
            {/* Modal Header */}
            <div className="bg-[#081C3D] text-white p-5 flex items-center justify-between border-b border-slate-800">
              <div>
                <span className="text-[10px] font-mono text-[#00C2FF] uppercase tracking-wider">{activeCase.client} • {activeCase.industry}</span>
                <h3 className="font-sans text-base sm:text-lg font-bold tracking-tight mt-0.5">{activeCase.title}</h3>
              </div>
              <button
                onClick={() => setActiveCase(null)}
                className="p-1.5 hover:bg-white/10 rounded-lg text-slate-300 hover:text-white transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Scroll Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              
              {/* Problem vs Solution Split */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2.5">
                  <h4 className="text-xs font-mono tracking-wider text-rose-500 uppercase font-bold">BUSINESS CHALLENGE</h4>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-sans">{activeCase.problem}</p>
                </div>
                <div className="space-y-2.5">
                  <h4 className="text-xs font-mono tracking-wider text-emerald-500 uppercase font-bold">THE SOLUTION DELIVERED</h4>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-sans">{activeCase.solution}</p>
                </div>
              </div>

              {/* Architecture Blueprint Visualization */}
              <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-5 space-y-4">
                <div className="flex items-center space-x-2 border-b border-slate-200 dark:border-slate-800/80 pb-3">
                  <Cpu className="w-5 h-5 text-[#2F80ED]" />
                  <h4 className="font-sans text-sm font-bold text-slate-900 dark:text-white">{activeCase.architecture.title}</h4>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {activeCase.architecture.steps.map((step, idx) => (
                    <div key={idx} className="p-3 bg-white dark:bg-[#0E1B2D] border border-slate-150 dark:border-slate-800 rounded-xl relative">
                      <span className="absolute top-2.5 right-3 text-[10px] font-mono text-[#00C2FF] font-bold">0{idx + 1}</span>
                      <h5 className="font-sans text-xs font-bold text-slate-900 dark:text-white mb-1.5 pr-6">{step.title}</h5>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">{step.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies capsule list */}
              <div className="space-y-2.5">
                <h5 className="text-[10px] font-mono tracking-wider text-slate-400 uppercase">Core Solution Stack</h5>
                <div className="flex flex-wrap gap-2">
                  {activeCase.technologies.map((t) => (
                    <span key={t} className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300 border border-transparent dark:border-slate-800">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* High-Impact Metrics counters */}
              <div className="border-t border-b border-slate-200 dark:border-slate-800 py-6 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center bg-slate-50/40 dark:bg-slate-900/10 rounded-xl">
                {activeCase.metrics.map((met, i) => (
                  <div key={i} className="space-y-1">
                    <span className="text-[10px] font-mono text-slate-400 uppercase block">{met.label}</span>
                    <span className="text-2xl sm:text-3xl font-bold font-mono tracking-tight text-[#2F80ED] block">
                      {met.value}{met.suffix}
                    </span>
                  </div>
                ))}
              </div>

              {/* Testimonial Quote */}
              <div className="bg-[#2F80ED]/5 dark:bg-[#2F80ED]/10 border border-[#2F80ED]/10 rounded-2xl p-5 relative overflow-hidden">
                <Quote className="absolute right-4 top-4 w-12 h-12 text-blue-500/10 pointer-events-none" />
                <blockquote className="relative z-10 text-sm italic font-medium text-slate-800 dark:text-slate-200 leading-relaxed mb-4">
                  "{activeCase.testimonial.quote}"
                </blockquote>
                <div className="relative z-10 flex items-center space-x-3 text-xs">
                  <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-[#2F80ED] font-bold">
                    {activeCase.testimonial.author[0]}
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 dark:text-white leading-none">{activeCase.testimonial.author}</h5>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">{activeCase.testimonial.role}, {activeCase.testimonial.company}</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Modal Action footer */}
            <div className="bg-slate-50 dark:bg-[#0C1B2D] p-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-500">Need a similar architecture?</span>
              <button
                onClick={() => setActiveCase(null)}
                className="px-5 py-2 bg-gradient-to-r from-[#2F80ED] to-[#00C2FF] text-white font-semibold text-xs rounded-xl shadow cursor-pointer hover:opacity-95"
              >
                Discuss Scoping Framework
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
