import { Component, StrictMode, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Activity, ArrowDownRight, ArrowUpRight, BarChart3, Bell, Building2, CalendarDays,
  Check, ChevronDown, CircleHelp, CreditCard, Dumbbell, FileText, Filter, LayoutDashboard,
  LogOut, Menu, MoreHorizontal, Plus, Search, Settings, ShieldCheck, Users, X, Zap
} from 'lucide-react'
import './styles.css'

const membersSeed = [
  { id: 'PF-24018', name: 'Aarav Mehta', email: 'aarav.mehta@email.com', plan: 'Peak', facility: 'Koramangala', status: 'Active', renewal: 'Dec 21, 2026', initials: 'AM', tone: 'violet' },
  { id: 'PF-24017', name: 'Nisha Kapoor', email: 'nisha.kapoor@email.com', plan: 'Flex', facility: 'Indiranagar', status: 'Active', renewal: 'Jan 08, 2027', initials: 'NK', tone: 'orange' },
  { id: 'PF-24016', name: 'Rohan Shah', email: 'rohan.shah@email.com', plan: 'Starter', facility: 'Whitefield', status: 'Expiring', renewal: 'Dec 03, 2026', initials: 'RS', tone: 'blue' },
  { id: 'PF-24015', name: 'Diya Iyer', email: 'diya.iyer@email.com', plan: 'Peak', facility: 'Koramangala', status: 'Active', renewal: 'Feb 16, 2027', initials: 'DI', tone: 'green' },
  { id: 'PF-24014', name: 'Kabir Rao', email: 'kabir.rao@email.com', plan: 'Flex', facility: 'HSR Layout', status: 'Paused', renewal: 'Nov 30, 2026', initials: 'KR', tone: 'pink' },
]

const plans = [
  { name: 'Peak', price: '₹2,499', period: '/ month', members: 842, color: 'purple', description: 'Unlimited access across every PulseFit facility.' },
  { name: 'Flex', price: '₹1,499', period: '/ month', members: 1_264, color: 'blue', description: 'Access to one home facility, any time of day.' },
  { name: 'Starter', price: '₹899', period: '/ month', members: 517, color: 'orange', description: 'A focused plan for weekday training sessions.' },
]

const attendanceRows = [
  ['Aarav Mehta', 'Koramangala', 'Today, 07:42 AM', 'Check-in', 'AM', 'violet'],
  ['Nisha Kapoor', 'Indiranagar', 'Today, 07:36 AM', 'Check-in', 'NK', 'orange'],
  ['Diya Iyer', 'Koramangala', 'Today, 07:18 AM', 'Check-in', 'DI', 'green'],
  ['Rohan Shah', 'Whitefield', 'Yesterday, 06:51 PM', 'Check-out', 'RS', 'blue'],
  ['Kabir Rao', 'HSR Layout', 'Yesterday, 06:24 PM', 'Check-in', 'KR', 'pink'],
]

const navItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'members', label: 'Members', icon: Users, count: '2,623' },
  { id: 'plans', label: 'Membership plans', icon: CreditCard },
  { id: 'attendance', label: 'Attendance', icon: CalendarDays },
]

function Avatar({ initials, tone = 'violet', large = false }) { return <span className={`avatar ${tone} ${large ? 'large' : ''}`}>{initials}</span> }
function Badge({ children, type = 'active' }) { return <span className={`badge ${type.toLowerCase()}`}>{children}</span> }
function PageTitle({ eyebrow, title, children }) { return <div className="page-title"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="muted">Manage your fitness community with clarity.</p></div>{children}</div> }

