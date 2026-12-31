import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { UserRound, ChartNoAxesColumn, Megaphone, Zap, Download, Menu, X, MessageSquare, Mail, ChevronRight, MoreHorizontal, FileText, Search, Bell, Settings, CircleHelp } from 'lucide-react';
import './style.css';

const menuGroups = [
  { title: 'REPORT', icon: ChartNoAxesColumn, items: ['Graphs', 'Texts'] },
  { title: 'CHANNELS', icon: Megaphone, items: ['Email', 'Phone Call', 'Online Chat'] },
  { title: 'TICKETS STATUS', icon: Zap, items: ['Created', 'Open', 'Responded', 'Solved', 'Other', 'Deleted'] },
];
const initialTickets = [
  { id: '#TK-1024', subject: 'Payment confirmation issue', customer: 'Olivia Martin', channel: 'Email', status: 'Open', date: '30 Dec 2026' },
  { id: '#TK-1023', subject: 'Unable to update profile', customer: 'Noah Williams', channel: 'Online Chat', status: 'Responded', date: '29 Dec 2026' },
  { id: '#TK-1022', subject: 'Request for account details', customer: 'Emma Johnson', channel: 'Phone Call', status: 'Solved', date: '29 Dec 2026' },
  { id: '#TK-1021', subject: 'Order delivery information', customer: 'Liam Brown', channel: 'Email', status: 'Created', date: '28 Dec 2026' },
  { id: '#TK-1020', subject: 'Subscription cancellation', customer: 'Ava Davis', channel: 'Online Chat', status: 'Other', date: '27 Dec 2026' },
];

