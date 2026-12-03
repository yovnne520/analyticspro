import React, { useState } from 'react'
import { Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom'

const DEFAULT_LANG = 'en'

const ICONS = {
  grid: <><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></>,
  chart: <><path d="M3 3v18h18"/><path d="m7 14 4-4 3 3 5-6"/></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/></>,
  shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>,
  settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></>,
  search: <><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></>,
  logout: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></>,
  up: <path d="m18 15-6-6-6 6"/>, down: <path d="m6 9 6 6 6-6"/>, check: <path d="m20 6-11 11-5-5"/>, chevron: <path d="m9 18 6-6-6-6"/>,
  globe: <><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20"/></>,
  zap: <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>,
  eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></>,
  plus: <><path d="M12 5v14M5 12h14"/></>,
  download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></>,
  more: <><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></>,
}
function Icon({ name, size = 18, className = '' }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>{ICONS[name] || ICONS.grid}</svg>
}

const C = {
  en: {
    explore: 'Explore live dashboard', asAdmin: 'Enter as admin', signIn: 'Sign in', signOut: 'Sign out',
    tagline: 'SaaS analytics platform', hero1: 'Every metric.', hero2: 'One clear view.',
    heroDesc: 'Revenue, users, conversion and live activity — one dashboard that actually makes sense. Try it now, no sign-up needed.',
    f1: 'Revenue intelligence', f1d: 'Monthly trends with period-over-period deltas, rendered beautifully.',
    f2: 'Traffic breakdown', f2d: 'See exactly where your users come from, at a glance.',
    f3: 'Role-aware views', f3d: 'Members see their data. Admins see the whole picture.',
    anyPwd: 'Any password works in this demo', oneClick: 'One-click demo', member: 'Member', admin: 'Admin',
    overview: 'Overview', welcomeBack: 'Welcome back', vsLast: 'vs last month',
    totalRevenue: 'Total revenue', activeUsers: 'Active users', conversion: 'Conversion rate', churn: 'Churn rate',
    revenueOverTime: 'Revenue over time', trafficSources: 'Traffic sources', recentActivity: 'Recent activity',
    organic: 'Organic search', direct: 'Direct', social: 'Social', referral: 'Referral',
    adminConsole: 'Admin console', totalUsers: 'Total users', activeReports: 'Active reports', allUsers: 'All users',
    name: 'Name', email: 'Email', plan: 'Plan', role: 'Role', search: 'Search anything…',
    monthly: 'Monthly', yearly: 'Yearly', demo: 'DEMO', live: 'LIVE', thisMonth: 'this month',
    upgraded: 'Upgraded to yearly plan', createdReport: 'Created a new report', invited: 'Invited 3 team members', exported: 'Exported analytics CSV',
    min: 'min ago', hrs: 'hrs ago', hr: 'hr ago', analytics: 'Analytics', usersNav: 'Users', settings: 'Settings',
    password: 'Password', noSignup: 'No sign-up', fullAdmin: 'Full admin panel', roles: 'Role-based access',
    exportReport: 'Export report', addUser: 'Add user', last12: 'Last 12 months · updated today', whereUsers: 'Where users come from',
    totalVisits: 'Total visits', liveActivity: 'Live user activity', systemData: 'System-wide data and user management',
  },
  zh: {
    explore: '体验在线仪表盘', asAdmin: '以管理员身份进入', signIn: '登录', signOut: '退出登录',
    tagline: 'SaaS 数据分析平台', hero1: '所有数据指标，', hero2: '一处清晰呈现。',
    heroDesc: '收入、用户、转化率与实时动态——一个真正好用的仪表盘。无需注册，立即体验。',
    f1: '收入智能分析', f1d: '月度趋势与环比变化，呈现得清清楚楚。',
    f2: '流量来源拆解', f2d: '一眼看清用户究竟从哪里来。',
    f3: '角色权限视图', f3d: '会员看自己的数据，管理员看全局。',
    anyPwd: '演示模式下任意密码均可登录', oneClick: '一键体验', member: '普通会员', admin: '管理员',
    overview: '总览', welcomeBack: '欢迎回来', vsLast: '较上月',
    totalRevenue: '总收入', activeUsers: '活跃用户', conversion: '转化率', churn: '流失率',
    revenueOverTime: '收入趋势', trafficSources: '流量来源', recentActivity: '最近活动',
    organic: '自然搜索', direct: '直接访问', social: '社交媒体', referral: '引荐流量',
    adminConsole: '管理后台', totalUsers: '总用户数', activeReports: '活跃报表', allUsers: '全部用户',
    name: '姓名', email: '邮箱', plan: '套餐', role: '角色', search: '搜索任何内容…',
    monthly: '月付', yearly: '年付', demo: '演示', live: '实时', thisMonth: '本月',
    upgraded: '升级为年付套餐', createdReport: '创建了新报表', invited: '邀请了 3 位团队成员', exported: '导出了数据分析 CSV',
    min: '分钟前', hrs: '小时前', hr: '小时前', analytics: '数据分析', usersNav: '用户管理', settings: '设置',
    password: '密码', noSignup: '无需注册', fullAdmin: '完整后台', roles: '角色权限',
    exportReport: '导出报表', addUser: '添加用户', last12: '过去 12 个月 · 更新至今日', whereUsers: '用户从哪里来',
    totalVisits: '总访问量', liveActivity: '实时更新的用户动态', systemData: '系统级数据与用户管理',
  },
}

const SEED = {
  users: [
    { id: 'u1', name: 'Alex Morgan', email: 'alex@demo.com', role: 'member', plan: 'monthly' },
    { id: 'u2', name: 'Jordan Lee', email: 'jordan@demo.com', role: 'admin', plan: 'yearly' },
  ],
  revenue: [32, 45, 41, 58, 52, 67, 74, 69, 82, 78, 91, 96],
  traffic: [
    { k: 'organic', v: 42, c: '#3B82F6' }, { k: 'direct', v: 28, c: '#22D3EE' },
    { k: 'social', v: 18, c: '#8B5CF6' }, { k: 'referral', v: 12, c: '#F59E0B' },
  ],
  activity: [
    { u: 'Alice Chen', k: 'upgraded', t: '2 min ago' }, { u: 'Bob Lee', k: 'createdReport', t: '18 min ago' },
    { u: 'Carol Wu', k: 'invited', t: '1 hr ago' }, { u: 'David Kim', k: 'exported', t: '3 hrs ago' },
  ],
}
function loadSession() { try { return JSON.parse(localStorage.getItem('an_session') || 'null') } catch { return null } }
function loadLang() { try { return localStorage.getItem('an_lang') || DEFAULT_LANG } catch { return DEFAULT_LANG } }

function AreaChart() {
  const w = 680, h = 210, pad = 12, data = SEED.revenue
  const max = Math.max(...data) * 1.1
  const pts = data.map((v, i) => [(i / (data.length - 1)) * w, h - (v / max) * (h - pad * 2) - pad])
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')
  const area = `${line} L${w},${h} L0,${h} Z`
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-52" preserveAspectRatio="none">
      <defs><linearGradient id="anFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3B82F6" stopOpacity="0.32"/><stop offset="100%" stopColor="#3B82F6" stopOpacity="0.01"/></linearGradient></defs>
      {[0, 1, 2, 3].map(i => <line key={i} x1="0" x2={w} y1={h / 4 * i} y2={h / 4 * i} stroke="#E8EDF4" strokeWidth="1" strokeDasharray="4 5"/>)}
      <path d={area} fill="url(#anFill)"/><path d={line} fill="none" stroke="#3B82F6" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"/>
      {pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="3" fill="#fff" stroke="#3B82F6" strokeWidth="2"/>)}
    </svg>
  )
}
function Sparkline({ up }) {
  const d = up ? 'M2 18 L10 14 L18 16 L26 8 L34 10 L42 3' : 'M2 4 L10 8 L18 6 L26 14 L34 11 L42 18'
  return <svg width="44" height="22" viewBox="0 0 44 22"><path d={d} fill="none" stroke={up ? '#10B981' : '#EF4444'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
}
function Avatar({ name, color = '#3B82F6' }) {
  const initials = name.split(' ').map(x => x[0]).slice(0, 2).join('')
  return <span className="inline-flex items-center justify-center rounded-full text-white font-semibold flex-none" style={{ background: color, width: 34, height: 34, fontSize: 12 }}>{initials}</span>
}
function Tag({ children, color = 'blue' }) {
  const map = { blue: 'bg-blue-50 text-blue-700', gray: 'bg-slate-100 text-slate-600', green: 'bg-emerald-50 text-emerald-700', amber: 'bg-amber-50 text-amber-700' }
  return <span className={`px-2.5 py-1 rounded-md text-[11px] font-medium ${map[color] || map.gray}`}>{children}</span>
}
function LangToggle({ lang, setLang }) {
  return <button onClick={() => setLang(lang === 'en' ? 'zh' : 'en')} className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition" title="Switch language"><Icon name="globe" size={15}/>{lang === 'en' ? '中文' : 'EN'}</button>
}
function Sidebar({ session, t, lang, setLang, onLogout, view, onSelect }) {
  const items = [
    { k: 'grid', label: t.overview, view: 'analytics' }, { k: 'chart', label: t.analytics, view: 'analytics' },
    { k: 'users', label: t.usersNav, view: 'users' },
    ...(session.role === 'admin' ? [{ k: 'shield', label: t.adminConsole, to: '/admin' }] : []),
    { k: 'settings', label: t.settings, view: 'analytics' },
  ]
  return (
    <aside className="w-60 flex-none min-h-screen flex flex-col" style={{ background: '#0B1220' }}>
      <Link to="/" className="flex items-center gap-3 px-6 py-6 border-b border-white/5">
        <span className="an-logo-mark w-9 h-9 rounded-lg flex items-center justify-center text-white"><Icon name="chart" size={19}/></span>
        <span className="font-display text-white text-[17px] font-semibold tracking-tight">Analytic<span className="text-blue-400">Pro</span></span>
      </Link>
      <nav className="flex-1 px-3 py-6 space-y-1">
        <div className="px-3 mb-3 text-[10px] font-semibold tracking-[0.16em] text-slate-500 uppercase">Workspace</div>
        {items.map((it, i) => {
          const active = it.to ? false : view === it.view
          const cls = `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition ${active ? 'an-nav-active text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'}`
          return it.to
            ? <Link key={i} to={it.to} className={cls}><Icon name={it.k} size={17}/>{it.label}</Link>
            : <button key={i} onClick={() => onSelect(it.view)} className={cls}><Icon name={it.k} size={17}/>{it.label}</button>
        })}
      </nav>
      <div className="px-3 pb-3"><div className="rounded-xl border border-white/10 p-3.5 mb-3" style={{ background: 'linear-gradient(135deg,rgba(59,130,246,.16),rgba(34,211,238,.05))' }}>
        <div className="flex items-center gap-2 text-blue-300 text-xs font-semibold mb-1"><Icon name="zap" size={14}/>{t.live} {t.demo}</div>
        <p className="text-slate-400 text-[11px] leading-relaxed">{lang === 'zh' ? '这是可交互的演示系统，所有数据均可查看。' : 'Interactive demo — all data is viewable.'}</p>
      </div></div>
      <div className="px-4 py-4 border-t border-white/5 flex items-center gap-3">
        <Avatar name={session.name} color="#3B82F6"/>
        <div className="flex-1 min-w-0"><div className="text-white text-xs font-medium truncate">{session.name}</div><div className="text-slate-500 text-[10px] truncate">{session.email}</div></div>
        <button onClick={onLogout} className="text-slate-500 hover:text-white transition" title={t.signOut}><Icon name="logout" size={17}/></button>
      </div>
    </aside>
  )
}
function Topbar({ t, lang, setLang }) {
  return (
    <header className="h-16 bg-white/90 backdrop-blur border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="relative w-72"><Icon name="search" size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
        <input placeholder={t.search} className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-sm outline-none focus:border-blue-400 focus:bg-white transition"/></div>
      <div className="flex items-center gap-2"><LangToggle lang={lang} setLang={setLang}/>
        <button className="relative p-2 rounded-lg text-slate-500 hover:bg-slate-100"><Icon name="bell" size={18}/><span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-rose-500 rounded-full"/></button>
        <span className="mx-1 w-px h-6 bg-slate-200"/><Avatar name="Alex Morgan" color="#0B1220"/></div>
    </header>
  )
}
function StatCard({ label, value, change, up, spark }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200/80 p-5 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-500/5 transition group">
      <div className="flex items-start justify-between"><div className="text-[13px] font-medium text-slate-500">{label}</div><Icon name="more" size={16} className="text-slate-300 group-hover:text-slate-500"/></div>
      <div className="mt-3 font-display text-[28px] font-semibold tracking-tight text-slate-900 tabular-nums">{value}</div>
      <div className="mt-2 flex items-center justify-between"><div className="flex items-center gap-1.5"><span className={`inline-flex items-center gap-0.5 text-[11px] font-semibold ${up ? 'text-emerald-600' : 'text-rose-500'}`}><Icon name={up ? 'up' : 'down'} size={12}/>{change}</span><span className="text-[11px] text-slate-400">{spark}</span></div><Sparkline up={up}/></div>
    </div>
  )
}
function Landing({ onDemo, t, lang, setLang }) {
  return (
    <div className="an-landing min-h-screen">
      <header className="max-w-6xl mx-auto px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3"><span className="an-logo-mark w-9 h-9 rounded-lg flex items-center justify-center text-white"><Icon name="chart" size={19}/></span><span className="font-display text-lg font-semibold text-slate-900">Analytic<span className="text-blue-600">Pro</span></span></div>
        <div className="flex items-center gap-3"><LangToggle lang={lang} setLang={setLang}/><Link to="/login" className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-blue-600">{t.signIn}</Link>
          <button onClick={() => onDemo('member')} className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition shadow-lg shadow-blue-600/20">{t.explore}</button></div>
      </header>
      <main className="max-w-6xl mx-auto px-8 pt-16 pb-24">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <Tag color="blue">{t.tagline}</Tag>
            <h1 className="mt-6 font-display text-[56px] leading-[1.08] font-semibold tracking-tight text-slate-900">{t.hero1}<br/><span className="an-gradient-text">{t.hero2}</span></h1>
            <p className="mt-6 text-lg text-slate-500 leading-relaxed max-w-lg">{t.heroDesc}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <button onClick={() => onDemo('member')} className="px-7 py-3.5 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition shadow-xl shadow-blue-600/25 flex items-center gap-2">{t.explore}<Icon name="chevron" size={16}/></button>
              <button onClick={() => onDemo('admin')} className="px-7 py-3.5 rounded-xl border border-slate-300 text-slate-700 font-medium hover:border-blue-400 hover:text-blue-600 transition">{t.asAdmin}</button>
            </div>
            <div className="mt-10 flex items-center gap-6 text-xs text-slate-400"><span className="flex items-center gap-2"><Icon name="check" size={14} className="text-emerald-500"/>{t.noSignup}</span><span className="flex items-center gap-2"><Icon name="check" size={14} className="text-emerald-500"/>{t.fullAdmin}</span><span className="flex items-center gap-2"><Icon name="check" size={14} className="text-emerald-500"/>{t.roles}</span></div>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 an-glow rounded-full blur-3xl"/>
            <div className="relative bg-white rounded-2xl border border-slate-200 shadow-2xl shadow-slate-900/10 overflow-hidden">
              <div className="h-10 bg-slate-900 flex items-center gap-1.5 px-4"><span className="w-2.5 h-2.5 rounded-full bg-rose-400"/><span className="w-2.5 h-2.5 rounded-full bg-amber-400"/><span className="w-2.5 h-2.5 rounded-full bg-emerald-400"/><span className="ml-4 text-[10px] text-slate-500 font-mono">app.analyticspro.io/dashboard</span></div>
              <div className="p-5"><div className="flex items-center justify-between mb-4"><div><div className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">{t.overview}</div><div className="font-display text-xl font-semibold mt-1">{t.totalRevenue}</div></div><Tag color="green">+12.4%</Tag></div>
                <div className="font-display text-3xl font-semibold tabular-nums">$48,290</div>
                <div className="mt-3"><AreaChart/></div>
                <div className="mt-3 grid grid-cols-3 gap-2">{SEED.traffic.map(x => <div key={x.k} className="bg-slate-50 rounded-lg p-2.5"><div className="text-[10px] text-slate-400">{t[x.k]}</div><div className="font-display text-base font-semibold mt-1" style={{color:x.c}}>{x.v}%</div></div>)}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-24 grid md:grid-cols-3 gap-6">
          {[[ 'chart', 'f1', 'f1d', '#3B82F6'], ['eye','f2','f2d','#0891B2'], ['shield','f3','f3d','#8B5CF6']].map(([ic, tt, dd, color]) => (
            <div key={tt} className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-lg transition">
              <span className="w-11 h-11 rounded-xl flex items-center justify-center" style={{background:color+'14',color}}><Icon name={ic} size={21}/></span>
              <h3 className="mt-5 font-display text-lg font-semibold text-slate-900">{t[tt]}</h3><p className="mt-2 text-sm text-slate-500 leading-relaxed">{t[dd]}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
function Login({ onLogin, onDemo, t, lang, setLang }) {
  const [email, setEmail] = useState('')
  function submit(e) { e.preventDefault(); const u = SEED.users.find(x => x.email === email.toLowerCase()); if (u) onLogin(u) }
  return (
    <div className="min-h-screen grid md:grid-cols-2">
      <div className="hidden md:flex flex-col justify-between p-12 text-white" style={{background:'#0B1220'}}>
        <Link to="/" className="flex items-center gap-3"><span className="an-logo-mark w-9 h-9 rounded-lg flex items-center justify-center"><Icon name="chart" size={19}/></span><span className="font-display text-lg font-semibold">Analytic<span className="text-blue-400">Pro</span></span></Link>
        <div><h2 className="font-display text-4xl leading-tight font-semibold">{t.hero1}<br/>{t.hero2}</h2><p className="mt-5 text-slate-400 leading-relaxed max-w-md">{t.heroDesc}</p></div>
        <div className="text-xs text-slate-500">© 2026 AnalyticsPro · {t.demo}</div>
      </div>
      <div className="flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-sm"><div className="flex justify-end mb-6"><LangToggle lang={lang} setLang={setLang}/></div>
          <h1 className="font-display text-3xl font-semibold text-slate-900">{t.signIn}</h1><p className="mt-2 text-sm text-slate-500">{t.anyPwd}</p>
          <form onSubmit={submit} className="mt-8 space-y-4">
            <div><label className="text-xs font-medium text-slate-600">{t.email}</label><input value={email} onChange={e => setEmail(e.target.value)} placeholder="alex@demo.com" className="mt-1.5 w-full border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"/></div>
            <div><label className="text-xs font-medium text-slate-600">{t.password}</label><input type="password" placeholder="••••••••" className="mt-1.5 w-full border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"/></div>
            <button className="w-full py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition shadow-lg shadow-blue-600/20">{t.signIn}</button>
          </form>
          <div className="mt-8 pt-6 border-t border-slate-100 text-center"><p className="text-xs text-slate-400 mb-3">{t.oneClick}</p><div className="flex gap-3"><button onClick={() => onDemo('member')} className="flex-1 py-2.5 border border-slate-200 rounded-lg text-sm font-medium hover:border-blue-400 hover:text-blue-600">{t.member}</button><button onClick={() => onDemo('admin')} className="flex-1 py-2.5 border border-slate-200 rounded-lg text-sm font-medium hover:border-blue-400 hover:text-blue-600">{t.admin}</button></div></div>
        </div>
      </div>
    </div>
  )
}
function Dashboard({ session, t, lang }) {
  const metrics = [
    { l: t.totalRevenue, v: '$48,290', c: '+12.4%', up: true }, { l: t.activeUsers, v: '2,847', c: '+8.1%', up: true },
    { l: t.conversion, v: '3.62%', c: '-0.4%', up: false }, { l: t.churn, v: '1.8%', c: '-0.2%', up: true },
  ]
  return (
    <div>
      <div className="flex items-end justify-between mb-7">
        <div><h1 className="font-display text-[30px] font-semibold tracking-tight text-slate-900">{t.overview}</h1><p className="text-sm text-slate-500 mt-1">{t.welcomeBack}, {session.name.split(' ')[0]} <span className="text-slate-300">·</span> {lang === 'zh' ? '2026年12月3日 星期四' : 'Thursday, December 3, 2026'}</p></div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-lg shadow-blue-600/20"><Icon name="download" size={15}/>{t.exportReport}</button>
      </div>
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">{metrics.map(m => <StatCard key={m.l} label={m.l} value={m.v} change={m.c} up={m.up} spark={t.vsLast}/>)}</div>
      <div className="mt-6 grid xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-white rounded-xl border border-slate-200/80 p-6">
          <div className="flex items-center justify-between"><div><h3 className="font-display text-base font-semibold text-slate-900">{t.revenueOverTime}</h3><p className="text-xs text-slate-400 mt-1">{t.last12}</p></div><Tag color="blue">{t.thisMonth}</Tag></div>
          <div className="mt-5"><AreaChart/></div>
          <div className="mt-2 flex justify-between text-[10px] text-slate-400 px-1">{(lang === 'zh' ? ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'] : ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']).map(m => <span key={m}>{m}</span>)}</div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200/80 p-6">
          <h3 className="font-display text-base font-semibold text-slate-900">{t.trafficSources}</h3><p className="text-xs text-slate-400 mt-1">{t.whereUsers}</p>
          <div className="mt-6 space-y-5">{SEED.traffic.map(x => <div key={x.k}><div className="flex justify-between text-sm mb-2"><span className="text-slate-600">{t[x.k]}</span><span className="font-display font-semibold tabular-nums" style={{color:x.c}}>{x.v}%</span></div><div className="h-2 bg-slate-100 rounded-full overflow-hidden"><div className="h-full rounded-full" style={{width:x.v+'%',background:x.c}}/></div></div>)}</div>
          <div className="mt-7 pt-5 border-t border-slate-100 flex items-center justify-between"><span className="text-xs text-slate-400">{t.totalVisits}</span><span className="font-display text-lg font-semibold">128,430</span></div>
        </div>
      </div>
      <div className="mt-6 bg-white rounded-xl border border-slate-200/80 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between"><div><h3 className="font-display text-base font-semibold">{t.recentActivity}</h3><p className="text-xs text-slate-400 mt-1">{t.liveActivity}</p></div><span className="flex items-center gap-1.5 text-[11px] text-emerald-600 font-medium"><span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"/>{t.live}</span></div>
        <div className="divide-y divide-slate-50">{SEED.activity.map((a, i) => <div key={i} className="px-6 py-3.5 flex items-center gap-4 hover:bg-slate-50/50 transition"><Avatar name={a.u} color={['#3B82F6','#8B5CF6','#0891B2','#F59E0B'][i]}/><div className="flex-1"><span className="text-sm font-medium text-slate-800">{a.u}</span><span className="text-sm text-slate-500 ml-2">{t[a.k]}</span></div><span className="text-xs text-slate-400">{a.t}</span></div>)}</div>
      </div>
    </div>
  )
}
function Admin({ t, lang }) {
  return (
    <div>
      <div className="mb-7"><h1 className="font-display text-[30px] font-semibold tracking-tight text-slate-900">{t.adminConsole}</h1><p className="text-sm text-slate-500 mt-1">{t.systemData}</p></div>
      <div className="grid sm:grid-cols-3 gap-5">{[ [t.totalUsers,'2,847'], ['MRR','$12,400'], [t.activeReports,'186'] ].map(([l,v]) => <div key={l} className="bg-white rounded-xl border border-slate-200/80 p-5"><div className="text-[13px] text-slate-500">{l}</div><div className="mt-2 font-display text-3xl font-semibold tabular-nums">{v}</div></div>)}</div>
      <div className="mt-6 bg-white rounded-xl border border-slate-200/80 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between"><h3 className="font-display text-base font-semibold">{t.allUsers}</h3><button className="flex items-center gap-1.5 text-xs text-blue-600 font-medium"><Icon name="plus" size={14}/>{t.addUser}</button></div>
        <table className="w-full text-sm"><thead className="bg-slate-50/70 text-slate-500"><tr>{[t.name,t.email,t.plan,t.role].map(h => <th key={h} className="text-left font-medium px-6 py-3">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-slate-50">{SEED.users.map(u => <tr key={u.id} className="hover:bg-slate-50/50"><td className="px-6 py-4">{u.name}</td><td className="px-6 py-4 text-slate-500">{u.email}</td><td className="px-6 py-4"><Tag color={u.plan === 'yearly' ? 'blue' : 'gray'}>{u.plan === 'yearly' ? t.yearly : t.monthly}</Tag></td><td className="px-6 py-4"><Tag color={u.role === 'admin' ? 'green' : 'gray'}>{u.role === 'admin' ? t.admin : t.member}</Tag></td></tr>)}</tbody></table>
      </div>
    </div>
  )
}
function UsersView({ t, lang }) {
  return (
    <div>
      <div className="mb-7"><h1 className="font-display text-[30px] font-semibold tracking-tight text-slate-900">{t.usersNav}</h1><p className="text-sm text-slate-500 mt-1">{t.systemData}</p></div>
      <div className="grid sm:grid-cols-3 gap-5">{[ [t.totalUsers,'2,847'], ['MRR','$12,400'], [t.activeReports,'186'] ].map(([l,v]) => <div key={l} className="bg-white rounded-xl border border-slate-200/80 p-5"><div className="text-[13px] text-slate-500">{l}</div><div className="mt-2 font-display text-3xl font-semibold tabular-nums">{v}</div></div>)}</div>
      <div className="mt-6 bg-white rounded-xl border border-slate-200/80 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between"><h3 className="font-display text-base font-semibold">{t.allUsers}</h3><button className="flex items-center gap-1.5 text-xs text-blue-600 font-medium"><Icon name="plus" size={14}/>{t.addUser}</button></div>
        <table className="w-full text-sm"><thead className="bg-slate-50/70 text-slate-500"><tr>{[t.name,t.email,t.plan,t.role].map(h => <th key={h} className="text-left font-medium px-6 py-3">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-slate-50">{SEED.users.map(u => <tr key={u.id} className="hover:bg-slate-50/50"><td className="px-6 py-4">{u.name}</td><td className="px-6 py-4 text-slate-500">{u.email}</td><td className="px-6 py-4"><Tag color={u.plan === 'yearly' ? 'blue' : 'gray'}>{u.plan === 'yearly' ? t.yearly : t.monthly}</Tag></td><td className="px-6 py-4"><Tag color={u.role === 'admin' ? 'green' : 'gray'}>{u.role === 'admin' ? t.admin : t.member}</Tag></td></tr>)}</tbody></table>
      </div>
    </div>
  )
}
export default function App() {
  const [session, setSession] = useState(loadSession)
  const [lang, setLangState] = useState(loadLang)
  const [view, setView] = useState('analytics')
  const navigate = useNavigate()
  const t = C[lang]
  function setLang(v) { setLangState(v); try { localStorage.setItem('an_lang', v) } catch {} }
  function login(u) { setSession(u); setView('analytics'); localStorage.setItem('an_session', JSON.stringify(u)); navigate('/app') }
  function demo(role) { login(SEED.users.find(u => u.role === role) || SEED.users[0]) }
  function logout() { setSession(null); setView('analytics'); localStorage.removeItem('an_session'); navigate('/') }
  const shell = (page) => <div className="flex min-h-screen" style={{background:'#F6F8FB'}}><Sidebar session={session} t={t} lang={lang} setLang={setLang} onLogout={logout} view={view} onSelect={setView}/><div className="flex-1 min-w-0"><Topbar t={t} lang={lang} setLang={setLang}/><main className="p-8">{page}</main></div></div>
  const appPage = view === 'users' ? <UsersView t={t} lang={lang}/> : <Dashboard session={session} t={t} lang={lang}/>
  return (
    <Routes>
      <Route path="/" element={<Landing onDemo={demo} t={t} lang={lang} setLang={setLang}/>} />
      <Route path="/login" element={<Login onLogin={login} onDemo={demo} t={t} lang={lang} setLang={setLang}/>} />
      <Route path="/app" element={session ? shell(appPage) : <Navigate to="/login"/>} />
      <Route path="/admin" element={session?.role === 'admin' ? shell(<Admin t={t} lang={lang}/>) : <Navigate to="/login"/>} />
      <Route path="*" element={<Navigate to="/"/>} />
    </Routes>
  )
}