function Overview({ setPage, members }) {
  const bars = [44, 58, 50, 72, 68, 84, 77, 63, 86, 74, 92, 81, 95, 88, 72, 78, 97, 90, 85, 94, 80, 67, 75, 82, 69, 88, 96, 86, 92, 79]
  return <>
    <PageTitle eyebrow="Monday, November 28, 2026" title="Good morning, Ananya"><button className="primary" onClick={() => setPage('members')}><Plus size={17}/> Add member</button></PageTitle>
    <section className="stats-grid">
      <Stat icon={Users} label="Total members" value="2,623" change="12.8%" note="vs last month" positive />
      <Stat icon={Activity} label="Visits this month" value="18,429" change="8.4%" note="vs last month" positive />
      <Stat icon={CreditCard} label="Monthly revenue" value="₹38.4L" change="5.2%" note="vs last month" positive />
      <Stat icon={Zap} label="Renewals due" value="24" change="3 urgent" note="within 7 days" />
    </section>
    <section className="dashboard-grid">
      <div className="card chart-card"><div className="card-head"><div><h2>Attendance overview</h2><p className="muted">Daily check-ins across all facilities</p></div><select defaultValue="7"><option value="7">Last 7 days</option><option value="30">Last 30 days</option></select></div><div className="chart-area"><div className="y-labels"><span>500</span><span>375</span><span>250</span><span>125</span><span>0</span></div><div className="bars">{bars.map((bar, i) => <span className={`bar ${i > 21 ? 'current' : ''}`} style={{ height: `${bar}%` }} key={i} />)}<div className="x-labels"><span>Nov 22</span><span>Nov 24</span><span>Nov 26</span><span>Today</span></div></div></div><div className="chart-legend"><span><i className="dot violet-dot"/> Check-ins</span><span><i className="dot gray-dot"/> Check-outs</span><strong><ArrowUpRight size={14}/> 8.4% <em>vs previous week</em></strong></div></div>
      <div className="card activity-card"><div className="card-head"><div><h2>Live activity</h2><p className="muted">Across all facilities</p></div><span className="live"><i/> Live</span></div><div className="activity-stat"><strong>128</strong><span>members active right now</span><div className="mini-avatars"><Avatar initials="AM"/><Avatar initials="NK" tone="orange"/><Avatar initials="DI" tone="green"/><span>+124</span></div></div><div className="facility-row"><span><i className="facility-dot purple"/> Koramangala</span><strong>54</strong><div className="mini-track"><i style={{width:'78%'}}/></div></div><div className="facility-row"><span><i className="facility-dot blue"/> Indiranagar</span><strong>41</strong><div className="mini-track"><i className="blue-fill" style={{width:'60%'}}/></div></div><div className="facility-row"><span><i className="facility-dot orange"/> Whitefield</span><strong>33</strong><div className="mini-track"><i className="orange-fill" style={{width:'46%'}}/></div></div><button className="text-button" onClick={() => setPage('attendance')}>View attendance report <span>→</span></button></div>
    </section>
    <section className="dashboard-grid bottom-grid"><div className="card"><div className="card-head"><div><h2>Recent members</h2><p className="muted">Latest additions to your community</p></div><button className="text-button" onClick={() => setPage('members')}>View all →</button></div><MemberTable rows={members.slice(0, 4)} compact /></div><div className="card renewals"><div className="card-head"><div><h2>Renewals coming up</h2><p className="muted">Members needing your attention</p></div><button className="more"><MoreHorizontal size={18}/></button></div>{members.slice(0,3).map(m => <div className="renewal-row" key={m.id}><Avatar initials={m.initials} tone={m.tone}/><div><strong>{m.name}</strong><span>{m.plan} plan</span></div><div className="renewal-date"><b>{m.renewal}</b><span className={m.status === 'Expiring' ? 'urgent' : ''}>{m.status === 'Expiring' ? '3 days left' : '24 days left'}</span></div></div>)}</div></section>
  </>
}

function Stat({ icon: Icon, label, value, change, note, positive }) { return <div className="stat card"><div className="stat-icon"><Icon size={18}/></div><p>{label}</p><strong>{value}</strong><small className={positive ? 'up' : 'warn'}>{positive ? <ArrowUpRight size={13}/> : <Bell size={12}/>} {change} <span>{note}</span></small></div> }
function MemberTable({ rows, compact = false }) { return <div className="table-scroll"><table><thead><tr><th>Member</th><th>Plan</th><th>Facility</th><th>Status</th><th>{compact ? 'Renewal' : 'Member since'}</th><th/></tr></thead><tbody>{rows.map(m => <tr key={m.id}><td><div className="person"><Avatar initials={m.initials} tone={m.tone}/><div><strong>{m.name}</strong><span>{m.id}</span></div></div></td><td><b>{m.plan}</b></td><td>{m.facility}</td><td><Badge type={m.status}>{m.status}</Badge></td><td>{m.renewal}</td><td><button className="more"><MoreHorizontal size={17}/></button></td></tr>)}</tbody></table></div> }

