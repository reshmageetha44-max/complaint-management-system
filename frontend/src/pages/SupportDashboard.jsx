import { useEffect, useState } from 'react'
import { RefreshCw, Search, ClipboardList, Clock3, CheckCircle2 } from 'lucide-react'
import Layout from '../components/Layout'
import StatusBadge from '../components/StatusBadge'
import api, { messageFromError } from '../api'

export default function SupportDashboard() {
  const [items,setItems]=useState([])
  const [loading,setLoading]=useState(true)
  const [error,setError]=useState('')
  const [notice,setNotice]=useState('')
  const [query,setQuery]=useState('')
  const [filter,setFilter]=useState('ALL')
  const [busyId,setBusyId]=useState('')
  const [logs,setLogs]=useState(null)
  const load=async()=>{setLoading(true);setError('');try{const {data}=await api.get('/support/complaints');setItems(data)}catch(e){setError(messageFromError(e))}finally{setLoading(false)}}
  useEffect(()=>{load()},[])
  const update=async(c,next)=>{setBusyId(c.id);setError('');setNotice('');try{await api.patch(`/support/complaints/${c.id}/status`,{status:next});setNotice(`${c.complaintNumber} updated to ${next.replace('_',' ')}.`);await load()}catch(e){setError(messageFromError(e))}finally{setBusyId('')}}
  const viewLogs=async(c)=>{try{const {data}=await api.get(`/support/complaints/${c.id}/audit-logs`);setLogs({complaint:c,items:data})}catch(e){setError(messageFromError(e))}}
  const visible=items.filter(c=>(filter==='ALL'||c.status===filter)&&[c.complaintNumber,c.title,c.description,c.userId].join(' ').toLowerCase().includes(query.toLowerCase()))
  const open=items.filter(c=>c.status==='OPEN').length, progress=items.filter(c=>c.status==='IN_PROGRESS').length, closed=items.filter(c=>c.status==='CLOSED').length
  return <Layout support><div className="welcome-row"><div><div className="eyebrow">SUPPORT OPERATIONS</div><h1>Complaint queue</h1><p className="muted">Review incoming issues and guide them through resolution.</p></div><button className="secondary-btn" onClick={load}><RefreshCw size={17}/> Refresh</button></div>
    {notice&&<div className="alert success">{notice}</div>}{error&&<div className="alert error">{error}</div>}
    <div className="stats-grid"><Stat icon={<ClipboardList/>} label="All complaints" value={items.length}/><Stat icon={<Clock3/>} label="Open" value={open}/><Stat icon={<Clock3/>} label="In progress" value={progress}/><Stat icon={<CheckCircle2/>} label="Closed" value={closed}/></div>
    <section className="panel"><div className="panel-heading support-tools"><div><h3>All complaints</h3><p className="muted">Status changes follow OPEN → IN_PROGRESS → CLOSED.</p></div><div className="filters"><div className="search-box"><Search size={16}/><input placeholder="Search complaints..." value={query} onChange={e=>setQuery(e.target.value)}/></div><select value={filter} onChange={e=>setFilter(e.target.value)}><option value="ALL">All statuses</option><option value="OPEN">Open</option><option value="IN_PROGRESS">In progress</option><option value="CLOSED">Closed</option></select></div></div>
      {loading?<div className="empty">Loading complaints...</div>:visible.length===0?<div className="empty">No matching complaints.</div>:<div className="table-wrap"><table><thead><tr><th>Reference</th><th>Complaint</th><th>Created</th><th>Status</th><th>Update</th><th>History</th></tr></thead><tbody>{visible.map(c=><tr key={c.id}><td className="ref">{c.complaintNumber}</td><td><b>{c.title}</b><div className="table-sub">{c.description}</div><div className="table-sub">User ID: {c.userId}</div></td><td>{c.createdAt?new Date(c.createdAt).toLocaleDateString():'—'}</td><td><StatusBadge status={c.status}/></td><td>{c.status==='OPEN'?<button className="small-btn" disabled={busyId===c.id} onClick={()=>update(c,'IN_PROGRESS')}>Start work</button>:c.status==='IN_PROGRESS'?<button className="small-btn close-btn" disabled={busyId===c.id} onClick={()=>update(c,'CLOSED')}>Close complaint</button>:<span className="muted">Completed</span>}</td><td><button className="text-btn" onClick={()=>viewLogs(c)}>View logs</button></td></tr>)}</tbody></table></div>}
    </section>
    {logs&&<div className="modal-backdrop"><div className="modal wide-modal"><div className="panel-heading"><div><h3>Audit history</h3><p className="muted">{logs.complaint.complaintNumber} · {logs.complaint.title}</p></div><button className="icon-btn" onClick={()=>setLogs(null)}>×</button></div>{logs.items.length===0?<div className="empty">No audit events found.</div>:<div className="log-list">{logs.items.map((l,i)=><div className="log-row" key={l.id||i}><b>{l.action}</b><span>{l.details||l.description||''}</span><small>{l.createdAt?new Date(l.createdAt).toLocaleString():''}</small></div>)}</div>}</div></div>}
  </Layout>
}
function Stat({icon,label,value}){return <div className="stat-card"><div className="stat-icon">{icon}</div><div><div className="stat-value">{value}</div><div className="stat-label">{label}</div></div></div>}
