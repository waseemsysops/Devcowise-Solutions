/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Clock, Wifi, CheckCircle2, Building, ChevronRight } from 'lucide-react';
import { OFFICE_LOCATIONS } from '../data';

export default function GlobalOfficesMap() {
  const [selectedOffice, setSelectedOffice] = useState(OFFICE_LOCATIONS[0]);
  const [localTimes, setLocalTimes] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    const updateTimes = () => {
      const times: { [key: string]: string } = {};
      OFFICE_LOCATIONS.forEach((office) => {
        const options: Intl.DateTimeFormatOptions = {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
          timeZone: office.timezone === 'EST' ? 'America/New_York' :
                    office.timezone === 'GMT' ? 'Europe/London' :
                    office.timezone === 'SGT' ? 'Asia/Singapore' : 'Europe/Berlin'
        };
        times[office.city] = new Intl.DateTimeFormat('en-US', options).format(new Date());
      });
      setLocalTimes(times);
    };

    updateTimes();
    const interval = setInterval(updateTimes, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-5xl mx-auto bg-white dark:bg-[#07111F] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xl overflow-hidden p-6 lg:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left list of locations (5 cols) */}
        <div className="lg:col-span-5 space-y-3.5">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-3 mb-2">
            <span className="text-xs font-mono tracking-wider text-slate-400 uppercase">Regional Headquarters</span>
            <h4 className="font-sans text-lg font-bold text-slate-950 dark:text-white mt-1">Unified Global Operations</h4>
          </div>
          
          {OFFICE_LOCATIONS.map((loc) => {
            const isSelected = selectedOffice.city === loc.city;
            return (
              <button
                key={loc.city}
                onClick={() => setSelectedOffice(loc)}
                className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between group cursor-pointer ${
                  isSelected
                    ? 'border-[#2F80ED] bg-[#2F80ED]/5 dark:bg-[#2F80ED]/10 shadow-sm'
                    : 'border-slate-200/60 dark:border-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                }`}
              >
                <div className="flex items-center space-x-3.5">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center border transition-all ${
                    isSelected
                      ? 'bg-[#2F80ED] text-white border-[#2F80ED]'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-transparent group-hover:scale-105'
                  }`}>
                    <Building className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h5 className="font-sans text-sm font-bold text-slate-900 dark:text-white">{loc.city} Hub</h5>
                    <span className="text-xs text-slate-500 dark:text-slate-400">{loc.country}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-mono text-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded">
                    {loc.ping}
                  </span>
                  <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform ${isSelected ? 'translate-x-1 text-[#2F80ED]' : 'group-hover:translate-x-0.5'}`} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Right side details Panel (7 cols) */}
        <div className="lg:col-span-7 bg-slate-50/60 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800/60 rounded-2xl p-6 space-y-6 relative overflow-hidden">
          {/* Subtle Abstract Grid background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000005_1px,transparent_1px),linear-gradient(to_bottom,#00000005_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] [background-size:24px_24px]"></div>
          
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 dark:border-slate-800/60 pb-4 gap-3">
            <div>
              <span className="text-xs font-mono tracking-wider text-[#00C2FF] uppercase font-bold">OPERATIONAL DETAILS</span>
              <h4 className="font-sans text-xl font-bold text-slate-950 dark:text-white mt-0.5">{selectedOffice.city} Office Hub</h4>
            </div>
            
            <div className="flex items-center space-x-2 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/40 px-3 py-1.5 rounded-xl">
              <Wifi className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
              <span className="text-xs font-mono font-bold text-emerald-500">Live Connection: {selectedOffice.ping}</span>
            </div>
          </div>

          <div className="relative z-10 space-y-4 text-sm font-sans">
            <div className="flex items-start space-x-3.5">
              <MapPin className="w-4.5 h-4.5 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <span className="text-[10px] font-mono text-slate-400 uppercase block mb-0.5">Mailing Address</span>
                <span className="text-slate-800 dark:text-slate-200 font-medium leading-relaxed">{selectedOffice.address}</span>
              </div>
            </div>

            <div className="flex items-start space-x-3.5 border-t border-slate-200/40 dark:border-slate-800/40 pt-4">
              <Phone className="w-4.5 h-4.5 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <span className="text-[10px] font-mono text-slate-400 uppercase block mb-0.5">Telephone Hotline</span>
                <a href={`tel:${selectedOffice.phone.replace(/[^0-9+]/g, '')}`} className="text-[#2F80ED] hover:underline font-semibold tracking-tight">
                  {selectedOffice.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start space-x-3.5 border-t border-slate-200/40 dark:border-slate-800/40 pt-4">
              <Clock className="w-4.5 h-4.5 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <span className="text-[10px] font-mono text-slate-400 uppercase block mb-0.5">Local Business Time</span>
                <span className="font-mono text-base font-bold text-slate-800 dark:text-slate-100">
                  {localTimes[selectedOffice.city] || 'Calculating...'}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 ml-2">({selectedOffice.timezone})</span>
              </div>
            </div>
          </div>

          {/* SRE Uptime Confirmation badge */}
          <div className="relative z-10 p-4 bg-[#2F80ED]/5 dark:bg-[#2F80ED]/10 rounded-xl border border-[#2F80ED]/10 flex items-center space-x-3">
            <CheckCircle2 className="w-5 h-5 text-[#2F80ED] shrink-0" />
            <span className="text-xs text-slate-700 dark:text-slate-300 leading-normal">
              This regional node synchronizes active-active databases over a dedicated VPN mesh network with <strong>99.999% SLA Uptime reliability</strong>.
            </span>
          </div>

        </div>

      </div>
    </div>
  );
}