function Members({ members, setMembers }) { const [query, setQuery] = useState(''); const [showForm, setShowForm] = useState(false); const filtered = useMemo(() => members.filter(m => `${m.name} ${m.email} ${m.id}`.toLowerCase().includes(query.toLowerCase())), [members, query]); return <><PageTitle eyebrow="Member directory" title="Members"><button className="primary" onClick={() => setShowForm(true)}><Plus size={17}/> Add member</button></PageTitle><div className="card"><div className="toolbar"><div className="search"><Search size={17}/><input placeholder="Search members..." value={query} onChange={e => setQuery(e.target.value)}/></div><button className="filter"><Filter size={15}/> Filter</button><select defaultValue="all"><option value="all">All facilities</option><option>Koramangala</option><option>Indiranagar</option></select><span className="result-count">{filtered.length} members</span></div><MemberTable rows={filtered}/></div>{showForm && <AddMember onClose={() => setShowForm(false)} onSave={m => { setMembers([m, ...members]); setShowForm(false) }}/>}</> }
function AddMember({ onClose, onSave }) { const [name, setName] = useState(''); return <div className="modal-backdrop"><div className="modal"><button className="close" onClick={onClose}><X size={18}/></button><p className="eyebrow">New profile</p><h2>Add a member</h2><p className="muted">Create a local member record for this preview.</p><div className="form-grid"><label>Full name<input autoFocus placeholder="e.g. Meera Nair" value={name} onChange={e => setName(e.target.value)}/></label><label>Email address<input placeholder="meera@email.com"/></label><label>Membership plan<select><option>Peak</option><option>Flex</option><option>Starter</option></select></label><label>Home facility<select><option>Koramangala</option><option>Indiranagar</option><option>Whitefield</option></select></label></div><div className="modal-actions"><button className="secondary" onClick={onClose}>Cancel</button><button className="primary" disabled={!name} onClick={() => onSave({ id: `PF-${24019 + Math.floor(Math.random()*80)}`, name, email: 'new.member@email.com', plan: 'Flex', facility: 'Koramangala', status: 'Active', renewal: 'Jan 28, 2027', initials: name.split(' ').map(x => x[0]).join('').slice(0,2).toUpperCase(), tone: 'blue' })}><Check size={16}/> Save member</button></div></div></div> }

function Plans() { const [selected, setSelected] = useState(null); return <><PageTitle eyebrow="Revenue & products" title="Membership plans"><button className="primary" onClick={() => setSelected('new')}><Plus size={17}/> Create plan</button></PageTitle><div className="plan-grid">{plans.map(plan => <div className={`plan-card ${plan.color}`} key={plan.name}><div className="plan-top"><span className="plan-mark"><Dumbbell size={19}/></span><button className="more"><MoreHorizontal size={18}/></button></div><p className="plan-label">{plan.name.toUpperCase()} PLAN</p><h2>{plan.price}<small>{plan.period}</small></h2><p className="muted">{plan.description}</p><div className="plan-members"><Users size={15}/> <strong>{plan.members.toLocaleString()}</strong> active members</div><button className="outline-button" onClick={() => setSelected(plan.name)}>Manage plan <span>→</span></button></div>)}</div><div className="card plan-table"><div className="card-head"><div><h2>Plan performance</h2><p className="muted">A snapshot of your recurring membership base</p></div><button className="filter"><BarChart3 size={15}/> Export</button></div><div className="performance"><div><span>Monthly recurring revenue</span><strong>₹38,40,500</strong><small className="up"><ArrowUpRight size={13}/> 5.2%</small></div><div><span>Average member value</span><strong>₹1,464</strong><small className="up"><ArrowUpRight size={13}/> 2.1%</small></div><div><span>Renewal rate</span><strong>84.6%</strong><small className="up"><ArrowUpRight size={13}/> 4.8%</small></div></div></div>{selected && <div className="toast"><Check size={16}/> {selected === 'new' ? 'Plan creation is ready in this preview.' : `${selected} plan selected.`}<button onClick={() => setSelected(null)}><X size={14}/></button></div>}</> }

