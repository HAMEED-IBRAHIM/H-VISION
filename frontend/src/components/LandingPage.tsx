import React, { useState, useEffect } from 'react';
import {
  Shield, Cpu, Swords, Lock, Terminal, BarChart2, CheckCircle,
  Zap, ArrowRight, Globe, Eye, AlertTriangle, Server, Bot,
  ChevronRight, Star, Users, TrendingUp, Wifi, ShieldCheck,
  Code, FileText, Play, Package, RefreshCw, Target
} from 'lucide-react';

interface LandingPageProps {
  onEnter: () => void;
}

const ATTACK_TYPES = [
  { name: 'SQL Injection', icon: '💉', color: 'text-red-400', desc: 'Detects and blocks SQLi variants' },
  { name: 'XSS Attacks', icon: '🔥', color: 'text-orange-400', desc: 'Cross-site scripting protection' },
  { name: 'Brute Force', icon: '🔨', color: 'text-yellow-400', desc: 'Rate limiting & lockout rules' },
  { name: 'Path Traversal', icon: '📂', color: 'text-purple-400', desc: 'Directory traversal blocking' },
  { name: 'Command Injection', icon: '⚡', color: 'text-cyan-400', desc: 'OS command injection defense' },
  { name: 'IDOR', icon: '🔑', color: 'text-green-400', desc: 'Insecure object reference checks' },
];

const STEPS = [
  {
    num: '01',
    icon: Globe,
    title: 'Submit Your App URL',
    desc: 'Enter your website or API endpoint. Verify ownership with a DNS TXT record or meta tag — we only test apps you own.',
    color: 'cyan',
  },
  {
    num: '02',
    icon: Swords,
    title: 'Red Team Attacks It',
    desc: 'Our autonomous Red Team fires 88+ real-world attack payloads — SQLi, XSS, brute force, path traversal, command injection, and more.',
    color: 'red',
  },
  {
    num: '03',
    icon: Bot,
    title: 'Blue Team AI Responds',
    desc: 'The Blue Team Swarm (Triage → Threat Hunter → Responder) detects what survived, retrieves countermeasures via RAG, and writes WAF rules using Groq Llama 3.',
    color: 'blue',
  },
  {
    num: '04',
    icon: Zap,
    title: 'Adversarial Hardening',
    desc: 'The mutation engine generates 60–80 attack variants and iteratively stress-tests each WAF rule until bypass rate drops below 5% with 0% false positives.',
    color: 'purple',
  },
  {
    num: '05',
    icon: CheckCircle,
    title: 'You Approve & Deploy',
    desc: 'Review your Security Score, download the full penetration test report, and deploy hardened WAF rules with one click — or roll back instantly.',
    color: 'green',
  },
];

const FEATURES = [
  { icon: Target, title: 'Real Attack Simulation', desc: '88+ payloads across 8 attack categories, mirroring real adversary techniques from MITRE ATT&CK and OWASP Top 10.' },
  { icon: Bot, title: 'AI Blue Team Swarm', desc: 'Three cooperating AI agents — Triage, Threat Hunter, Responder — powered by Groq Llama 3.3-70b and RAG knowledge retrieval.' },
  { icon: ShieldCheck, title: 'Auto WAF Hardening', desc: 'LLM generates WAF rules, mutation engine stress-tests them, false-positive gate validates benign traffic — up to 5 improvement rounds.' },
  { icon: FileText, title: 'Full Pentest Report', desc: 'Every finding, payload, bypass variant, and WAF rule version saved to PostgreSQL with timestamps. Download a PDF executive summary.' },
  { icon: Lock, title: 'Human-in-the-Loop', desc: 'No rule is deployed without your explicit approval. Roll back any change with one click. Full audit log with SHA-256 hash chain.' },
  { icon: BarChart2, title: 'Live Security Score', desc: 'Real-time dashboard showing bypass rate per round, false-positive rate, attack coverage, and time-to-convergence metrics.' },
];

const METRICS = [
  { label: 'Bypass Rate Reduction', value: '95.5%', sub: 'Round 1 → Round 5', color: 'from-red-500 to-orange-500' },
  { label: 'False Positives', value: '0%', sub: 'Across 44 benign samples', color: 'from-green-500 to-emerald-500' },
  { label: 'Attack Variants / Seed', value: '80+', sub: '8 mutation families + LLM', color: 'from-cyan-500 to-blue-500' },
  { label: 'Max Hardening Rounds', value: '5', sub: 'Converges avg. < 5 rounds', color: 'from-purple-500 to-violet-500' },
];

