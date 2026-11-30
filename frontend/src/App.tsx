import { useState, useEffect, useRef, useCallback } from 'react'
import {
  Shield, Activity, Bot, FileText, Cpu, Zap, Send,
  Swords, Target, Upload, Play, Square, AlertTriangle, CheckCircle,
  BarChart2, Lock, Globe, Terminal, Eye, ChevronRight, Wifi,
  RefreshCw, AlertCircle, TrendingUp, Server, Code, Search, Network,
  Boxes, Radio, Flame, Trophy, Crosshair, LogIn, LogOut, User,
  ShieldCheck, Bug, Plus, Trash2, Bell, BellRing, Download,
  Gauge, Fingerprint, AlertOctagon, ClipboardList, Layers, MapPin, Scan,
  Skull, Clock, Calendar, ArrowRight, Hash, Sparkles, ShieldAlert, ChevronDown,
  Home, Settings, Package
} from 'lucide-react'
import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip,
  LineChart, Line, BarChart, Bar, Legend
} from 'recharts'
import { BrandIntro } from './components/BrandIntro'
import { LandingPage } from './components/LandingPage'
import { LoginModal } from './components/LoginModal'
import { HardeningArena } from './components/HardeningArena'
import { ExecutiveDashboard } from './components/ExecutiveDashboard'

const BASE_URL = ((import.meta as any).env?.VITE_API_URL || '').replace(/\/+$/, '')
const API = `${BASE_URL}/api/v1`

// ── Severity helpers ─────────────────────────────────────────────────────────
const SEVERITY_STYLE: Record<string, string> = {
  Critical: 'bg-red-950/60 border-red-600/50 text-red-300',
  High:     'bg-orange-950/60 border-orange-600/50 text-orange-300',
  Medium:   'bg-yellow-950/60 border-yellow-600/50 text-yellow-300',
  Low:      'bg-green-950/60 border-green-600/50 text-green-300',
}
const SEVERITY_BADGE: Record<string, string> = {
  Critical: 'bg-red-700/70 text-red-200',
  High:     'bg-orange-700/70 text-orange-200',
  Medium:   'bg-yellow-700/70 text-yellow-200',
  Low:      'bg-green-700/70 text-green-200',
}
const SEV_ICON: Record<string, string> = {
  Critical: '🔴', High: '🟠', Medium: '🟡', Low: '🟢'
}

