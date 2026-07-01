/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Terminal,
  Cloud,
  Network,
  GitBranch,
  Database,
  Brain,
  Cpu,
  Layout,
  Compass,
  Lock,
  Radio,
  Layers,
  BarChart3,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { TechStackItem } from '../types';

interface InteractiveTechStackProps {
  techStack: string[];
  techStackDetails?: TechStackItem[];
}

const iconMap: { [key: string]: React.ComponentType<any> } = {
  'java spring': Terminal,
  'azure': Cloud,
  'kubernetes': Network,
  'kubernetes slices': Network,
  'apache kafka': GitBranch,
  'postgresql': Database,
  'postgresql postgis': Database,
  'timescaledb': Database,
  'influxdb': Database,
  'redis': Database,
  'elasticsearch': Database,
  'python ml': Brain,
  'python nlp': Brain,
  'python optimization': Brain,
  'python': Brain,
  'aws healthlake': Cloud,
  'aws iot core': Cloud,
  'aws serverless': Cloud,
  'node.js': Cpu,
  'react': Layout,
  'tensorflow': Cpu,
  'terraform': Compass,
  'auth0': Lock,
  'mqtt protocol': Radio,
  'docker': Layers,
  'scala': Cpu,
  'apache spark': BarChart3,
  'iot cellular': Radio,
};

