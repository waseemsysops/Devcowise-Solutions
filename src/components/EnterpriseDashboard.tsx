/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Cpu, Database, Activity, CheckCircle, TrendingUp, HardDrive, Lock, ShieldCheck, RefreshCw, BarChart2, Server, Globe2, Sparkles } from 'lucide-react';

interface MetricState {
  cpuLoad: number;
  memoryUsed: number;
  requestsSec: number;
  aiLatency: number;
  uptime: string;
}

export default function EnterpriseDashboard() {
  const [activeTab, setActiveTab] = useState<'cloud' | 'ai' | 'security'>('cloud');
  const [metrics, setMetrics] = useState<MetricState>({
    cpuLoad: 24,
    memoryUsed: 54,
    requestsSec: 1420,
    aiLatency: 18,
    uptime: '99.9984%'
  });
  const [logs, setLogs] = useState<string[]>([
    'SYSTEM: Cluster initialization complete. AKS active-active routing enabled.',
    'SECURITY: Threat scanner parsed 1,402 code lines. 0 vulnerabilities found.',
    'AI: fine-tuned Llama model loaded to GPU slice #4 with 100% weights.'
  ]);

  // Periodic simulated real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) => {
        const cpuChange = (Math.random() - 0.5) * 4;
        const memoryChange = (Math.random() - 0.5) * 2;
        const reqsChange = Math.floor((Math.random() - 0.5) * 100);
        const latChange = Math.floor((Math.random() - 0.5) * 4);

        return {
          cpuLoad: Math.min(Math.max(Math.floor(prev.cpuLoad + cpuChange), 10), 90),
          memoryUsed: Math.min(Math.max(Math.floor(prev.memoryUsed + memoryChange), 30), 95),
          requestsSec: Math.min(Math.max(prev.requestsSec + reqsChange, 800), 5000),
          aiLatency: Math.min(Math.max(prev.aiLatency + latChange, 12), 40),
          uptime: (99.998 + Math.random() * 0.001).toFixed(4) + '%'
        };
      });

      // Add random logs to the queue
      const actions = [
        'AI: Processed semantic search ingestion in 4ms.',
        'INFRA: Load balancer successfully shifted 10% traffic to Munich server.',
        'FINOPS: Auto-stopped idle sandbox VM instance. Saved $40/day.',
        'SECURITY: Prevented automated scraping attack from IP: 185.14.*',
        'DATA: Ingested 1.2M transactions to modern Lakehouse warehouse.'
      ];
      setLogs((prev) => [
        actions[Math.floor(Math.random() * actions.length)],
        prev[0],
        prev[1]
      ]);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white dark:bg-[#07111F] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-xl overflow-hidden max-w-5xl mx-auto">
      {/* Dashboard Topbar */}
      <div className="bg-slate-50 dark:bg-[#0C1B2D] border-b border-slate-200 dark:border-slate-800 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 text-[#2F80ED]">
            <Activity className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h4 className="font-sans text-base font-bold tracking-tight text-slate-900 dark:text-white">Solution Design Sandbox</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">Live simulation of our modern cloud integration benchmarks</p>
          </div>
        </div>
        
        {/* Toggle Controls */}
        <div className="flex items-center space-x-1.5 bg-slate-200/50 dark:bg-slate-900/60 p-1 rounded-xl">
          {['cloud', 'ai', 'security'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider cursor-pointer transition-all ${
                activeTab === tab
                  ? 'bg-white dark:bg-[#13253D] text-[#2F80ED] shadow-sm'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              {tab === 'cloud' ? 'Multi-Cloud SRE' : tab === 'ai' ? 'Cognitive AI' : 'Cyber compliance'}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border-b border-slate-200 dark:border-slate-800">
        
        {/* Left Side: Dynamic Architecture Diagram (8 cols) */}
        <div className="lg:col-span-8 p-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800">
          
          {/* Cloud SRE Tab */}
          {activeTab === 'cloud' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono tracking-wider text-[#2F80ED] uppercase font-bold">Multi-Region SRE Routing Blueprint</span>
                <span className="text-xs text-emerald-500 flex items-center space-x-1 font-mono">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>ACTIVE FAILOVER ENABLED</span>
                </span>
              </div>
              
              {/* Visual SVG Network Representation */}
              <div className="relative h-56 bg-slate-50 dark:bg-slate-900/40 rounded-xl border border-slate-100 dark:border-slate-800/60 flex items-center justify-around p-4 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(#2f80ed1a_1px,transparent_1px)] [background-size:16px_16px]"></div>
                
                {/* Node 1: Global Ingress */}
                <div className="flex flex-col items-center space-y-2 z-10">
                  <div className="w-12 h-12 rounded-xl bg-white dark:bg-slate-800 border-2 border-dashed border-[#2F80ED] flex items-center justify-center shadow-md animate-bounce" style={{ animationDuration: '4s' }}>
                    <Globe2 className="w-5 h-5 text-[#2F80ED]" />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-slate-800 dark:text-slate-300">Global DNS</span>
                  <span className="text-[9px] font-mono text-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 px-1.5 py-0.5 rounded">100% OK</span>
                </div>

                <div className="w-8 border-t-2 border-slate-300 dark:border-slate-700 relative">
                  <span className="absolute -top-1 left-1/2 w-1.5 h-1.5 bg-[#2F80ED] rounded-full animate-ping"></span>
                </div>

                {/* Node 2: Load Balancer */}
                <div className="flex flex-col items-center space-y-2 z-10">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#2F80ED] to-[#00C2FF] flex items-center justify-center shadow-lg text-white">
                    <Server className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-slate-800 dark:text-slate-300">Ingress Gateway</span>
                  <span className="text-[9px] font-mono text-slate-400">Layer-7 Route</span>
                </div>

                <div className="w-8 border-t-2 border-slate-300 dark:border-slate-700"></div>

                {/* Node 3 & 4 Split: AKS active-active */}
                <div className="flex flex-col space-y-4 z-10">
                  <div className="flex items-center space-x-2 p-2 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                    <span className="text-[10px] font-mono text-slate-700 dark:text-slate-300">Region-US (AKS)</span>
                  </div>
                  <div className="flex items-center space-x-2 p-2 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                    <span className="text-[10px] font-mono text-slate-700 dark:text-slate-300">Region-EU (AKS)</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="p-3 bg-slate-50 dark:bg-slate-900/30 rounded-xl border border-slate-100 dark:border-slate-800">
                  <span className="text-[10px] font-mono text-slate-400 uppercase block">Global Ingress requests</span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white font-mono">{metrics.requestsSec.toLocaleString()} /s</span>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-900/30 rounded-xl border border-slate-100 dark:border-slate-800">
                  <span className="text-[10px] font-mono text-slate-400 uppercase block">US-East Node Latency</span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white font-mono">14ms</span>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-900/30 rounded-xl border border-slate-100 dark:border-slate-800">
                  <span className="text-[10px] font-mono text-slate-400 uppercase block">EU-Central Latency</span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white font-mono">19ms</span>
                </div>
              </div>
            </div>
          )}

          {/* AI Tab */}
          {activeTab === 'ai' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono tracking-wider text-[#00C2FF] uppercase font-bold">RAG Data Ingestion Pipeline</span>
                <span className="text-xs text-amber-500 flex items-center space-x-1 font-mono">
                  <Sparkles className="w-3.5 h-3.5 animate-spin" />
                  <span>MODEL INFERENCE STREAMING</span>
                </span>
              </div>

              {/* Visual workflow steps */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { step: '1. Semantic parsing', desc: 'Enterprise databases mapped & chunked automatically.', icon: Database },
                  { step: '2. Vector index', desc: 'Text stored in pinecone vector grids.', icon: Cpu },
                  { step: '3. LLM synthesis', desc: 'Secure fine-tuned Llama model generates responses.', icon: Sparkles }
                ].map((item, idx) => (
                  <div key={idx} className="p-4 bg-slate-50 dark:bg-slate-900/40 rounded-xl border border-slate-100 dark:border-slate-800/80 relative">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-[#2F80ED] mb-3">
                      <item.icon className="w-4 h-4" />
                    </div>
                    <h5 className="text-xs font-bold text-slate-900 dark:text-white mb-1">{item.step}</h5>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-blue-50/40 dark:bg-blue-950/20 rounded-xl border border-blue-100/30 flex items-center justify-between text-xs font-sans">
                <span className="text-slate-600 dark:text-slate-300">Weighted Query Latency across models:</span>
                <span className="font-mono font-bold text-[#00C2FF]">{metrics.aiLatency}ms</span>
              </div>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono tracking-wider text-rose-500 uppercase font-bold">Continuous DevSecOps Auditing</span>
                <span className="text-xs text-emerald-500 flex items-center space-x-1 font-mono">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>0 BREACH SURFACE</span>
                </span>
              </div>

              <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-2 font-mono text-[11px] text-slate-300">
                <div className="flex items-center justify-between border-b border-slate-800 pb-1.5 mb-1.5">
                  <span className="text-slate-500">Pipeline compliance sweep:</span>
                  <span className="text-[#00C2FF]">COMPLETE</span>
                </div>
                <p className="text-emerald-400">[PASS] Secret scanning: No API keys exposed in commit history.</p>
                <p className="text-emerald-400">[PASS] Container scan: CVE vulnerabilities count = 0.</p>
                <p className="text-rose-400">[WARN] Identity check: Suspicious MFA request from Singapore rejected.</p>
                <p className="text-emerald-400">[PASS] Policy check: Encrypted S3 buckets verified successfully.</p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-3 bg-slate-50 dark:bg-slate-900/30 rounded-xl border border-slate-100 dark:border-slate-800">
                  <span className="text-slate-400 block mb-0.5 uppercase text-[9px]">SLA SOC-2 Active Scope</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">100% compliant</span>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-900/30 rounded-xl border border-slate-100 dark:border-slate-800">
                  <span className="text-slate-400 block mb-0.5 uppercase text-[9px]">MFA Policy coverage</span>
                  <span className="font-bold text-[#2F80ED]">Enforced globally</span>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Right Side: Telemetry Widgets (4 cols) */}
        <div className="lg:col-span-4 p-6 bg-slate-50/50 dark:bg-slate-900/20 space-y-6">
          <h5 className="text-xs font-mono tracking-wider text-slate-400 uppercase">System Telemetry Live</h5>

          {/* Metric Bar 1: CPU */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="font-medium text-slate-700 dark:text-slate-300">Kubernetes CPU Capacity</span>
              <span className="font-mono font-bold text-slate-900 dark:text-white">{metrics.cpuLoad}%</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-gradient-to-r from-[#2F80ED] to-[#00C2FF] h-full transition-all duration-500" style={{ width: `${metrics.cpuLoad}%` }}></div>
            </div>
          </div>

          {/* Metric Bar 2: Memory */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="font-medium text-slate-700 dark:text-slate-300">Memory Cluster Usage</span>
              <span className="font-mono font-bold text-slate-900 dark:text-white">{metrics.memoryUsed}%</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-gradient-to-r from-[#2F80ED] to-[#00C2FF] h-full transition-all duration-500" style={{ width: `${metrics.memoryUsed}%` }}></div>
            </div>
          </div>

          {/* Metric Block: Live uptime SLA */}
          <div className="border-t border-slate-200 dark:border-slate-800 pt-5 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs text-slate-500 font-sans">Active Sandbox SLA Uptime</span>
              <span className="px-2.5 py-1 rounded bg-emerald-50 dark:bg-emerald-950/40 text-emerald-500 font-mono text-xs font-bold">{metrics.uptime}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-slate-500 font-sans">Simulated DB Spares</span>
              <span className="font-mono text-xs text-slate-700 dark:text-slate-300 font-bold">12 Active Nodes</span>
            </div>
          </div>

          {/* Simulated System Log Terminal */}
          <div className="border-t border-slate-200 dark:border-slate-800 pt-5">
            <span className="text-[10px] font-mono tracking-wider text-slate-400 uppercase block mb-2">Live Orchestrator Logs</span>
            <div className="bg-[#030914] p-3 rounded-xl border border-slate-800 font-mono text-[9px] text-slate-400 h-28 overflow-hidden space-y-1.5 leading-normal">
              {logs.map((log, index) => (
                <div key={index} className="truncate">
                  <span className="text-[#00C2FF] mr-1">&gt;</span>
                  <span>{log}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Footer statistics counter bar */}
      <div className="p-4 bg-slate-50 dark:bg-[#0C1B2D] grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
        <div>
          <span className="text-[10px] font-mono uppercase text-slate-400 block">SLA Target</span>
          <span className="text-sm font-bold text-slate-800 dark:text-slate-200 font-mono">99.999%</span>
        </div>
        <div>
          <span className="text-[10px] font-mono uppercase text-slate-400 block">Security Audit</span>
          <span className="text-sm font-bold text-emerald-500 font-mono">SOC 2 Type II</span>
        </div>
        <div>
          <span className="text-[10px] font-mono uppercase text-slate-400 block">Ingress Bandwidth</span>
          <span className="text-sm font-bold text-[#2F80ED] font-mono">12.4 Gb/s</span>
        </div>
        <div>
          <span className="text-[10px] font-mono uppercase text-slate-400 block">Fine-Tune Loss</span>
          <span className="text-sm font-bold text-[#00C2FF] font-mono">0.0234 L</span>
        </div>
      </div>
    </div>
  );
}