function Attendance() { const [mode, setMode] = useState('week'); return <><PageTitle eyebrow="Facility traffic" title="Attendance"><div className="title-actions"><button className="secondary"><CalendarDays size={15}/> Nov 22 – Nov 28, 2026 <ChevronDown size={14}/></button><button className="primary"><FileText size={16}/> Export report</button></div></PageTitle><div className="attendance-top"><div className="card attendance-total"><div className="card-head"><div><h2>Today’s attendance</h2><p className="muted">All facilities · November 28</p></div><span className="live"><i/> Updating</span></div><strong>486</strong><div className="attendance-split"><span><i className="dot violet-dot"/> 312 check-ins</span><span><i className="dot gray-dot"/> 174 check-outs</span><b><ArrowUpRight size={14}/> 12.4%</b></div><div className="attendance-progress"><i style={{width:'68%'}}/></div><div className="attendance-foot"><span>Peak capacity</span><strong>68% <small>at 08:30 AM</small></strong></div></div><div className="card quick-card"><h2>Quick check-in</h2><p className="muted">Log a walk-in member manually</p><div className="search"><Search size={17}/><input placeholder="Search member ID or name..."/></div><button className="primary full"><Check size={16}/> Log check-in</button><p className="hint"><ShieldCheck size={14}/> Securely recorded in attendance service</p></div></div><div className="card"><div className="card-head"><div><h2>Recent activity</h2><p className="muted">Latest entry and exit events</p></div><div className="segmented"><button className={mode === 'week' ? 'selected' : ''} onClick={() => setMode('week')}>This week</button><button className={mode === 'today' ? 'selected' : ''} onClick={() => setMode('today')}>Today</button></div></div><div className="table-scroll"><table><thead><tr><th>Member</th><th>Facility</th><th>Time</th><th>Event</th><th/></tr></thead><tbody>{attendanceRows.map((r, i) => <tr key={i}><td><div className="person"><Avatar initials={r[4]} tone={r[5]}/><strong>{r[0]}</strong></div></td><td>{r[1]}</td><td>{r[2]}</td><td><span className={`event ${r[3] === 'Check-in' ? 'in' : 'out'}`}><i/>{r[3]}</span></td><td><button className="more"><MoreHorizontal size={17}/></button></td></tr>)}</tbody></table></div></div></> }

function App() { const [page, setPage] = useState('overview'); const [sidebarOpen, setSidebarOpen] = useState(false); const [members, setMembers] = useState(membersSeed); const titles = { overview: 'Overview', members: 'Members', plans: 'Membership plans', attendance: 'Attendance' }; return <div className="app"><aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}><div className="brand"><span className="brand-icon"><Dumbbell size={21}/></span><span>pulse<span>fit</span></span><small>OPERATIONS</small></div><div className="workspace"><span className="workspace-logo">P</span><div><strong>PulseFit Health Clubs</strong><span>All facilities</span></div><ChevronDown size={15}/></div><nav><p className="nav-label">Workspace</p>{navItems.map(({id,label,icon: Icon,count}) => <button className={page === id ? 'active' : ''} onClick={() => {setPage(id);setSidebarOpen(false)}} key={id}><Icon size={18}/><span>{label}</span>{count && <em>{count}</em>}</button>)}<p className="nav-label secondary-label">Manage</p><button><Building2 size={18}/><span>Facilities</span></button><button><BarChart3 size={18}/><span>Reports</span><span className="new-pill">NEW</span></button></nav><div className="sidebar-bottom"><div className="help"><CircleHelp size={18}/><div><strong>Need a hand?</strong><span>Visit the help center</span></div><ArrowUpRight size={14}/></div><button className="profile"><Avatar initials="AS" tone="yellow"/><div><strong>Ananya Shah</strong><span>Administrator</span></div><MoreHorizontal size={17}/></button></div></aside><main className="main"><header><button className="mobile-menu" onClick={() => setSidebarOpen(!sidebarOpen)}>{sidebarOpen ? <X/> : <Menu/>}</button><div className="breadcrumbs"><span>Workspace</span><b>/</b><strong>{titles[page]}</strong></div><div className="header-actions"><button className="header-icon"><Bell size={19}/><i/></button><button className="header-icon"><Settings size={19}/></button><div className="header-user"><Avatar initials="AS" tone="yellow"/><span>Ananya Shah</span><ChevronDown size={14}/></div></div></header><div className="content">{page === 'overview' && <Overview setPage={setPage} members={members}/>} {page === 'members' && <Members members={members} setMembers={setMembers}/>} {page === 'plans' && <Plans/>} {page === 'attendance' && <Attendance/>}</div><footer><span>PulseFit Operations <b>•</b> v1.0.0</span><span><i className="status-dot"/> All systems operational</span></footer></main></div> }

class RenderError extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  render() {
    if (this.state.error) {
      return <div style={{ fontFamily: 'sans-serif', padding: 32, color: '#172033' }}><h1>PulseFit could not load</h1><p>{this.state.error.message}</p><button onClick={() => location.reload()}>Reload dashboard</button></div>
    }
    return this.props.children
  }
}

createRoot(document.getElementById('root')).render(<StrictMode><RenderError><App /></RenderError></StrictMode>)
