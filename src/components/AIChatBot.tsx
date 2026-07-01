/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Sparkles, ShieldCheck, DollarSign, Calendar, TrendingUp, Bot, User, FileSpreadsheet, ClipboardCheck, ArrowRight } from 'lucide-react';
import { ChatMessage } from '../types';

export default function AIChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: "Hello! I am DevCoWise Advisor, your digital transformation copilot. Select a pre-computed diagnostic path below or type a question about modernizing your stack.",
      timestamp: new Date(),
      suggestions: [
        '📊 Run Cloud Cost Leak Audit',
        '🛡️ Assess Cyber Risk Posture',
        '🧠 Custom GenAI Strategy Map',
        '⚙️ Modernize Legacy Codebase'
      ]
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const triggerReply = (promptText: string) => {
    setIsTyping(true);

    setTimeout(() => {
      let replyText = '';
      let suggestions: string[] = [];
      let report: ChatMessage['report'] = undefined;

      const lower = promptText.toLowerCase();

      if (lower.includes('cost') || lower.includes('cloud') || lower.includes('leak')) {
        replyText = "Our predictive audits identify that 30%+ of multi-cloud enterprise deployments are lost to idle environments, unattached volumes, and rigid computing nodes. Based on standard enterprise footprints, here is your diagnostic breakdown:";
        report = {
          recommendation: "Establish automated auto-scaling rules and containerize batch applications.",
          focusAreas: ["Scale idle VMs to zero", "Switch database instances to pay-per-use configurations", "Enforce FinOps lifecycle policies on object storage"],
          estSavings: "32% ($140,000 / year avg)",
          timeline: "3 Weeks"
        };
        suggestions = ['🛡️ Assess Cyber Risk Posture', '🧠 Custom GenAI Strategy Map'];
      } else if (lower.includes('cyber') || lower.includes('security') || lower.includes('risk') || lower.includes('posture')) {
        replyText = "Securing highly active enterprise networks requires moving from perimeter firewalls to deep continuous DevSecOps pipeline controls. Here is our prioritized action roadmap:";
        report = {
          recommendation: "Deploy centralized IAM conditional access policies and continuous container image scanning.",
          focusAreas: ["Integrate secret-scanners into CI/CD hooks", "Adopt zero-trust network slicing topologies", "Establish 24/7 SIEM alert workflows"],
          estSavings: "99.9% breach surface reduction",
          timeline: "4 Weeks"
        };
        suggestions = ['📊 Run Cloud Cost Leak Audit', '⚙️ Modernize Legacy Codebase'];
      } else if (lower.includes('genai') || lower.includes('ai') || lower.includes('strategy')) {
        replyText = "AI works best when securely linked to actual enterprise database records. Here is how we recommend integrating large language models with strict compliance rails:";
        report = {
          recommendation: "Deploy a Retrieval-Augmented Generation (RAG) platform on secure private cloud nodes.",
          focusAreas: ["Embed localized vector indexing engines", "Train custom context-filter guardrails", "Enforce SOC 2 credential boundaries"],
          estSavings: "40% customer support efficiency gains",
          timeline: "2 Weeks"
        };
        suggestions = ['📊 Run Cloud Cost Leak Audit', '⚙️ Modernize Legacy Codebase'];
      } else if (lower.includes('modernize') || lower.includes('legacy') || lower.includes('code')) {
        replyText = "Replacing old mainframes or large monoliths is safest using the Strangler Fig pattern, wrapping old tables with real-time Kafka messaging layers.";
        report = {
          recommendation: "Establish intermediate API gateway layers to transition transaction paths incrementally.",
          focusAreas: ["Deploy Change Data Capture (CDC) databases", "Isolate micro-containers", "Automate rollback checks"],
          estSavings: "65% feature delivery speed improvement",
          timeline: "8 Weeks"
        };
        suggestions = ['🧠 Custom GenAI Strategy Map', '🛡️ Assess Cyber Risk Posture'];
      } else {
        replyText = `Thank you for your inquiry about "${promptText}". At DevCoWise, we specialize in solving complex engineering challenges. Our principal architects typically deliver detailed proof-of-concepts inside 2 weeks. Would you like to schedule an immediate discovery call with our solutions team?`;
        suggestions = ['📊 Run Cloud Cost Leak Audit', '🛡️ Assess Cyber Risk Posture', '🧠 Custom GenAI Strategy Map'];
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `reply-${Date.now()}`,
          sender: 'ai',
          text: replyText,
          timestamp: new Date(),
          suggestions,
          report
        }
      ]);
      setIsTyping(false);
    }, 1200);
  };

  const handleSend = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    triggerReply(textToSend);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Action Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 bg-gradient-to-tr from-[#2F80ED] to-[#00C2FF] rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-105 active:scale-95 cursor-pointer transition-all duration-300 relative group"
          id="chat-toggle-btn"
          aria-label="Open Advisor Chat"
        >
          <Sparkles className="w-6 h-6 animate-pulse" />
          <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-slate-900 text-white text-xs px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            Consult Digital AI Advisor
          </span>
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white dark:border-[#07111F] flex items-center justify-center text-[9px] text-white font-bold">1</span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="w-[360px] sm:w-[400px] h-[550px] bg-white dark:bg-[#07111F] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800/80 flex flex-col overflow-hidden animate-scale-in">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#081C3D] to-[#0F2A5F] p-4 text-white flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                <Bot className="w-5 h-5 text-[#00C2FF]" />
              </div>
              <div>
                <h4 className="font-sans text-sm font-bold tracking-tight">Enterprise IT Advisor</h4>
                <div className="flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 block animate-pulse"></span>
                  <span className="text-[10px] font-mono tracking-wider text-slate-300">ONLINE • ANALYTICS BOT</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 hover:bg-white/10 rounded-lg text-slate-300 hover:text-white transition-all cursor-pointer"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50 dark:bg-slate-900/30">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} space-y-1`}>
                <div className="flex items-start space-x-2.5 max-w-[85%]">
                  {msg.sender === 'ai' && (
                    <div className="w-7 h-7 rounded-lg bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/40 flex items-center justify-center shrink-0">
                      <Sparkles className="w-4 h-4 text-[#2F80ED]" />
                    </div>
                  )}
                  <div className="space-y-2">
                    <div
                      className={`p-3 rounded-2xl text-xs font-sans leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-gradient-to-tr from-[#2F80ED] to-[#00C2FF] text-white rounded-tr-none'
                          : 'bg-white dark:bg-[#0E1B2D] text-slate-800 dark:text-slate-200 border border-slate-100 dark:border-slate-800/80 rounded-tl-none shadow-sm'
                      }`}
                    >
                      {msg.text}
                    </div>

                    {/* Embed Interactive Report Card */}
                    {msg.report && (
                      <div className="bg-slate-50 dark:bg-[#13253D] border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 space-y-3 shadow-md">
                        <div className="flex items-center space-x-1.5 border-b border-slate-200 dark:border-slate-800 pb-2">
                          <ClipboardCheck className="w-4 h-4 text-[#00C2FF]" />
                          <span className="text-[10px] font-mono tracking-wider uppercase text-[#00C2FF] font-bold">Diagnostic Insight Report</span>
                        </div>
                        <div className="space-y-1.5">
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">CORE SUGGESTION:</p>
                          <p className="text-xs font-semibold text-slate-800 dark:text-white leading-snug">{msg.report.recommendation}</p>
                        </div>
                        <div className="space-y-1.5">
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">PRIORITY STEPS:</p>
                          <ul className="space-y-1 text-xs">
                            {msg.report.focusAreas.map((step, idx) => (
                              <li key={idx} className="flex items-start space-x-1.5">
                                <span className="text-[#2F80ED] text-[10px] font-bold mt-0.5">•</span>
                                <span className="text-slate-700 dark:text-slate-300 leading-normal">{step}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="grid grid-cols-2 gap-2 border-t border-slate-200 dark:border-slate-800 pt-2.5 text-xs">
                          <div className="flex items-center space-x-1">
                            <DollarSign className="w-4 h-4 text-emerald-500" />
                            <div>
                              <span className="text-[9px] font-mono text-slate-400 uppercase block">Est. Saving</span>
                              <span className="font-bold text-emerald-500 text-xs block">{msg.report.estSavings}</span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-4 h-4 text-[#2F80ED]" />
                            <div>
                              <span className="text-[9px] font-mono text-slate-400 uppercase block">Timeline</span>
                              <span className="font-bold text-slate-700 dark:text-slate-300 text-xs block">{msg.report.timeline}</span>
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => handleSend("I want to discuss this action plan with a senior advisor.")}
                          className="w-full py-1.5 bg-[#2F80ED]/10 dark:bg-[#2F80ED]/20 hover:bg-[#2F80ED] hover:text-white border border-[#2F80ED]/30 rounded-lg text-[10px] font-semibold text-[#2F80ED] transition-all flex items-center justify-center space-x-1 mt-2.5"
                        >
                          <span>Forward to Sales Team</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    )}

                    {/* Suggestions Chips */}
                    {msg.suggestions && msg.suggestions.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {msg.suggestions.map((sug, i) => (
                          <button
                            key={i}
                            onClick={() => handleSend(sug.substring(2))}
                            className="text-[10px] font-sans font-medium px-2.5 py-1 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:border-[#2F80ED] hover:text-[#2F80ED] cursor-pointer transition-all"
                          >
                            {sug}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-center space-x-2 bg-white dark:bg-[#0E1B2D] border border-slate-100 dark:border-slate-800 p-3 rounded-2xl rounded-tl-none">
                  <div className="flex space-x-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Box */}
          <div className="p-3 bg-white dark:bg-[#07111F] border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
            <input
              type="text"
              placeholder="Ask about optimization or services..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend(inputText)}
              className="flex-1 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-[#2F80ED]"
            />
            <button
              onClick={() => handleSend(inputText)}
              disabled={!inputText.trim()}
              className="p-2.5 bg-gradient-to-tr from-[#2F80ED] to-[#00C2FF] text-white rounded-xl disabled:opacity-50 hover:opacity-95 active:scale-95 transition-all cursor-pointer shrink-0"
              aria-label="Send Message"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