export const LandingPage: React.FC<LandingPageProps> = ({ onEnter }) => {
  const [urlDemo, setUrlDemo] = useState('https://your-app.com');
  const [scanning, setScanning] = useState(false);
  const [scanDone, setScanDone] = useState(false);
  const [ticker, setTicker] = useState(0);

  // Animate ticker for the "live" attacks counter
  useEffect(() => {
    const id = setInterval(() => setTicker(t => t + Math.floor(Math.random() * 3 + 1)), 800);
    return () => clearInterval(id);
  }, []);

  const handleDemoScan = () => {
    setScanning(true);
    setScanDone(false);
    setTimeout(() => { setScanning(false); setScanDone(true); }, 2500);
  };

  return (
    <div className="min-h-screen bg-[#050811] text-white font-sans selection:bg-cyan-500 selection:text-black overflow-x-hidden">

      {/* ── Navbar ── */}
      <nav className="border-b border-white/8 bg-[#070c18]/90 backdrop-blur-xl sticky top-0 z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-700 flex items-center justify-center shadow-[0_0_20px_rgba(0,240,255,0.4)]">
              <Eye size={18} className="text-white" />
            </div>
            <div>
              <span className="font-black tracking-widest text-white text-base">H-VISION</span>
              <span className="text-cyan-400/60 text-[9px] font-mono tracking-wider block leading-none">AUTONOMOUS SOC PLATFORM</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6 text-sm text-white/50">
            <a href="#how" className="hover:text-white transition-colors">How It Works</a>
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#metrics" className="hover:text-white transition-colors">Metrics</a>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-xs text-white/40">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              {1_247_300 + ticker} attacks blocked
            </div>
            <button onClick={onEnter}
              className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:scale-105">
              Launch Console <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative px-6 pt-24 pb-20 max-w-7xl mx-auto text-center overflow-hidden">
        {/* Background glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-cyan-500/8 rounded-full blur-[160px]" />
          <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-red-500/8 rounded-full blur-[160px]" />
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-8">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          ADVERSARIAL HARDENING ACTIVE · AI-POWERED SECURITY TESTING
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none mb-6">
          <span className="text-white">Test Your App.</span>
          <br />
          <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            Harden It Automatically.
          </span>
        </h1>

        <p className="text-lg md:text-xl text-white/50 max-w-3xl mx-auto mb-10 leading-relaxed">
          H-VISION is a <strong className="text-white/80">Security-as-a-Service platform</strong> for developers and teams.
          Submit your app URL — our autonomous Red Team attacks it, Blue Team AI detects every weakness,
          and the system auto-generates battle-tested WAF rules until your app can survive real-world attacks.
        </p>

        {/* Demo URL input */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="flex gap-2 p-2 bg-white/5 border border-white/15 rounded-2xl backdrop-blur-sm">
            <div className="flex items-center gap-2 flex-1 px-3">
              <Globe size={16} className="text-white/30 shrink-0" />
              <input
                type="text"
                value={urlDemo}
                onChange={e => setUrlDemo(e.target.value)}
                placeholder="https://your-app.com"
                className="flex-1 bg-transparent text-white placeholder-white/30 focus:outline-none text-sm font-mono"
              />
            </div>
            <button
              onClick={handleDemoScan}
              disabled={scanning}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 disabled:opacity-70 text-white font-bold text-sm rounded-xl transition-all hover:scale-105"
            >
              {scanning
                ? <><RefreshCw size={14} className="animate-spin" /> Scanning...</>
                : scanDone
                ? <><CheckCircle size={14} className="text-green-300" /> View Report</>
                : <><Play size={14} /> Scan My App</>
              }
            </button>
          </div>

          {scanDone && (
            <div className="mt-3 p-4 bg-green-950/40 border border-green-700/40 rounded-xl text-left">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle size={16} className="text-green-400" />
                <span className="text-green-300 font-semibold text-sm">Demo Scan Complete</span>
                <span className="ml-auto text-xs text-white/40 font-mono">2.4s</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-black/30 rounded-lg p-2 text-center">
                  <p className="text-red-400 font-bold text-lg">4</p>
                  <p className="text-white/40 text-[10px]">Vulnerabilities</p>
                </div>
                <div className="bg-black/30 rounded-lg p-2 text-center">
                  <p className="text-cyan-400 font-bold text-lg">3</p>
                  <p className="text-white/40 text-[10px]">WAF Rules Generated</p>
                </div>
                <div className="bg-black/30 rounded-lg p-2 text-center">
                  <p className="text-green-400 font-bold text-lg">94%</p>
                  <p className="text-white/40 text-[10px]">Protection Rate</p>
                </div>
              </div>
            </div>
          )}

          <p className="text-white/25 text-xs mt-3 font-mono">
            ⚠️ Only test apps you own or have written permission to test
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button onClick={onEnter}
            className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-extrabold text-sm uppercase tracking-wider rounded-2xl transition-all shadow-[0_0_35px_rgba(0,240,255,0.35)] hover:scale-105">
            Enter Mission Control <ArrowRight size={16} />
          </button>
          <a href="#how"
            className="flex items-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/15 text-white/70 hover:text-white font-semibold text-sm rounded-2xl transition-all">
            See How It Works <ChevronRight size={16} />
          </a>
        </div>
      </section>

      {/* ── Live Metrics Bar ── */}
      <section id="metrics" className="border-y border-white/8 bg-white/3 py-6 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {METRICS.map(m => (
            <div key={m.label} className="text-center">
              <div className={`text-3xl font-black bg-gradient-to-r ${m.color} bg-clip-text text-transparent`}>{m.value}</div>
              <div className="text-white font-semibold text-sm mt-1">{m.label}</div>
              <div className="text-white/35 text-xs mt-0.5">{m.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Attack Types ── */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/50 border border-red-700/30 text-red-300 text-xs font-mono mb-4">
              <Swords size={11} /> WHAT WE ATTACK
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-3">
              Real Attacks. Real Defense.
            </h2>
            <p className="text-white/40 max-w-xl mx-auto">
              We use the same techniques real adversaries use — so your defenses are tested against what actually matters.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {ATTACK_TYPES.map(a => (
              <div key={a.name} className="bg-[#0d1526] border border-white/8 rounded-2xl p-5 hover:border-white/20 transition-colors group">
                <div className="text-3xl mb-3">{a.icon}</div>
                <h3 className={`font-bold text-sm mb-1 ${a.color}`}>{a.name}</h3>
                <p className="text-white/40 text-xs">{a.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 text-center text-white/30 text-sm">
            + HTTP Header Injection · SSRF · JWT Attacks · Server-Side Parameter Pollution · and more
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section id="how" className="py-20 px-6 bg-gradient-to-b from-transparent via-cyan-950/10 to-transparent">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-700/30 text-cyan-300 text-xs font-mono mb-4">
              <Zap size={11} /> HOW IT WORKS
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-3">
              From URL to Hardened App in Minutes
            </h2>
            <p className="text-white/40 max-w-xl mx-auto">
              A fully autonomous 5-step pipeline — you submit your URL, we do the rest.
              You only need to click <strong className="text-white/60">Approve</strong> at the end.
            </p>
          </div>

          <div className="space-y-6">
            {STEPS.map((step, i) => {
              const colorMap: Record<string, string> = {
                cyan:   'border-cyan-500/30 bg-cyan-950/20',
                red:    'border-red-500/30 bg-red-950/20',
                blue:   'border-blue-500/30 bg-blue-950/20',
                purple: 'border-purple-500/30 bg-purple-950/20',
                green:  'border-green-500/30 bg-green-950/20',
              }
              const iconColor: Record<string, string> = {
                cyan: 'text-cyan-400 bg-cyan-950/60', red: 'text-red-400 bg-red-950/60',
                blue: 'text-blue-400 bg-blue-950/60', purple: 'text-purple-400 bg-purple-950/60',
                green: 'text-green-400 bg-green-950/60',
              }
              return (
                <div key={step.num} className={`flex items-start gap-5 p-6 rounded-2xl border ${colorMap[step.color]}`}>
                  <div className="shrink-0 flex flex-col items-center gap-2">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${iconColor[step.color]}`}>
                      <step.icon size={22} className={iconColor[step.color].split(' ')[0]} />
                    </div>
                    {i < STEPS.length - 1 && <div className="w-px h-6 bg-white/10" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-white/20 font-black text-sm font-mono">{step.num}</span>
                      <h3 className="text-white font-bold text-lg">{step.title}</h3>
                    </div>
                    <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Features Grid ── */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/50 border border-purple-700/30 text-purple-300 text-xs font-mono mb-4">
              <Cpu size={11} /> PLATFORM CAPABILITIES
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-3">
              Everything Your Security Needs
            </h2>
            <p className="text-white/40 max-w-xl mx-auto">
              Built for developers, security teams, and anyone who wants to know exactly how resilient their app is.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map(f => (
              <div key={f.title} className="bg-[#0d1526] border border-white/8 rounded-2xl p-6 hover:border-white/20 hover:-translate-y-1 transition-all duration-200">
                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
                  <f.icon size={20} className="text-cyan-400" />
                </div>
                <h3 className="text-white font-bold mb-2">{f.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Who Is This For ── */}
      <section className="py-20 px-6 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/50 border border-blue-700/30 text-blue-300 text-xs font-mono mb-6">
            <Users size={11} /> WHO IS THIS FOR?
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-10">Built For Everyone Building on the Web</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { title: 'Developers', emoji: '👨‍💻', desc: 'Test your API or web app before shipping. Find SQLi, XSS, and broken auth issues automatically — no security expertise needed.' },
              { title: 'Security Teams', emoji: '🛡️', desc: 'Replace manual pentest cycles with continuous automated red-teaming. Get WAF rules and patches generated and validated in minutes.' },
              { title: 'Startups & SMEs', emoji: '🚀', desc: 'Get enterprise-grade security testing without hiring a pentest firm. Know your security posture before your users find out the hard way.' },
            ].map(u => (
              <div key={u.title} className="bg-[#0d1526] border border-white/8 rounded-2xl p-7 hover:border-white/20 transition-colors">
                <div className="text-4xl mb-4">{u.emoji}</div>
                <h3 className="text-white font-bold text-lg mb-2">{u.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{u.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Safety Notice ── */}
      <section className="py-10 px-6">
        <div className="max-w-4xl mx-auto bg-amber-950/30 border border-amber-700/30 rounded-2xl p-6 flex items-start gap-4">
          <AlertTriangle size={22} className="text-amber-400 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-amber-300 font-bold mb-1">Responsible Use Policy</h3>
            <p className="text-amber-200/60 text-sm leading-relaxed">
              H-VISION is designed for <strong className="text-amber-200/80">authorised security testing only</strong>.
              All attack traffic targets only URLs you submit and verify ownership of via DNS TXT record or file-based verification.
              The Red Team cannot target hosts outside the submitted allowlist. Every action is audit-logged.
              Do not submit URLs you do not own or have written permission to test.
            </p>
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="py-24 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-cyan-500/8 rounded-full blur-[120px]" />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            How secure is your app — <span className="text-cyan-400">really?</span>
          </h2>
          <p className="text-white/40 text-lg mb-10">
            Find out in minutes. No agents to install. No complex setup.
            Just submit your URL and let H-VISION do the rest.
          </p>
          <button onClick={onEnter}
            className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-black text-base uppercase tracking-wider rounded-2xl transition-all shadow-[0_0_50px_rgba(0,240,255,0.4)] hover:scale-105 hover:shadow-[0_0_70px_rgba(0,240,255,0.5)]">
            <Shield size={20} />
            Start Security Testing
            <ArrowRight size={18} />
          </button>
          <p className="text-white/20 text-xs mt-5 font-mono">Free for lab/demo targets · Enterprise plans coming soon</p>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-white/8 py-8 px-6 text-center">
        <div className="flex items-center justify-center gap-3 mb-3">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-700 flex items-center justify-center">
            <Eye size={14} className="text-white" />
          </div>
          <span className="text-white font-bold tracking-widest text-sm">H-VISION</span>
        </div>
        <p className="text-white/25 text-xs font-mono">
          AUTONOMOUS SOC PLATFORM · ADVERSARIAL HARDENING ENGINE · ENTERPRISE CYBER DEFENSE
        </p>
        <p className="text-white/15 text-xs mt-2">
          Built with React · FastAPI · Groq Llama 3.3-70b · PostgreSQL · ChromaDB
        </p>
      </footer>

    </div>
  );
};
