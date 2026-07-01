/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { Briefcase, MapPin, Clock, CheckCircle2, ArrowRight, Upload, X, ShieldCheck, Heart } from 'lucide-react';
import { CAREERS_LIST } from '../data';
import { CareerOpening } from '../types';

export default function CareersPortal() {
  const [selectedDept, setSelectedDept] = useState<string>('All');
  const [selectedJob, setSelectedJob] = useState<CareerOpening | null>(null);
  const [applyJob, setApplyJob] = useState<CareerOpening | null>(null);

  // Application form state
  const [applicant, setApplicant] = useState({
    fullName: '',
    email: '',
    phone: '',
    linkedin: '',
    cover: '',
    newsletter: true
  });
  const [resume, setResume] = useState<{ name: string; size: string } | null>(null);
  const [applied, setApplied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const departments = ['All', 'AI & Data', 'Engineering', 'Cybersecurity'];

  const filteredJobs = selectedDept === 'All'
    ? CAREERS_LIST
    : CAREERS_LIST.filter(j => j.department === selectedDept);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setApplicant(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const f = e.target.files[0];
      setResume({
        name: f.name,
        size: (f.size / 1024 / 1024).toFixed(2) + ' MB'
      });
    }
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setApplied(true);
  };

  return (
    <div className="space-y-8">
      {/* Search & filters */}
      <div className="flex flex-wrap justify-center gap-2">
        {departments.map((dept) => (
          <button
            key={dept}
            onClick={() => {
              setSelectedDept(dept);
              setSelectedJob(null);
            }}
            className={`px-4.5 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
              selectedDept === dept
                ? 'bg-[#081C3D] text-[#00C2FF] dark:bg-[#2F80ED] dark:text-white shadow-md'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700/80'
            }`}
          >
            {dept === 'All' ? 'All Divisions' : dept}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left column: List of jobs (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-3 mb-2">
            <span className="text-xs font-mono tracking-wider text-slate-400 uppercase">ACTIVE VACANCIES</span>
            <h4 className="font-sans text-lg font-bold text-slate-950 dark:text-white mt-1">Discover Your Next Chapter</h4>
          </div>

          <div className="space-y-3">
            {filteredJobs.map((job) => {
              const isSelected = selectedJob?.id === job.id;
              return (
                <button
                  key={job.id}
                  onClick={() => setSelectedJob(job)}
                  className={`w-full text-left p-4 rounded-xl border transition-all space-y-3 cursor-pointer ${
                    isSelected
                      ? 'border-[#2F80ED] bg-[#2F80ED]/5 dark:bg-[#2F80ED]/10 shadow-sm'
                      : 'border-slate-200/60 dark:border-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] font-mono tracking-wider text-slate-400 uppercase">{job.department}</span>
                      <h5 className="font-sans text-sm font-bold text-slate-900 dark:text-white mt-0.5">{job.title}</h5>
                    </div>
                    <span className="text-[10px] font-mono font-bold text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                      {job.type}
                    </span>
                  </div>

                  <div className="flex items-center space-x-4 text-xs text-slate-500 dark:text-slate-400">
                    <span className="flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{job.location}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{job.experience} Exp</span>
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right column: Selected job detailed specifications (7 cols) */}
        <div className="lg:col-span-7">
          {selectedJob ? (
            <div className="bg-white dark:bg-[#07111F] rounded-2xl border border-slate-200 dark:border-slate-800/80 p-6 space-y-6 shadow-xl animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-150 dark:border-slate-800/80 pb-4 gap-4">
                <div>
                  <span className="text-[10px] font-mono text-[#2F80ED] uppercase tracking-wider">{selectedJob.department}</span>
                  <h3 className="font-sans text-xl font-bold text-slate-950 dark:text-white mt-0.5">{selectedJob.title}</h3>
                  <div className="flex items-center space-x-3 text-xs text-slate-500 dark:text-slate-400 mt-2">
                    <span className="flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{selectedJob.location}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                      <span>{selectedJob.type}</span>
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setApplyJob(selectedJob)}
                  className="px-5 py-2.5 bg-gradient-to-r from-[#2F80ED] to-[#00C2FF] text-white font-semibold text-xs rounded-xl shadow cursor-pointer hover:opacity-95"
                >
                  Apply For This Role
                </button>
              </div>

              <div className="space-y-4 text-sm font-sans leading-relaxed text-slate-700 dark:text-slate-300">
                <p>{selectedJob.description}</p>

                {/* Responsibilities list */}
                <div className="space-y-2">
                  <h5 className="text-xs font-mono tracking-wider text-slate-400 uppercase font-bold">Key Responsibilities</h5>
                  <ul className="space-y-1.5 text-xs">
                    {selectedJob.responsibilities.map((resp, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <span className="text-[#2F80ED] font-bold">•</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Requirements list */}
                <div className="space-y-2 pt-2">
                  <h5 className="text-xs font-mono tracking-wider text-slate-400 uppercase font-bold">Structural Requirements</h5>
                  <ul className="space-y-1.5 text-xs">
                    {selectedJob.requirements.map((req, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <span className="text-red-400 font-bold">•</span>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Benefits list */}
                <div className="space-y-2 pt-2 bg-slate-50 dark:bg-slate-900/30 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                  <h5 className="text-xs font-mono tracking-wider text-emerald-500 uppercase font-bold flex items-center space-x-1">
                    <Heart className="w-3.5 h-3.5 shrink-0" />
                    <span>Perks & Compensations</span>
                  </h5>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-2">
                    {selectedJob.benefits.map((ben, i) => (
                      <li key={i} className="flex items-center space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span className="text-slate-600 dark:text-slate-300">{ben}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>
          ) : (
            <div className="bg-slate-50/60 dark:bg-slate-900/20 border border-slate-200/50 dark:border-slate-800/60 rounded-2xl p-12 text-center text-slate-500">
              <Briefcase className="w-12 h-12 text-slate-400 mx-auto mb-3" />
              <p className="text-sm font-medium">Select an active opening from the list on the left to review responsibilities, technical stacks, and compensations.</p>
            </div>
          )}
        </div>
      </div>

      {/* Careers application Form Modal */}
      {applyJob && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#07111F] w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-scale-in">
            {/* Modal Header */}
            <div className="bg-[#081C3D] text-white p-4 flex items-center justify-between border-b border-slate-800">
              <div>
                <span className="text-[10px] font-mono text-[#00C2FF] uppercase tracking-wider">APPLYING FOR:</span>
                <h4 className="font-sans text-sm font-bold tracking-tight mt-0.5">{applyJob.title}</h4>
              </div>
              <button
                onClick={() => {
                  setApplyJob(null);
                  setApplied(false);
                  setResume(null);
                }}
                className="p-1.5 hover:bg-white/10 rounded-lg text-slate-300 hover:text-white transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              {applied ? (
                <div className="text-center py-6 space-y-4 animate-scale-in">
                  <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500 rounded-full flex items-center justify-center mx-auto text-emerald-500">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="font-sans text-base font-bold text-slate-950 dark:text-white">Application Received</h5>
                    <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto mt-1">
                      Thanks, <strong>{applicant.fullName}</strong>. Your profile has been logged in our HR systems under reference <strong>#{Math.floor(Math.random() * 90000 + 10000)}</strong>.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setApplyJob(null);
                      setApplied(false);
                      setResume(null);
                      setApplicant({ fullName: '', email: '', phone: '', linkedin: '', cover: '', newsletter: true });
                    }}
                    className="px-4 py-2 bg-gradient-to-r from-[#2F80ED] to-[#00C2FF] text-white font-semibold text-xs rounded-xl shadow cursor-pointer hover:opacity-95"
                  >
                    Close Portal
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="space-y-4 text-xs font-sans">
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700 dark:text-slate-300">Full Name *</label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      placeholder="Jane Doe"
                      value={applicant.fullName}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2 text-slate-900 dark:text-white outline-none focus:border-[#2F80ED]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="font-semibold text-slate-700 dark:text-slate-300">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="jane@doe.com"
                        value={applicant.email}
                        onChange={handleInputChange}
                        className="w-full bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2 text-slate-900 dark:text-white outline-none focus:border-[#2F80ED]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-semibold text-slate-700 dark:text-slate-300">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder="+1 (555) 012-9230"
                        value={applicant.phone}
                        onChange={handleInputChange}
                        className="w-full bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2 text-slate-900 dark:text-white outline-none focus:border-[#2F80ED]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700 dark:text-slate-300">LinkedIn Profile URL</label>
                    <input
                      type="url"
                      name="linkedin"
                      placeholder="https://linkedin.com/in/janedoe"
                      value={applicant.linkedin}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2 text-slate-900 dark:text-white outline-none focus:border-[#2F80ED]"
                    />
                  </div>

                  {/* CV Trigger */}
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700 dark:text-slate-300">CV/Resume Document *</label>
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="border border-dashed border-slate-300 dark:border-slate-800 rounded-xl p-4 text-center cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/20"
                    >
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept=".pdf,.doc,.docx"
                        className="hidden"
                        required
                      />
                      <Upload className="w-6 h-6 text-slate-400 mx-auto mb-1.5" />
                      {resume ? (
                        <p className="text-emerald-500 font-semibold">{resume.name} ({resume.size})</p>
                      ) : (
                        <p className="text-slate-500 text-[11px]">Click to upload PDF, Word document up to 10MB</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700 dark:text-slate-300">Cover message</label>
                    <textarea
                      name="cover"
                      rows={3}
                      placeholder="Tell us a bit about your engineering background or technical goals..."
                      value={applicant.cover}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2 text-slate-900 dark:text-white outline-none focus:border-[#2F80ED]"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-gradient-to-r from-[#2F80ED] to-[#00C2FF] text-white font-semibold text-sm rounded-xl shadow cursor-pointer hover:opacity-95"
                  >
                    Submit Resume Brief
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