const colorMap: { [key: string]: { bg: string; text: string; border: string; glow: string } } = {
  'azure': { bg: 'bg-sky-500/10', text: 'text-sky-500 dark:text-sky-400', border: 'border-sky-500/20', glow: 'shadow-sky-500/10' },
  'aws': { bg: 'bg-orange-500/10', text: 'text-orange-500 dark:text-orange-400', border: 'border-orange-500/20', glow: 'shadow-orange-500/10' },
  'aws healthlake': { bg: 'bg-orange-500/10', text: 'text-orange-500 dark:text-orange-400', border: 'border-orange-500/20', glow: 'shadow-orange-500/10' },
  'aws iot core': { bg: 'bg-orange-500/10', text: 'text-orange-500 dark:text-orange-400', border: 'border-orange-500/20', glow: 'shadow-orange-500/10' },
  'aws serverless': { bg: 'bg-orange-500/10', text: 'text-orange-500 dark:text-orange-400', border: 'border-orange-500/20', glow: 'shadow-orange-500/10' },
  'kubernetes': { bg: 'bg-blue-500/10', text: 'text-blue-500 dark:text-blue-400', border: 'border-blue-500/20', glow: 'shadow-blue-500/10' },
  'kubernetes slices': { bg: 'bg-blue-500/10', text: 'text-blue-500 dark:text-blue-400', border: 'border-blue-500/20', glow: 'shadow-blue-500/10' },
  'react': { bg: 'bg-teal-500/10', text: 'text-teal-500 dark:text-teal-400', border: 'border-teal-500/20', glow: 'shadow-teal-500/10' },
  'java spring': { bg: 'bg-emerald-500/10', text: 'text-emerald-500 dark:text-emerald-400', border: 'border-emerald-500/20', glow: 'shadow-emerald-500/10' },
  'node.js': { bg: 'bg-emerald-500/10', text: 'text-emerald-500 dark:text-emerald-400', border: 'border-emerald-500/20', glow: 'shadow-emerald-500/10' },
  'go': { bg: 'bg-cyan-500/10', text: 'text-cyan-500 dark:text-cyan-400', border: 'border-cyan-500/20', glow: 'shadow-cyan-500/10' },
  'python': { bg: 'bg-yellow-500/10', text: 'text-yellow-600 dark:text-yellow-400', border: 'border-yellow-500/20', glow: 'shadow-yellow-500/10' },
  'python ml': { bg: 'bg-indigo-500/10', text: 'text-indigo-500 dark:text-indigo-400', border: 'border-indigo-500/20', glow: 'shadow-indigo-500/10' },
  'python nlp': { bg: 'bg-indigo-500/10', text: 'text-indigo-500 dark:text-indigo-400', border: 'border-indigo-500/20', glow: 'shadow-indigo-500/10' },
  'python optimization': { bg: 'bg-indigo-500/10', text: 'text-indigo-500 dark:text-indigo-400', border: 'border-indigo-500/20', glow: 'shadow-indigo-500/10' },
  'apache kafka': { bg: 'bg-purple-500/10', text: 'text-purple-500 dark:text-purple-400', border: 'border-purple-500/20', glow: 'shadow-purple-500/10' },
  'mqtt protocol': { bg: 'bg-violet-500/10', text: 'text-violet-500 dark:text-violet-400', border: 'border-violet-500/20', glow: 'shadow-violet-500/10' },
  'postgresql': { bg: 'bg-indigo-600/10', text: 'text-indigo-600 dark:text-indigo-400', border: 'border-indigo-600/20', glow: 'shadow-indigo-600/10' },
  'postgresql postgis': { bg: 'bg-indigo-600/10', text: 'text-indigo-600 dark:text-indigo-400', border: 'border-indigo-600/20', glow: 'shadow-indigo-600/10' },
  'timescaledb': { bg: 'bg-blue-600/10', text: 'text-blue-600 dark:text-blue-400', border: 'border-blue-600/20', glow: 'shadow-blue-600/10' },
  'influxdb': { bg: 'bg-blue-400/10', text: 'text-blue-500 dark:text-blue-400', border: 'border-blue-400/20', glow: 'shadow-blue-400/10' },
  'redis': { bg: 'bg-rose-500/10', text: 'text-rose-500 dark:text-rose-400', border: 'border-rose-500/20', glow: 'shadow-rose-500/10' },
  'elasticsearch': { bg: 'bg-amber-500/10', text: 'text-amber-500 dark:text-amber-400', border: 'border-amber-500/20', glow: 'shadow-amber-500/10' },
  'auth0': { bg: 'bg-red-500/10', text: 'text-red-500 dark:text-red-400', border: 'border-red-500/20', glow: 'shadow-red-500/10' },
  'terraform': { bg: 'bg-fuchsia-500/10', text: 'text-fuchsia-500 dark:text-fuchsia-400', border: 'border-fuchsia-500/20', glow: 'shadow-fuchsia-500/10' },
  'docker': { bg: 'bg-cyan-500/10', text: 'text-cyan-500 dark:text-cyan-400', border: 'border-cyan-500/20', glow: 'shadow-cyan-500/10' },
  'scala': { bg: 'bg-red-600/10', text: 'text-red-600 dark:text-red-400', border: 'border-red-600/20', glow: 'shadow-red-600/10' },
  'apache spark': { bg: 'bg-orange-600/10', text: 'text-orange-600 dark:text-orange-400', border: 'border-orange-600/20', glow: 'shadow-orange-600/10' },
  'iot cellular': { bg: 'bg-green-500/10', text: 'text-green-500 dark:text-green-400', border: 'border-green-500/20', glow: 'shadow-green-500/10' },
  'tensorflow': { bg: 'bg-orange-500/10', text: 'text-orange-500 dark:text-orange-400', border: 'border-orange-500/20', glow: 'shadow-orange-500/10' }
};