// ── StatCard ─────────────────────────────────────────────────────────────────
function StatCard({ icon: Icon, label, value, sub, change, color = 'cyan' }: any) {
  const colorMap: Record<string, string> = {
    cyan:   'from-cyan-500/20 to-cyan-900/10 border-cyan-500/30 text-cyan-400',
    red:    'from-red-500/20 to-red-900/10 border-red-500/30 text-red-400',
    green:  'from-green-500/20 to-green-900/10 border-green-500/30 text-green-400',
    purple: 'from-purple-500/20 to-purple-900/10 border-purple-500/30 text-purple-400',
    orange: 'from-orange-500/20 to-orange-900/10 border-orange-500/30 text-orange-400',
  }
  const cls = colorMap[color] || colorMap.cyan
  return (
    <div className={`bg-gradient-to-br ${cls} border rounded-xl p-5 flex items-start gap-4 hover:scale-[1.02] transition-transform duration-200`}>
      <div className={`w-12 h-12 rounded-xl bg-black/30 flex items-center justify-center shrink-0`}>
        <Icon size={22} className={cls.split(' ').find(c => c.startsWith('text-'))} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-white/50 text-xs font-medium uppercase tracking-wider mb-1">{label}</p>
        <p className="text-white text-2xl font-bold leading-none">{value}</p>
        {sub && <p className="text-white/40 text-xs mt-1">{sub}</p>}
        {change && (
          <p className={`text-xs mt-1 font-medium ${change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
            {change} from last hour
          </p>
        )}
      </div>
    </div>
  )
}

// ── LiveTerminal ─────────────────────────────────────────────────────────────
function LiveTerminal({ logs, title }: { logs: string[], title: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => { if (ref.current) ref.current.scrollTop = ref.current.scrollHeight }, [logs])

  const classify = (line: string) => {
    if (line.includes('🚨') || line.includes('VULNERABLE') || line.includes('ERROR')) return 'text-red-400'
    if (line.includes('✅') || line.includes('complete') || line.includes('Healthy')) return 'text-emerald-400'
    if (line.includes('⚠️') || line.includes('WARNING') || line.includes('TIMEOUT')) return 'text-amber-400'
    if (line.includes('[SQL') || line.includes('[XSS') || line.includes('[BRUT') || line.includes('[CMD')) return 'text-orange-300'
    if (line.includes('[SOC') || line.includes('[Triage') || line.includes('[Threat')) return 'text-cyan-400'
    if (line.includes('Groq') || line.includes('AI') || line.includes('Llama')) return 'text-violet-400'
    return 'text-slate-300'
  }

  return (
    <div className="bg-[#070c16] border border-slate-800/60 rounded-xl overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-2.5 bg-[#0a0f1e] border-b border-slate-800/60">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/70" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
          <div className="w-3 h-3 rounded-full bg-green-500/70" />
        </div>
        <span className="text-slate-500 text-xs font-mono ml-2">{title}</span>
        <div className="ml-auto flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          <span className="text-green-400 text-[11px] font-semibold">LIVE</span>
        </div>
      </div>
      <div ref={ref} className="h-56 overflow-y-auto p-4 space-y-0.5">
        {logs.length === 0 && <p className="text-slate-600 font-mono text-xs">Waiting for activity...</p>}
        {logs.map((l, i) => <div key={i} className={`font-mono text-[11px] leading-5 ${classify(l)}`}>{l || '\u00a0'}</div>)}
      </div>
    </div>
  )
}

// ── FindingCard ───────────────────────────────────────────────────────────────
function FindingCard({ f }: { f: any }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`border rounded-xl overflow-hidden transition-all duration-200 ${SEVERITY_STYLE[f.severity]}`}>
      <button className="w-full flex items-center gap-3 p-4 text-left" onClick={() => setOpen(o => !o)}>
        <span className="text-xl">{SEV_ICON[f.severity]}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-white font-semibold text-sm">{f.type?.replace(/_/g,' ').toUpperCase()}</span>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${SEVERITY_BADGE[f.severity]}`}>{f.severity}</span>
            <span className="text-xs opacity-60 font-mono">{f.endpoint}</span>
          </div>
          <p className="text-xs opacity-70 mt-0.5 truncate">{f.description}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs opacity-50">{f.detected_at}</span>
          <ChevronRight size={14} className={`opacity-50 transition-transform ${open ? 'rotate-90' : ''}`} />
        </div>
      </button>
      {open && (
        <div className="px-4 pb-4 space-y-3 border-t border-white/10 pt-3">
          <div className="bg-black/30 rounded-lg p-3">
            <p className="text-xs font-mono text-white/80 leading-relaxed break-all">{f.payload}</p>
          </div>
          {f.evidence && (
            <div>
              <p className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-1">Evidence</p>
              <p className="text-xs text-white/70 leading-relaxed">{f.evidence}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  // ── Auth State ──
  const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem('hvision_auth') === 'true')
  const [loginUser, setLoginUser] = useState('')
  const [loginPass, setLoginPass] = useState('')
  const [loginError, setLoginError] = useState('')
  const [loginLoading, setLoginLoading] = useState(false)
  const [currentUser, setCurrentUser] = useState(localStorage.getItem('hvision_user') || '')
  const [currentRole, setCurrentRole] = useState(localStorage.getItem('hvision_role') || 'admin')

  const handleLogin = () => {
    setLoginLoading(true)
    setLoginError('')
    setTimeout(() => {
      if (loginUser.trim() && loginPass.trim()) {
        const role = loginUser.toLowerCase().includes('admin') ? 'admin'
          : loginUser.toLowerCase().includes('view') ? 'viewer' : 'analyst'
        setIsLoggedIn(true)
        setCurrentUser(loginUser)
        setCurrentRole(role)
        localStorage.setItem('hvision_auth', 'true')
        localStorage.setItem('hvision_user', loginUser)
        localStorage.setItem('hvision_role', role)
      } else {
        setLoginError('Please enter both username and password.')
      }
      setLoginLoading(false)
    }, 800)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setCurrentUser('')
    localStorage.removeItem('hvision_auth')
    localStorage.removeItem('hvision_user')
    localStorage.removeItem('hvision_role')
  }

  // ── Core State ──
  const [showIntro, setShowIntro] = useState(() => !sessionStorage.getItem('hvision_intro_seen'))
  const [showLanding, setShowLanding] = useState(false)
  const [activeTab, setActiveTab] = useState('dashboard')
  const [apiUp, setApiUp] = useState(false)

  const [rtStatus, setRtStatus] = useState<any>(null)
  const [findings, setFindings] = useState<any[]>([])
  const [history, setHistory] = useState<any[]>([])
  const [socLogs, setSocLogs] = useState<string[]>([])
  const [targetUrl, setTargetUrl] = useState('http://localhost:8001')
  const [launching, setLaunching] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'assistant', text: '🛡️ H-Vision AI (Llama3-70b) ready. Ask about vulnerabilities, MITRE ATT&CK techniques, WAF rules, or threat analysis.' }
  ])
  const [input, setInput] = useState('')
  const [chatLoading, setChatLoading] = useState(false)
  const [reports, setReports] = useState<any[]>([])
  const [filterSev, setFilterSev] = useState('All')
  const [patches, setPatches] = useState<any[]>([])
  const [wafRules, setWafRules] = useState<any[]>([])
  const [alerts, setAlerts] = useState<any[]>([])
  const [showAlertBanner, setShowAlertBanner] = useState(false)
  const [latestAlert, setLatestAlert] = useState('')
  const [soarPlaybooks, setSoarPlaybooks] = useState<any[]>([])
  const [killChain, setKillChain] = useState<any[]>([])
  const [showCredits, setShowCredits] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)

  // ── Mock live stats for dashboard ──
  const [liveStats, setLiveStats] = useState({
    incidents: 12, vulnerabilities: 28, protectionRate: 97.5, pendingPatches: 4
  })
  const [chartData] = useState(() =>
    ['12AM','2AM','4AM','6AM','8AM','10AM','12PM','2PM','4PM','6PM'].map((t, i) => ({
      time: t,
      incidents: Math.floor(10 + Math.random() * 40),
      findings: Math.floor(20 + Math.random() * 60),
      blocked: Math.floor(30 + Math.random() * 50),
    }))
  )
  const [recentIncidents] = useState([
    { time: '14:20', type: 'SQL Injection', severity: 'High', status: 'Investigating' },
    { time: '13:47', type: 'XSS Attack', severity: 'Medium', status: 'Resolved' },
    { time: '12:55', type: 'Brute Force', severity: 'Medium', status: 'Resolved' },
    { time: '11:30', type: 'Path Traversal', severity: 'High', status: 'Investigating' },
    { time: '10:12', type: 'Command Injection', severity: 'Critical', status: 'Escalated' },
  ])
  const [agentStatus] = useState([
    { name: 'Red Team Agent', status: 'Active', color: 'red' },
    { name: 'Blue Team Agent', status: 'Active', color: 'blue' },
    { name: 'RAG Engine', status: 'Active', color: 'green' },
    { name: 'Security Responder', status: 'Active', color: 'purple' },
  ])

  // ── API polling ──
  const fetchApi = useCallback(async (path: string) => {
    try {
      const r = await fetch(`${API}${path}`)
      if (!r.ok) return null
      return await r.json()
    } catch { return null }
  }, [])

  useEffect(() => {
    const checkApi = async () => {
      const r = await fetchApi('/health')
      setApiUp(!!r)
    }
    checkApi()
    const id = setInterval(checkApi, 30000)
    return () => clearInterval(id)
  }, [fetchApi])

  useEffect(() => {
    if (!isLoggedIn) return
    const poll = async () => {
      const [st, fi, hi, al] = await Promise.all([
        fetchApi('/red-team/status'),
        fetchApi('/findings?limit=20'),
        fetchApi('/red-team/history?limit=10'),
        fetchApi('/alerts?limit=5'),
      ])
      if (st) setRtStatus(st)
      if (fi) setFindings(Array.isArray(fi) ? fi : fi.findings || [])
      if (hi) setHistory(Array.isArray(hi) ? hi : hi.runs || [])
      if (al) {
        const list = Array.isArray(al) ? al : al.alerts || []
        setAlerts(list)
        if (list.length > 0 && list[0]?.message !== latestAlert) {
          setLatestAlert(list[0]?.message || '')
          setShowAlertBanner(true)
          setTimeout(() => setShowAlertBanner(false), 5000)
        }
      }
    }
    poll()
    const id = setInterval(poll, 15000)
    return () => clearInterval(id)
  }, [isLoggedIn, fetchApi, latestAlert])

  // ── Send chat ──
  const sendMsg = async () => {
    if (!input.trim() || chatLoading) return
    const q = input.trim()
    setInput('')
    setMessages(m => [...m, { role: 'user', text: q }])
    setChatLoading(true)
    try {
      const r = await fetch(`${API}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: q, context: 'security_analysis' })
      })
      if (r.ok) {
        const d = await r.json()
        setMessages(m => [...m, { role: 'assistant', text: d.response || d.message || 'No response.' }])
      } else {
        setMessages(m => [...m, { role: 'assistant', text: '⚠️ AI service temporarily unavailable. Backend is at capacity.' }])
      }
    } catch {
      setMessages(m => [...m, { role: 'assistant', text: '⚠️ Could not reach backend. Check API connectivity.' }])
    }
    setChatLoading(false)
  }

  // ── Launch red team ──
  const launchAttack = async () => {
    setLaunching(true)
    setSocLogs(l => [...l, `[${new Date().toLocaleTimeString()}] 🚀 Launching Red Team scan on ${targetUrl}...`])
    try {
      const r = await fetch(`${API}/red-team/launch`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ target_url: targetUrl, phases: ['sql_injection','xss','brute_force'] })
      })
      if (r.ok) {
        setSocLogs(l => [...l, '✅ Red Team scan launched successfully!'])
      } else {
        setSocLogs(l => [...l, '⚠️ Scan launch failed — check API connectivity.'])
      }
    } catch {
      setSocLogs(l => [...l, '⚠️ Cannot reach backend. Demo mode active.'])
    }
    setLaunching(false)
  }

  // ── NAV config ──
  const NAV = [
    { id: 'dashboard',  label: 'Dashboard',     icon: Home },
    { id: 'incidents',  label: 'Incidents',      icon: AlertTriangle },
    { id: 'findings',   label: 'Findings',       icon: Bug },
    { id: 'redteam',    label: 'Red Team',       icon: Swords },
    { id: 'blueteam',   label: 'Blue Team',      icon: ShieldCheck },
    { id: 'waf',        label: 'WAF',            icon: Shield },
    { id: 'hardening',  label: 'AI Hardening',   icon: Zap },
    { id: 'patches',    label: 'Patches',        icon: Package },
    { id: 'reports',    label: 'Reports',        icon: FileText },
    { id: 'ai_chat',    label: 'AI Assistant',   icon: Bot },
    { id: 'analytics',  label: 'Analytics',      icon: BarChart2 },
    { id: 'settings',   label: 'Settings',       icon: Settings },
  ]

  // ── Show brand intro ──
  if (showIntro) {
    return (
      <BrandIntro
        onComplete={() => {
          sessionStorage.setItem('hvision_intro_seen', '1')
          setShowIntro(false)
          setShowLanding(true)
        }}
        onSkipToConsole={() => {
          sessionStorage.setItem('hvision_intro_seen', '1')
          setShowIntro(false)
        }}
      />
    )
  }

  // ── Show landing ──
  if (showLanding) {
    return (
      <LandingPage
        onEnter={() => setShowLanding(false)}
      />
    )
  }

  // ── Login ──
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#070b18] flex items-center justify-center p-4 relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-[120px]" />
          <div className="absolute inset-0 opacity-10"
            style={{ backgroundImage: 'linear-gradient(to right,rgba(6,182,212,0.1) 1px,transparent 1px),linear-gradient(to bottom,rgba(6,182,212,0.1) 1px,transparent 1px)', backgroundSize: '40px 40px' }} />
        </div>

        <div className="w-full max-w-md relative z-10">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-700 shadow-[0_0_40px_rgba(0,240,255,0.4)] mb-4">
              <Eye size={36} className="text-white" />
            </div>
            <h1 className="text-4xl font-black tracking-widest text-white">H-VISION</h1>
            <p className="text-cyan-400 text-xs font-mono tracking-[0.3em] mt-1">AUTONOMOUS SOC PLATFORM</p>
            <div className="flex items-center justify-center gap-2 mt-3">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-xs text-white/40 font-mono">RED TEAM ARMED</span>
              <span className="text-white/20 mx-1">|</span>
              <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
              <span className="text-xs text-white/40 font-mono">BLUE TEAM ACTIVE</span>
            </div>
          </div>

          {/* Login Card */}
          <div className="bg-[#0d1526]/90 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">
            <h2 className="text-white font-bold text-xl mb-1">Secure Access</h2>
            <p className="text-white/40 text-sm mb-6">Enter credentials to access Mission Control</p>

            {loginError && (
              <div className="mb-4 p-3 bg-red-950/50 border border-red-700/50 rounded-lg text-red-300 text-sm flex items-center gap-2">
                <AlertCircle size={14} /> {loginError}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="text-xs font-medium text-white/50 uppercase tracking-wider mb-1.5 block">Username</label>
                <div className="relative">
                  <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                  <input
                    type="text"
                    value={loginUser}
                    onChange={e => setLoginUser(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleLogin()}
                    placeholder="admin / analyst / viewer"
                    className="w-full pl-9 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 text-sm transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-white/50 uppercase tracking-wider mb-1.5 block">Password</label>
                <div className="relative">
                  <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                  <input
                    type="password"
                    value={loginPass}
                    onChange={e => setLoginPass(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleLogin()}
                    placeholder="Any password (demo)"
                    className="w-full pl-9 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 text-sm transition-all"
                  />
                </div>
              </div>
              <button
                onClick={handleLogin}
                disabled={loginLoading}
                className="w-full py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-sm uppercase tracking-wider rounded-xl transition-all shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {loginLoading ? <><RefreshCw size={15} className="animate-spin" /> Authenticating...</> : <><LogIn size={15} /> Launch Mission Control</>}
              </button>
            </div>

            <div className="mt-6 p-3 bg-cyan-950/30 border border-cyan-900/50 rounded-lg">
              <p className="text-cyan-400/70 text-xs text-center font-mono">
                DEMO: Use any username + password &nbsp;|&nbsp; "admin" for admin role
              </p>
            </div>
          </div>

          <p className="text-center text-white/20 text-xs mt-6 font-mono">
            H-VISION OS v2.0 · ENTERPRISE DEFENSIVE OPERATIONS
          </p>
        </div>
      </div>
    )
  }

  // ── Render tab content ──
  const renderTab = () => {
    switch (activeTab) {

      // ════════════════════════════════════════
      // DASHBOARD
      // ════════════════════════════════════════
      case 'dashboard': return (
        <div className="space-y-6">
          {/* Welcome banner */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-900/40 via-blue-900/40 to-indigo-900/40 border border-cyan-500/20 p-6">
            <div className="absolute right-0 top-0 w-80 h-full opacity-20 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse at right, #06b6d4 0%, transparent 70%)' }} />
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center">
                <ShieldCheck size={28} className="text-cyan-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Welcome to H-VISION</h2>
                <p className="text-white/50 text-sm">Continuous Monitoring · Proactive Defense · Self-Healing WAF</p>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-400 text-sm font-semibold">System Online</span>
              </div>
            </div>
          </div>

          {/* KPI Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard icon={Flame}        label="Security Incidents"  value={liveStats.incidents}    change="+20%" color="red" />
            <StatCard icon={Bug}          label="Vulnerabilities"     value={liveStats.vulnerabilities} change="+12%" color="orange" />
            <StatCard icon={ShieldCheck}  label="Protection Rate"     value={`${liveStats.protectionRate}%`} change="+0.5%" color="green" />
            <StatCard icon={Package}      label="Pending Patches"     value={liveStats.pendingPatches} change="+1.6%" color="purple" />
          </div>

          {/* Charts + Topology */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 bg-[#0d1526] border border-white/10 rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-semibold">Security Analytics</h3>
                <span className="text-xs text-white/40 bg-white/5 px-3 py-1 rounded-full">Last 24 Hours</span>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={chartData}>
                  <XAxis dataKey="time" tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: '#0d1526', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#fff' }} />
                  <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
                  <Line type="monotone" dataKey="incidents" stroke="#ef4444" strokeWidth={2} dot={false} name="Incidents" />
                  <Line type="monotone" dataKey="findings"  stroke="#06b6d4" strokeWidth={2} dot={false} name="Findings" />
                  <Line type="monotone" dataKey="blocked"   stroke="#10b981" strokeWidth={2} dot={false} name="Blocked Attacks" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Attack Topology */}
            <div className="bg-[#0d1526] border border-white/10 rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-semibold">Attack Topology</h3>
                <span className="text-xs text-green-400 bg-green-950/40 border border-green-900/50 px-2 py-0.5 rounded-full">● Protected</span>
              </div>
              <div className="flex flex-col items-center gap-3 mt-6">
                {[
                  { label: 'Attacker', icon: Skull, color: 'text-red-400 bg-red-950/40 border-red-900/50' },
                  { label: 'Internet', icon: Globe, color: 'text-blue-400 bg-blue-950/40 border-blue-900/50' },
                  { label: 'WAF', icon: Shield, color: 'text-cyan-400 bg-cyan-950/40 border-cyan-900/50' },
                  { label: 'Target', icon: Server, color: 'text-purple-400 bg-purple-950/40 border-purple-900/50' },
                ].map((n, i, arr) => (
                  <div key={n.label} className="flex flex-col items-center">
                    <div className={`w-14 h-14 rounded-xl border ${n.color} flex flex-col items-center justify-center gap-1`}>
                      <n.icon size={18} className={n.color.split(' ')[0]} />
                      <span className="text-[9px] font-mono text-white/50">{n.label}</span>
                    </div>
                    {i < arr.length - 1 && (
                      <div className="flex flex-col items-center my-1 opacity-40">
                        <div className="w-px h-3 bg-white/30" />
                        <ChevronDown size={10} className="text-white/30" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Incidents + Agents + Quick Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Recent Incidents */}
            <div className="bg-[#0d1526] border border-white/10 rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-semibold flex items-center gap-2"><AlertTriangle size={15} className="text-red-400" /> Recent Incidents</h3>
                <button onClick={() => setActiveTab('incidents')} className="text-xs text-cyan-400 hover:underline flex items-center gap-1">View All <ArrowRight size={11} /></button>
              </div>
              <div className="space-y-2">
                {recentIncidents.map((inc, i) => (
                  <div key={i} className="flex items-center gap-3 p-2.5 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                    <span className="text-white/40 text-xs font-mono w-10 shrink-0">{inc.time}</span>
                    <span className="text-white text-xs flex-1 truncate">{inc.type}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                      inc.severity === 'Critical' ? 'bg-red-700/50 text-red-300' :
                      inc.severity === 'High' ? 'bg-orange-700/50 text-orange-300' :
                      'bg-yellow-700/50 text-yellow-300'
                    }`}>{inc.severity}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full shrink-0 ${
                      inc.status === 'Resolved' ? 'bg-green-900/50 text-green-300' :
                      inc.status === 'Investigating' ? 'bg-blue-900/50 text-blue-300' :
                      'bg-red-900/50 text-red-300'
                    }`}>{inc.status}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Agents Status */}
            <div className="bg-[#0d1526] border border-white/10 rounded-2xl p-5">
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2"><Bot size={15} className="text-cyan-400" /> AI Agents Status</h3>
              <div className="space-y-3">
                {agentStatus.map(ag => (
                  <div key={ag.name} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                      ag.color === 'red' ? 'bg-red-950/50' : ag.color === 'blue' ? 'bg-cyan-950/50' :
                      ag.color === 'green' ? 'bg-green-950/50' : 'bg-purple-950/50'
                    }`}>
                      <Bot size={15} className={`${ag.color === 'red' ? 'text-red-400' : ag.color === 'blue' ? 'text-cyan-400' : ag.color === 'green' ? 'text-green-400' : 'text-purple-400'}`} />
                    </div>
                    <span className="text-white text-sm flex-1">{ag.name}</span>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                      <span className="text-green-400 text-xs font-semibold">Active</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-[#0d1526] border border-white/10 rounded-2xl p-5">
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2"><Zap size={15} className="text-yellow-400" /> Quick Actions</h3>
              <div className="space-y-3">
                {[
                  { label: 'Run Security Simulation', icon: Play,     color: 'from-red-600 to-red-800',    tab: 'redteam' },
                  { label: 'View Reports',             icon: FileText, color: 'from-blue-600 to-blue-800',  tab: 'reports' },
                  { label: 'Deploy WAF Rules',         icon: Shield,   color: 'from-cyan-600 to-cyan-800',  tab: 'waf' },
                  { label: 'Apply Patch',              icon: Package,  color: 'from-purple-600 to-purple-800', tab: 'patches' },
                ].map(a => (
                  <button
                    key={a.label}
                    onClick={() => setActiveTab(a.tab)}
                    className={`w-full flex items-center gap-3 px-4 py-3 bg-gradient-to-r ${a.color} hover:brightness-110 rounded-xl text-white text-sm font-medium transition-all hover:scale-[1.02]`}
                  >
                    <a.icon size={16} />
                    {a.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )

      // ════════════════════════════════════════
      // INCIDENTS
      // ════════════════════════════════════════
      case 'incidents': return (
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white flex items-center gap-2"><AlertTriangle size={20} className="text-red-400" /> Security Incidents</h2>
            <button onClick={() => setActiveTab('dashboard')} className="text-xs text-white/50 hover:text-white flex items-center gap-1 px-3 py-1.5 bg-white/5 rounded-lg">← Back to Dashboard</button>
          </div>
          <div className="space-y-3">
            {recentIncidents.map((inc, i) => (
              <div key={i} className={`bg-[#0d1526] border rounded-xl p-4 flex items-center gap-4 ${
                inc.severity === 'Critical' ? 'border-red-900/50' : inc.severity === 'High' ? 'border-orange-900/50' : 'border-yellow-900/50'
              }`}>
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  inc.severity === 'Critical' ? 'bg-red-950/50' : inc.severity === 'High' ? 'bg-orange-950/50' : 'bg-yellow-950/50'
                }`}>
                  <AlertTriangle size={18} className={inc.severity === 'Critical' ? 'text-red-400' : inc.severity === 'High' ? 'text-orange-400' : 'text-yellow-400'} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-white font-semibold">{inc.type}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      inc.severity === 'Critical' ? 'bg-red-700/50 text-red-300' :
                      inc.severity === 'High' ? 'bg-orange-700/50 text-orange-300' : 'bg-yellow-700/50 text-yellow-300'
                    }`}>{inc.severity}</span>
                  </div>
                  <p className="text-white/40 text-xs mt-0.5">Detected at {inc.time} today</p>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                  inc.status === 'Resolved' ? 'bg-green-900/50 text-green-300 border border-green-900/50' :
                  inc.status === 'Investigating' ? 'bg-blue-900/50 text-blue-300 border border-blue-900/50' :
                  'bg-red-900/50 text-red-300 border border-red-900/50'
                }`}>{inc.status}</span>
              </div>
            ))}
          </div>
        </div>
      )

      // ════════════════════════════════════════
      // FINDINGS
      // ════════════════════════════════════════
      case 'findings': return (
        <div className="space-y-5">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <h2 className="text-xl font-bold text-white flex items-center gap-2"><Bug size={20} className="text-orange-400" /> Vulnerability Findings</h2>
            <div className="flex gap-2">
              {['All','Critical','High','Medium','Low'].map(s => (
                <button key={s} onClick={() => setFilterSev(s)}
                  className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all ${filterSev === s ? 'bg-cyan-500 text-black' : 'bg-white/5 text-white/50 hover:bg-white/10'}`}>{s}</button>
              ))}
            </div>
          </div>
          {findings.length === 0 ? (
            <div className="text-center py-16 text-white/30">
              <Bug size={40} className="mx-auto mb-3 opacity-30" />
              <p className="font-semibold">No findings yet</p>
              <p className="text-xs mt-1">Run a Red Team scan to generate vulnerability findings</p>
              <button onClick={() => setActiveTab('redteam')} className="mt-4 px-4 py-2 bg-cyan-600 text-white text-xs rounded-lg hover:bg-cyan-500 transition-colors">Go to Red Team</button>
            </div>
          ) : (
            <div className="space-y-3">
              {findings.filter(f => filterSev === 'All' || f.severity === filterSev).map((f, i) => (
                <FindingCard key={i} f={f} />
              ))}
            </div>
          )}
        </div>
      )

      // ════════════════════════════════════════
      // RED TEAM
      // ════════════════════════════════════════
      case 'redteam': return (
        <div className="space-y-5">
          <h2 className="text-xl font-bold text-white flex items-center gap-2"><Swords size={20} className="text-red-400" /> Red Team — Attack Simulation</h2>
          <div className="bg-red-950/20 border border-red-900/40 rounded-xl p-4 text-sm text-red-300 flex items-start gap-3">
            <AlertTriangle size={16} className="shrink-0 mt-0.5" />
            <span>Red Team attacks are <strong>only permitted against lab targets</strong> on the allowlist. All actions are audit-logged.</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Launch Control */}
            <div className="bg-[#0d1526] border border-white/10 rounded-2xl p-5 space-y-4">
              <h3 className="text-white font-semibold flex items-center gap-2"><Target size={16} className="text-red-400" /> Launch Control</h3>
              <div>
                <label className="text-xs text-white/50 uppercase tracking-wider mb-1.5 block">Target URL (allowlisted only)</label>
                <input value={targetUrl} onChange={e => setTargetUrl(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white text-sm font-mono focus:outline-none focus:border-cyan-500 transition-all" />
              </div>
              <div className="flex gap-3">
                <button onClick={launchAttack} disabled={launching}
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-red-700 hover:bg-red-600 disabled:opacity-60 text-white font-bold text-sm rounded-xl transition-all hover:scale-[1.02]">
                  {launching ? <><RefreshCw size={15} className="animate-spin" /> Scanning...</> : <><Play size={15} /> Launch Scan</>}
                </button>
                <button onClick={() => setSocLogs([])} className="px-4 py-3 bg-white/5 hover:bg-white/10 text-white/50 rounded-xl transition-all">
                  <Trash2 size={15} />
                </button>
              </div>

              {/* Status */}
              {rtStatus && (
                <div className="p-3 bg-white/5 rounded-lg space-y-1 text-xs">
                  <div className="flex justify-between"><span className="text-white/50">Status</span><span className={`font-bold ${rtStatus.status === 'running' ? 'text-green-400' : 'text-white/70'}`}>{rtStatus.status?.toUpperCase()}</span></div>
                  {rtStatus.target_url && <div className="flex justify-between"><span className="text-white/50">Target</span><span className="text-white font-mono">{rtStatus.target_url}</span></div>}
                  {rtStatus.findings_count != null && <div className="flex justify-between"><span className="text-white/50">Findings</span><span className="text-red-400 font-bold">{rtStatus.findings_count}</span></div>}
                </div>
              )}
            </div>

            {/* Terminal */}
            <div>
              <LiveTerminal logs={socLogs} title="red-team@hvision:~$" />
            </div>
          </div>

          {/* History */}
          {history.length > 0 && (
            <div className="bg-[#0d1526] border border-white/10 rounded-2xl p-5">
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2"><Clock size={15} className="text-white/40" /> Scan History</h3>
              <div className="space-y-2">
                {history.slice(0, 5).map((r: any, i: number) => (
                  <div key={i} className="flex items-center gap-4 p-3 bg-white/5 rounded-lg text-xs">
                    <span className="text-white/40 font-mono w-16 shrink-0">{r.started_at?.slice(11,16)}</span>
                    <span className="text-white flex-1">{r.target_url || 'Lab Target'}</span>
                    <span className="text-red-400 font-bold">{r.new_findings ?? 0} findings</span>
                    <span className={`px-2 py-0.5 rounded-full font-medium ${r.status === 'completed' ? 'bg-green-900/50 text-green-300' : 'bg-yellow-900/50 text-yellow-300'}`}>{r.status}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )

      // ════════════════════════════════════════
      // BLUE TEAM
      // ════════════════════════════════════════
      case 'blueteam': return (
        <div className="space-y-5">
          <h2 className="text-xl font-bold text-white flex items-center gap-2"><ShieldCheck size={20} className="text-cyan-400" /> Blue Team — Defense Operations</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { label: 'Triage Agent', desc: 'Prioritizes and deduplicates incoming threats', status: 'Active', icon: ClipboardList, color: 'cyan' },
              { label: 'Threat Hunter', desc: 'Proactive hunting for hidden adversary activity', status: 'Active', icon: Crosshair, color: 'purple' },
              { label: 'Responder', desc: 'Generates WAF rules and patch proposals', status: 'Active', icon: Zap, color: 'green' },
            ].map(ag => (
              <div key={ag.label} className="bg-[#0d1526] border border-white/10 rounded-2xl p-5">
                <div className={`w-12 h-12 rounded-xl mb-3 flex items-center justify-center ${
                  ag.color === 'cyan' ? 'bg-cyan-950/50' : ag.color === 'purple' ? 'bg-purple-950/50' : 'bg-green-950/50'
                }`}>
                  <ag.icon size={22} className={ag.color === 'cyan' ? 'text-cyan-400' : ag.color === 'purple' ? 'text-purple-400' : 'text-green-400'} />
                </div>
                <h3 className="text-white font-bold mb-1">{ag.label}</h3>
                <p className="text-white/40 text-xs mb-3">{ag.desc}</p>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-green-400 text-xs font-semibold">{ag.status}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-[#0d1526] border border-white/10 rounded-2xl p-5">
            <h3 className="text-white font-semibold mb-4">Defense Activity Log</h3>
            <LiveTerminal logs={[
              '[SOC][Triage] New finding: SQL Injection HIGH at /api/users',
              '[SOC][Triage] Deduplication: 3 similar payloads merged → 1 incident',
              '[SOC][ThreatHunter] Scanning for lateral movement indicators...',
              '[SOC][Responder] Generating WAF rule for SQL Injection pattern',
              '[SOC][Responder] ✅ WAF rule created: block_sqli_v1',
            ]} title="blue-team@hvision:~$" />
          </div>
        </div>
      )

      // ════════════════════════════════════════
      // WAF
      // ════════════════════════════════════════
      case 'waf': return (
        <div className="space-y-5">
          <h2 className="text-xl font-bold text-white flex items-center gap-2"><Shield size={20} className="text-cyan-400" /> WAF — Web Application Firewall</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { label: 'Active Rules', value: wafRules.length || 42, icon: Shield, color: 'cyan' },
              { label: 'Blocked Today', value: '1,247', icon: AlertOctagon, color: 'red' },
              { label: 'False Positives', value: '0.3%', icon: CheckCircle, color: 'green' },
            ].map(s => (
              <div key={s.label} className={`bg-[#0d1526] border border-white/10 rounded-xl p-5 flex items-center gap-4`}>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${s.color === 'cyan' ? 'bg-cyan-950/50' : s.color === 'red' ? 'bg-red-950/50' : 'bg-green-950/50'}`}>
                  <s.icon size={22} className={s.color === 'cyan' ? 'text-cyan-400' : s.color === 'red' ? 'text-red-400' : 'text-green-400'} />
                </div>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-wider">{s.label}</p>
                  <p className="text-white text-2xl font-bold">{s.value}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-[#0d1526] border border-white/10 rounded-2xl p-5">
            <h3 className="text-white font-semibold mb-4">Active WAF Rules</h3>
            {[
              { name: 'block_sqli_v3', pattern: "(?i)'\\s*or\\s*1\\s*=\\s*1|union.*select", status: 'Active', hits: 342 },
              { name: 'block_xss_v2',  pattern: '<script[^>]*>.*</script>|javascript:', status: 'Active', hits: 215 },
              { name: 'block_lfi_v1',  pattern: '\\.\\./|%2e%2e%2f|etc/passwd',           status: 'Active', hits: 89 },
              { name: 'block_cmd_v1',  pattern: ';\\s*(ls|cat|id|whoami|exec)',            status: 'Active', hits: 54 },
            ].map(rule => (
              <div key={rule.name} className="flex items-center gap-4 p-3 border-b border-white/5 last:border-0">
                <div className="w-2 h-2 rounded-full bg-green-400" />
                <span className="text-white font-mono text-sm font-semibold w-36 shrink-0">{rule.name}</span>
                <code className="text-cyan-300 text-xs font-mono flex-1 truncate">{rule.pattern}</code>
                <span className="text-orange-400 text-xs font-bold w-16 text-right">{rule.hits} hits</span>
                <span className="text-green-400 text-xs font-semibold">{rule.status}</span>
              </div>
            ))}
          </div>
        </div>
      )

      // ════════════════════════════════════════
      // AI HARDENING
      // ════════════════════════════════════════
      case 'hardening': return <HardeningArena />

      // ════════════════════════════════════════
      // PATCHES
      // ════════════════════════════════════════
      case 'patches': return (
        <div className="space-y-5">
          <h2 className="text-xl font-bold text-white flex items-center gap-2"><Package size={20} className="text-purple-400" /> Patch Management</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {patches.length === 0 ? [
              { title: 'SQL Injection — Parameterized Queries', severity: 'High', component: 'User Auth API', status: 'Pending Review' },
              { title: 'XSS — Output Encoding for Comments', severity: 'Medium', component: 'Blog Module', status: 'Applied' },
              { title: 'Path Traversal — Input Sanitization', severity: 'High', component: 'File Upload', status: 'Pending Review' },
            ] : patches).map((p: any, i: number) => (
              <div key={i} className="bg-[#0d1526] border border-white/10 rounded-xl p-5">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="text-white font-semibold text-sm">{p.title}</h4>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ml-2 ${
                    p.severity === 'High' || p.severity === 'Critical' ? 'bg-red-700/50 text-red-300' : 'bg-yellow-700/50 text-yellow-300'
                  }`}>{p.severity}</span>
                </div>
                <p className="text-white/40 text-xs mb-3">Component: {p.component}</p>
                <div className="flex items-center justify-between">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${p.status === 'Applied' ? 'bg-green-900/50 text-green-300' : 'bg-blue-900/50 text-blue-300'}`}>{p.status}</span>
                  {p.status !== 'Applied' && (
                    <button className="text-xs px-3 py-1.5 bg-purple-700 hover:bg-purple-600 text-white rounded-lg transition-colors">Apply Patch</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )

      // ════════════════════════════════════════
      // REPORTS
      // ════════════════════════════════════════
      case 'reports': return (
        <div className="space-y-5">
          <h2 className="text-xl font-bold text-white flex items-center gap-2"><FileText size={20} className="text-blue-400" /> Security Reports</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: 'Executive Summary', date: 'Nov 30, 2026', type: 'PDF', size: '2.4 MB', icon: FileText },
              { title: 'Penetration Test Report', date: 'Nov 29, 2026', type: 'PDF', size: '5.1 MB', icon: FileText },
              { title: 'WAF Hardening Results', date: 'Nov 28, 2026', type: 'PDF', size: '1.8 MB', icon: FileText },
            ].map((r, i) => (
              <div key={i} className="bg-[#0d1526] border border-white/10 rounded-xl p-5 hover:border-blue-500/30 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-blue-950/50 flex items-center justify-center mb-4">
                  <r.icon size={22} className="text-blue-400" />
                </div>
                <h4 className="text-white font-semibold mb-1">{r.title}</h4>
                <p className="text-white/40 text-xs mb-4">{r.date} · {r.type} · {r.size}</p>
                <button className="w-full flex items-center justify-center gap-2 py-2 bg-blue-800/50 hover:bg-blue-700/50 text-blue-300 text-xs font-medium rounded-lg transition-colors">
                  <Download size={13} /> Download
                </button>
              </div>
            ))}
          </div>
        </div>
      )

      // ════════════════════════════════════════
      // AI CHAT
      // ════════════════════════════════════════
      case 'ai_chat': return (
        <div className="flex flex-col h-[calc(100vh-10rem)] space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2 shrink-0"><Bot size={20} className="text-purple-400" /> AI Security Assistant</h2>
          <div className="flex-1 overflow-y-auto space-y-3 pr-1">
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${m.role === 'assistant' ? 'bg-purple-900/60 text-purple-400' : 'bg-cyan-900/60 text-cyan-400'}`}>
                  {m.role === 'assistant' ? <Bot size={14} /> : <User size={14} />}
                </div>
                <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  m.role === 'assistant' ? 'bg-[#0d1526] border border-white/10 text-white/85' : 'bg-cyan-700/30 border border-cyan-700/40 text-white'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {chatLoading && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-purple-900/60 flex items-center justify-center"><Bot size={14} className="text-purple-400" /></div>
                <div className="bg-[#0d1526] border border-white/10 rounded-2xl px-4 py-3 flex gap-1">
                  {[0,1,2].map(i => <div key={i} className="w-2 h-2 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: `${i*0.15}s` }} />)}
                </div>
              </div>
            )}
          </div>
          <div className="shrink-0 flex gap-3">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMsg()}
              placeholder="Ask about threats, WAF rules, CVEs, MITRE ATT&CK..."
              className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-purple-500 text-sm transition-all"
            />
            <button onClick={sendMsg} disabled={chatLoading}
              className="px-5 py-3 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white rounded-xl transition-all hover:scale-105">
              <Send size={16} />
            </button>
          </div>
        </div>
      )

      // ════════════════════════════════════════
      // ANALYTICS
      // ════════════════════════════════════════
      case 'analytics': return (
        <div className="space-y-5">
          <h2 className="text-xl font-bold text-white flex items-center gap-2"><BarChart2 size={20} className="text-blue-400" /> Security Analytics</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="bg-[#0d1526] border border-white/10 rounded-2xl p-5">
              <h3 className="text-white font-semibold mb-4">Attack Types Distribution</h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={[
                  { type: 'SQLi', count: 42 }, { type: 'XSS', count: 28 }, { type: 'LFI', count: 18 },
                  { type: 'SSRF', count: 12 }, { type: 'RCE', count: 8 }, { type: 'IDOR', count: 15 },
                ]}>
                  <XAxis dataKey="type" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: '#0d1526', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#fff' }} />
                  <Bar dataKey="count" fill="#06b6d4" radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-[#0d1526] border border-white/10 rounded-2xl p-5">
              <h3 className="text-white font-semibold mb-4">Hardening Convergence</h3>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={[
                  { round: 'R0', bypass: 100, fp: 0 }, { round: 'R1', bypass: 73, fp: 2 },
                  { round: 'R2', bypass: 42, fp: 1 }, { round: 'R3', bypass: 20, fp: 0.5 },
                  { round: 'R4', bypass: 10, fp: 0 }, { round: 'R5', bypass: 3.3, fp: 0 },
                ]}>
                  <XAxis dataKey="round" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: '#0d1526', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#fff' }} />
                  <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
                  <Line type="monotone" dataKey="bypass" stroke="#ef4444" strokeWidth={2} dot={false} name="Bypass Rate %" />
                  <Line type="monotone" dataKey="fp"     stroke="#06b6d4" strokeWidth={2} dot={false} name="FP Rate %" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )

      // ════════════════════════════════════════
      // SETTINGS
      // ════════════════════════════════════════
      case 'settings': return (
        <div className="space-y-5">
          <h2 className="text-xl font-bold text-white flex items-center gap-2"><Settings size={20} className="text-white/60" /> Settings</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-[#0d1526] border border-white/10 rounded-2xl p-5 space-y-4">
              <h3 className="text-white font-semibold">Platform Configuration</h3>
              {[
                { label: 'API Endpoint', value: BASE_URL || 'https://h-vision.onrender.com' },
                { label: 'AI Model', value: 'Llama 3.3-70b (Groq)' },
                { label: 'Max Hardening Rounds', value: '5' },
                { label: 'Bypass Threshold', value: '5%' },
              ].map(s => (
                <div key={s.label}>
                  <label className="text-xs text-white/40 uppercase tracking-wider mb-1 block">{s.label}</label>
                  <div className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white/80 text-sm font-mono">{s.value}</div>
                </div>
              ))}
            </div>
            <div className="bg-[#0d1526] border border-white/10 rounded-2xl p-5 space-y-4">
              <h3 className="text-white font-semibold">Session Info</h3>
              <div className="p-4 bg-white/5 rounded-xl space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-white/40">Username</span>
                  <span className="text-white font-semibold">{currentUser}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/40">Role</span>
                  <span className="text-cyan-400 font-semibold capitalize">{currentRole}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/40">Backend</span>
                  <span className={apiUp ? 'text-green-400' : 'text-red-400'}>{apiUp ? '✅ Online' : '❌ Offline'}</span>
                </div>
              </div>
              <button onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 py-3 bg-red-800/40 hover:bg-red-700/50 border border-red-900/50 text-red-300 font-medium text-sm rounded-xl transition-all">
                <LogOut size={15} /> Sign Out
              </button>
            </div>
          </div>
        </div>
      )

      default: return (
        <div className="text-center py-20 text-white/30">
          <Cpu size={40} className="mx-auto mb-3 opacity-30" />
          <p>Select a tab from the sidebar</p>
        </div>
      )
    }
  }

  // ── Shell ──
  return (
    <div className="min-h-screen bg-[#070b18] flex font-sans">
      {/* ── Sidebar ── */}
      <aside className="w-64 shrink-0 bg-[#0a0f1f] border-r border-white/8 flex flex-col">
        {/* Logo */}
        <div className="p-5 border-b border-white/8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-700 flex items-center justify-center shadow-[0_0_20px_rgba(0,240,255,0.3)]">
              <Eye size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-white font-black tracking-widest text-base leading-none">H-VISION</h1>
              <p className="text-cyan-400/70 text-[9px] font-mono tracking-wider leading-tight">AUTONOMOUS SOC</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 px-3 overflow-y-auto space-y-1">
          {NAV.map(item => {
            const active = activeTab === item.id
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                  active
                    ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/25'
                    : 'text-white/50 hover:text-white hover:bg-white/5'
                }`}
              >
                <item.icon size={16} className={active ? 'text-cyan-400' : 'text-white/40'} />
                {item.label}
                {item.id === 'findings' && findings.length > 0 && (
                  <span className="ml-auto text-[10px] font-bold bg-orange-700/60 text-orange-300 px-1.5 py-0.5 rounded-full">
                    {findings.length}
                  </span>
                )}
              </button>
            )
          })}
        </nav>

        {/* System Status */}
        <div className="p-4 border-t border-white/8">
          <div className="bg-white/5 rounded-xl p-3 space-y-2">
            <p className="text-white/40 text-[10px] font-semibold uppercase tracking-wider">System Status</p>
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${apiUp ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`} />
              <span className={`text-xs font-semibold ${apiUp ? 'text-green-400' : 'text-red-400'}`}>{apiUp ? 'Healthy' : 'Offline'}</span>
            </div>
            <p className="text-white/25 text-[10px] font-mono">{new Date().toLocaleDateString()} · {new Date().toLocaleTimeString()}</p>
          </div>
        </div>
      </aside>

      {/* ── Main Content ── */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="h-16 border-b border-white/8 bg-[#0a0f1f]/50 backdrop-blur-sm flex items-center px-6 gap-4 shrink-0">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
            <input
              type="text"
              placeholder="Search incidents, vulnerabilities..."
              className="w-full pl-9 pr-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white/80 placeholder-white/30 focus:outline-none focus:border-cyan-500 text-sm transition-all"
            />
          </div>

          <div className="ml-auto flex items-center gap-3">
            {/* API Status */}
            <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-lg">
              <div className={`w-2 h-2 rounded-full ${apiUp ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`} />
              <span className={`text-xs font-medium ${apiUp ? 'text-green-400' : 'text-red-400'}`}>{apiUp ? 'Online' : 'Offline'}</span>
            </div>

            {/* Notifications */}
            <button onClick={() => setNotifOpen(n => !n)} className="relative p-2 hover:bg-white/10 rounded-lg transition-colors">
              <Bell size={18} className="text-white/60" />
              {alerts.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 rounded-full text-[9px] font-bold text-white flex items-center justify-center">
                  {Math.min(alerts.length, 9)}
                </span>
              )}
            </button>

            {/* User */}
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-cyan-500 to-blue-700 flex items-center justify-center cursor-pointer" onClick={() => setActiveTab('settings')}>
              <span className="text-white font-bold text-sm">{currentUser.slice(0,2).toUpperCase() || 'HI'}</span>
            </div>
          </div>
        </header>

        {/* Alert Banner */}
        {showAlertBanner && (
          <div className="bg-red-700/30 border-b border-red-700/50 px-6 py-2 flex items-center gap-3 text-sm text-red-200">
            <BellRing size={14} className="text-red-400 animate-bounce" />
            <span>{latestAlert}</span>
            <button onClick={() => setShowAlertBanner(false)} className="ml-auto text-red-400 hover:text-white">✕</button>
          </div>
        )}

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {renderTab()}
        </main>
      </div>
    </div>
  )
}