function SmoothLineChart({ createdVisible, solvedVisible }) {
  const x = [20, 64, 108, 152, 196, 240, 284, 328, 372, 416, 460, 504, 548, 592];
  const solved = [148, 110, 122, 83, 120, 112, 122, 105, 53, 62, 55, 101, 96, 70];
  const created = [150, 127, 137, 103, 131, 127, 137, 121, 91, 102, 93, 120, 114, 95];
  const points = arr => arr.map((y, i) => `${x[i]},${y}`).join(' ');
  return <svg className="line-chart" viewBox="0 0 620 190" role="img" aria-label="Tickets created and solved line chart">
    {[20, 42, 64, 86, 108, 130, 152].map((y, i) => <g key={y}><line x1="20" y1={y} x2="600" y2={y} className="grid-line"/><text x="2" y={y + 3} className="axis-label">{90 - i * 10}</text></g>)}
    {[20, 116, 212, 308, 404, 500, 600].map((v, i) => <g key={v}><line x1={v} y1="20" x2={v} y2="152" className="grid-line vertical"/><text x={v - 3} y="166" className="axis-label">{['Jan','Feb','Mar','Apr','May','Jun','Jul'][i]}</text></g>)}
    {solvedVisible && <polyline points={points(solved)} className="line-solved"/>}
    {createdVisible && <polyline points={points(created)} className="line-created"/>}
    {solvedVisible && <><circle cx="380" cy="70" r="10" className="glow-point"/><circle cx="380" cy="70" r="4" className="point"/><rect x="314" y="32" width="62" height="28" rx="5" className="chart-tooltip"/><text x="345" y="49" textAnchor="middle" className="tooltip-text">Max = 68</text></>}
  </svg>;
}
function Donut({ type = 'types' }) {
  if (type === 'types') return <div className="donut-wrap"><div className="donut donut-types"><span> </span></div><div className="donut-labels"><span><i className="ring cyan"/>Sales</span><span><i className="ring blue2"/>Setup</span><span><i className="ring blue"/>Bug</span><span><i className="ring navy"/>Features</span></div><div className="donut-percent p25">25%</div><div className="donut-percent p44">44%</div><div className="donut-percent p12">12%</div><div className="donut-percent p19">19%</div></div>;
  return <div className="returned-wrap"><div className="donut returned-donut"><div className="donut-hole"><span>Returned Tickets</span><b>1,200</b></div></div><div className="returned-legend"><span><i className="ring magenta"/>38.2%<b>New Tickets</b></span><span><i className="ring pink"/>62.8%<b>Returned Tickets</b></span></div></div>;
}
function WeekChart() { const vals = [54, 12, 72, 40, 91, 54]; return <div className="week-chart"><div className="week-grid">{[0,1,2,3,4].map(i=><i key={i}/>)}</div><div className="bars">{vals.map((v,i)=><div className="bar-col" key={i}><div className="bar" style={{height:`${v}%`}}/><small>{['Mon','Tue','Wed','Thur','Fri','Sat'][i]}</small></div>)}</div></div> }
function TimeChart() { return <svg viewBox="0 0 290 155" className="time-chart" aria-label="First reply and resolve time chart"><defs><linearGradient id="areaBlue" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#06d8d1" stopOpacity=".5"/><stop offset="1" stopColor="#06d8d1" stopOpacity=".03"/></linearGradient><linearGradient id="areaPurple" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#9b65ef" stopOpacity=".5"/><stop offset="1" stopColor="#9b65ef" stopOpacity=".02"/></linearGradient></defs><path d="M8 91 C38 65 53 111 83 91 S130 49 156 65 S199 105 225 82 S260 42 282 35 L282 139 L8 139Z" fill="url(#areaPurple)"/><path d="M8 91 C42 102 59 132 89 105 S133 30 154 54 S200 116 224 100 S256 41 282 49 L282 139 L8 139Z" fill="url(#areaBlue)"/><path d="M8 91 C42 102 59 132 89 105 S133 30 154 54 S200 116 224 100 S256 41 282 49" fill="none" stroke="#13b9ec" strokeWidth="1.4"/><path d="M8 91 C38 65 53 111 83 91 S130 49 156 65 S199 105 225 82 S260 42 282 35" fill="none" stroke="#8e65e9" strokeWidth="1.4"/><circle cx="154" cy="54" r="10" fill="#18c5d1" opacity=".3"/><circle cx="154" cy="54" r="4" fill="#36d6e2"/><rect x="86" y="8" width="65" height="34" rx="3" fill="#13bfc9"/><text x="118" y="21" textAnchor="middle" fill="#18304b" fontSize="7">04 October</text><text x="118" y="34" textAnchor="middle" fill="white" fontSize="10">2.5 hours</text></svg> }

function App() {
  const [active, setActive] = useState('Graphs');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [createdVisible, setCreatedVisible] = useState(true);
  const [solvedVisible, setSolvedVisible] = useState(true);
  const [notice, setNotice] = useState('');
  const [search, setSearch] = useState('');
  const [tickets, setTickets] = useState(initialTickets);
  const [profileOpen, setProfileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const showNotice = msg => { setNotice(msg); window.clearTimeout(window.__noticeTimer); window.__noticeTimer = window.setTimeout(() => setNotice(''), 2600); };
  const filtered = useMemo(() => tickets.filter(t => {
    const matchesView = ['Graphs', 'Texts', 'Profile', 'Report', 'Channels'].includes(active)
      ? true
      : ['Email', 'Phone Call', 'Online Chat'].includes(active)
        ? t.channel === active
        : t.status === active;
    const matchesSearch = `${t.id} ${t.subject} ${t.customer} ${t.channel} ${t.status}`.toLowerCase().includes(search.toLowerCase());
    return matchesView && matchesSearch;
  }), [tickets, active, search]);
  const go = item => { setActive(item); setSidebarOpen(false); setSearch(''); };
  const downloadReport = () => { const rows = [['Ticket ID','Subject','Customer','Channel','Status','Date'], ...tickets.map(t=>[t.id,t.subject,t.customer,t.channel,t.status,t.date])]; const csv = rows.map(r=>r.map(v=>`"${String(v).replaceAll('"','""')}"`).join(',')).join('\n'); const url = URL.createObjectURL(new Blob([csv], {type:'text/csv'})); const a = document.createElement('a'); a.href=url; a.download='crm-tickets-report.csv'; a.click(); URL.revokeObjectURL(url); showNotice('Report downloaded successfully'); };
  const pageTitle = active === 'Graphs' ? 'CRM Dashboard' : active === 'Texts' ? 'Texts Report' : active === 'Profile' ? 'Profile' : `${active} Tickets`;
  return <div className="app-shell">
    <div className={`dashboard ${sidebarOpen ? '' : 'sidebar-collapsed'}`}>
      <aside className={`sidebar ${sidebarOpen?'sidebar-open':''}`}>
        <div className="side-head"><button className="brand-toggle" onClick={()=>setSidebarOpen(!sidebarOpen)} aria-label={sidebarOpen?'Collapse sidebar':'Expand sidebar'}><span className="mobile-brand">CRM Dashboard</span><span className="brand-chevron">{sidebarOpen?<X size={12}/>:<Menu size={14}/>}</span></button><button className="close-side" onClick={()=>setSidebarOpen(false)} aria-label="Close menu"><X size={18}/></button></div>
        <button className={`profile-link ${active==='Profile'?'active':''}`} onClick={()=>go('Profile')}><UserRound size={15}/>PROFILE</button>
        {menuGroups.map(group=><div className="menu-group" key={group.title}><div className="group-title"><group.icon size={16}/>{group.title}</div>{group.items.map(item=><button key={item} className={`menu-item ${active===item?'selected':''}`} onClick={()=>go(item)}>{item}{active===item&&<ChevronRight size={14}/>}</button>)}</div>)}
        <div className="report-download"><b>Full Tickets Report</b><span className="pdf">PDF</span><small>Download report</small><button onClick={downloadReport}>Download <Download size={13}/></button></div>
      </aside>
      {sidebarOpen && <button className="sidebar-backdrop" aria-label="Close sidebar" onClick={()=>setSidebarOpen(false)}/>}
      <main className="main-area">
        {!sidebarOpen && <button className="collapsed-open" onClick={()=>setSidebarOpen(true)} aria-label="Open sidebar"><Menu size={16}/></button>}
        <header className="mobile-top"><button onClick={()=>setSidebarOpen(true)} aria-label="Open menu"><Menu/></button><b>CRM Dashboard</b><button onClick={()=>showNotice('You are all caught up!')} aria-label="Notifications"><Bell size={18}/></button></header>
        <div className="content">
          {active!=='Graphs' && <div className="topbar"><div className="topbar-title"><div><div className="eyebrow">CUSTOMER SUPPORT</div><h1>{pageTitle}</h1></div></div><div className="top-actions"><label className="search-box"><Search size={15}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search tickets..."/></label><button className="icon-btn" onClick={()=>showNotice('You are all caught up!')} title="Notifications"><Bell size={17}/></button><button className="avatar" onClick={()=>setProfileOpen(!profileOpen)}>AM</button>{profileOpen&&<div className="profile-pop"><b>Ali Murad</b><small>Administrator</small><button onClick={()=>go('Profile')}>View profile</button><button onClick={()=>showNotice('Settings are up to date')}>Settings</button></div>}</div></div>}
          {active==='Graphs' ? <div className="dashboard-grid">
            <div className="dashboard-left">
              <section className="stats-row">
                <div className="stat-card stat-purple"><span>Avg First Reply Time</span><strong>30<small>h</small> 15<small>min</small></strong><div className="stat-orb"/></div>
                <div className="stat-card stat-cyan"><span>Avg Full Resolve Time</span><strong>22<small>h</small> 40<small>min</small></strong><div className="stat-orb"/></div>
                <div className="channel-stack"><button className="channel-stat" onClick={()=>go('Online Chat')}><span className="round-icon chat"><MessageSquare size={16}/></span><b>Messages</b><em>-20%</em></button><button className="channel-stat" onClick={()=>go('Email')}><span className="round-icon email"><Mail size={17}/></span><b>Emails</b><em className="positive">+33%</em></button></div>
              </section>
              <section className="panel trend-panel"><div className="panel-heading"><h2>Tickets Created vs Tickets Solved</h2><div className="chart-legend"><button onClick={()=>setSolvedVisible(!solvedVisible)} className={!solvedVisible?'muted':''}><i className="legend-line blue-line"/>Tickets Solved</button><button onClick={()=>setCreatedVisible(!createdVisible)} className={!createdVisible?'muted':''}><i className="legend-line dotted"/>Tickets Created</button></div></div><SmoothLineChart createdVisible={createdVisible} solvedVisible={solvedVisible}/></section>
              <section className="bottom-grid"><div className="panel donut-panel"><h2>Tickets By Type</h2><Donut/></div><div className="panel returned-panel"><h2>New Tickets vs Returned Tickets</h2><Donut type="returned"/></div></section>
            </div>
            <div className="right-stack"><div className="panel time-panel"><h2>First Reply and Full Resolve Time</h2><TimeChart/><button className="statement" onClick={()=>showNotice('Full statement: average first reply 30h 15m, full resolve 22h 40m')}>View full statement <MoreHorizontal size={17}/></button></div><div className="panel week-panel"><h2>Number of Tickets / Week Day</h2><WeekChart/></div></div>
          </div> : active==='Profile' ? <div className="panel profile-page"><div className="big-avatar">AM</div><h2>Ali Murad</h2><p>CRM Administrator</p><div className="profile-details"><span>Email <b>admin@crmdashboard.com</b></span><span>Role <b>Administrator</b></span><span>Account status <b className="status-good">Active</b></span></div><button className="primary-btn" onClick={()=>showNotice('Profile settings opened')}>Edit Profile</button></div> : active==='Texts' ? <div className="panel text-report"><h2>Text Reports</h2><p>Overview of customer support activity and ticket performance.</p><div className="text-metrics"><div><small>Total Tickets</small><b>1,248</b></div><div><small>Resolved Tickets</small><b>862</b></div><div><small>Pending Tickets</small><b>186</b></div><div><small>Response Rate</small><b>94.6%</b></div></div><h3>Monthly Summary</h3><p>Ticket volume increased steadily during the last reporting period. The support team maintained a consistent response rate while resolving customer requests across email, phone and online chat.</p><button className="primary-btn" onClick={downloadReport}>Download full report <Download size={15}/></button></div> : <div className="panel tickets-panel"><div className="tickets-heading"><div><h2>{active} Overview</h2><p>Manage and review your customer support tickets.</p></div><button className="primary-btn" onClick={()=>showNotice('New ticket form is ready')}>+ New Ticket</button></div><div className="table-wrap"><table><thead><tr><th>Ticket ID</th><th>Subject</th><th>Customer</th><th>Channel</th><th>Status</th><th>Date</th></tr></thead><tbody>{filtered.length ? filtered.map(t=><tr key={t.id}><td className="ticket-id">{t.id}</td><td>{t.subject}</td><td>{t.customer}</td><td>{t.channel}</td><td><span className={`status status-${t.status.toLowerCase().replace(' ','-')}`}>{t.status}</span></td><td>{t.date}</td></tr>) : <tr><td colSpan="6" className="empty">No tickets found.</td></tr>}</tbody></table></div><div className="table-footer">Showing {filtered.length} of {tickets.length} tickets <button onClick={downloadReport}>Export CSV <Download size={13}/></button></div></div>}
          {active!=='Graphs' && <footer>© 2026 CRM Dashboard <span>Designed for better customer support</span></footer>}
        </div>
      </main>
    </div>
    {notice&&<div className="toast"><span/> {notice}</div>}
  </div>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