export default function InteractiveTechStack({ techStack, techStackDetails = [] }: InteractiveTechStackProps) {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);
  const [selectedTech, setSelectedTech] = useState<string | null>(null);

  // Reconcile regular techStack with details
  const resolvedDetails: TechStackItem[] = techStack.map(name => {
    const detail = techStackDetails.find(d => d.name.toLowerCase() === name.toLowerCase());
    if (detail) return detail;

    // Direct match if not exact casing
    const fallbackDetail = techStackDetails.find(d =>
      d.name.toLowerCase().includes(name.toLowerCase()) ||
      name.toLowerCase().includes(d.name.toLowerCase())
    );
    if (fallbackDetail) return { name, description: fallbackDetail.description };

    return {
      name,
      description: `Deployed as a cornerstone element of our secure, distributed microservice framework for highly-scalable operations.`
    };
  });

  const getTechIcon = (name: string) => {
    const normalized = name.toLowerCase();
    const Icon = iconMap[normalized] || iconMap[normalized.split(' ')[0]] || Cpu;
    return <Icon className="w-5 h-5" />;
  };

  const getColors = (name: string) => {
    const normalized = name.toLowerCase();
    return colorMap[normalized] || colorMap[normalized.split(' ')[0]] || {
      bg: 'bg-slate-100 dark:bg-slate-800',
      text: 'text-slate-700 dark:text-slate-300',
      border: 'border-slate-200 dark:border-slate-700/80',
      glow: 'shadow-slate-500/5'
    };
  };

  // Set initial selected item on mount
  React.useEffect(() => {
    if (resolvedDetails.length > 0) {
      setSelectedTech(resolvedDetails[0].name);
    }
  }, [techStack]);

  const activeTech = resolvedDetails.find(d => d.name === (hoveredTech || selectedTech)) || resolvedDetails[0];

  return (
    <div className="space-y-4" id="interactive-tech-stack-section">
      <div className="flex items-center space-x-2">
        <Sparkles className="w-4.5 h-4.5 text-[#00C2FF] animate-pulse" />
        <h5 className="text-[11px] font-mono tracking-widest text-[#00C2FF] uppercase font-bold">
          Interactive Architecture Blueprints Stack
        </h5>
      </div>
      
      <p className="text-[11px] text-slate-500 dark:text-slate-400 italic">
        Hover over any technology badge to inspect its dynamic enterprise resolution blueprint. Tap for mobile visualization.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Badges Column */}
        <div className="lg:col-span-7 flex flex-wrap content-start gap-2 bg-slate-100/50 dark:bg-slate-900/40 p-4 rounded-xl border border-slate-200/40 dark:border-slate-800/60">
          {resolvedDetails.map((tech) => {
            const colors = getColors(tech.name);
            const isHovered = hoveredTech === tech.name;
            const isSelected = selectedTech === tech.name;
            const isAnyHovered = hoveredTech !== null;
            const opacityClass = isAnyHovered 
              ? (isHovered ? 'opacity-100 scale-102 ring-2 ring-[#00C2FF]/30' : 'opacity-40') 
              : (isSelected ? 'ring-1 ring-[#2F80ED]/40 bg-white dark:bg-slate-800' : 'opacity-100');

            return (
              <motion.button
                key={tech.name}
                id={`tech-badge-${tech.name.replace(/\s+/g, '-').toLowerCase()}`}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
                onMouseEnter={() => setHoveredTech(tech.name)}
                onMouseLeave={() => setHoveredTech(null)}
                onClick={() => setSelectedTech(tech.name)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-xl border text-xs font-semibold font-mono cursor-pointer transition-all duration-300 shadow-sm ${colors.bg} ${colors.text} ${colors.border} ${colors.glow} ${opacityClass}`}
              >
                <div className="shrink-0">{getTechIcon(tech.name)}</div>
                <span>{tech.name}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Dynamic Tooltip Display Panel */}
        <div className="lg:col-span-5 flex">
          <AnimatePresence mode="wait">
            {activeTech && (
              <motion.div
                key={activeTech.name}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.2 }}
                className="w-full flex flex-col justify-between p-4.5 bg-[#081C3D] text-white rounded-xl border border-slate-700/50 shadow-lg relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-500/10 to-transparent rounded-full blur-2xl pointer-events-none"></div>
                
                <div className="space-y-3.5 relative z-10 text-left">
                  <div className="flex items-center justify-between border-b border-slate-700/40 pb-2">
                    <span className="text-[10px] font-mono uppercase text-[#00C2FF] font-bold tracking-wider">
                      Applied Technology Impact
                    </span>
                    <div className="flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      <span className="text-[9px] font-mono text-slate-300">Active Deployment</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2.5">
                    <div className={`p-1.5 rounded-lg border bg-white/5 border-white/10 ${getColors(activeTech.name).text}`}>
                      {getTechIcon(activeTech.name)}
                    </div>
                    <h6 className="font-display text-sm font-bold tracking-tight text-white">{activeTech.name}</h6>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    {activeTech.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-700/30 flex items-center justify-between text-[10px] text-slate-400 font-mono relative z-10">
                  <span>SYSTEM BLUEPRINT SECURED</span>
                  <div className="flex items-center text-[#00C2FF]">
                    <span>Verified Implementation</span>
                    <ChevronRight className="w-3 h-3 ml-0.5" />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
