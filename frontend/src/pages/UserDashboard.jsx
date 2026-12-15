import { useEffect, useState } from 'react'
import { Plus, RefreshCw, MessageSquare, FileText, Clock3, CheckCircle2 } from 'lucide-react'
import Layout from '../components/Layout'
import StatusBadge from '../components/StatusBadge'
import api, { messageFromError } from '../api'

export default function UserDashboard() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [feedbackFor, setFeedbackFor] = useState(null)
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)

  const load = async () => {
    setLoading(true); setError('')
    try { const { data } = await api.get('/complaints/my'); setItems(data) }
    catch (e) { setError(messageFromError(e)) } finally { setLoading(false) }
  }
  useEffect(() => { load() }, [])
  const createComplaint = async (e) => {
    e.preventDefault(); setBusy(true); setNotice(''); setError('')
    try { await api.post('/complaints', { title, description }); setTitle(''); setDescription(''); setShowForm(false); setNotice('Your complaint has been submitted.'); await load() }
    catch (e) { setError(messageFromError(e)) } finally { setBusy(false) }
  }
  const submitFeedback = async (e) => {
    e.preventDefault(); if (!feedbackFor) return
    setBusy(true); setError('')
    try { await api.post(`/feedback/complaints/${feedbackFor.id}`, { rating: Number(rating), comment }); setNotice('Thank you. Your feedback has been submitted.'); setFeedbackFor(null); setComment(''); await load() }
    catch (e) { setError(messageFromError(e)) } finally { setBusy(false) }
  }
  const closed = items.filter(x=>x.status==='CLOSED').length
  const inProgress = items.filter(x=>x.status==='IN_PROGRESS').length
  return <Layout><div className="welcome-row"><div><div className="eyebrow">OVERVIEW</div><h1>Your complaints</h1><p className="muted">Raise an issue and follow every update until it is resolved.</p></div><button className="primary-btn" onClick={()=>setShowForm(v=>!v)}><Plus size={18}/> New complaint</button></div>
    {notice && <div className="alert success">{notice}</div>}{error && <div className="alert error">{error}</div>}
    <div className="stats-grid"><Stat icon={<FileText/>} label="Total complaints" value={items.length}/><Stat icon={<Clock3/>} label="In progress" value={inProgress}/><Stat icon={<CheckCircle2/>} label="Resolved" value={closed}/></div>
    {showForm && <section className="panel form-panel"><div className="panel-heading"><div><h3>Submit a complaint</h3><p className="muted">Describe the issue so our support team can help.</p></div><button className="text-btn" onClick={()=>setShowForm(false)}>Cancel</button></div><form onSubmit={createComplaint} className="stack-form"><label>Complaint title<input value={title} onChange={e=>setTitle(e.target.value)} minLength="4" maxLength="120" placeholder="Briefly describe your issue" required/></label><label>Description<textarea value={description} onChange={e=>setDescription(e.target.value)} minLength="10" maxLength="5000" rows="4" placeholder="Provide details about the issue..." required/></label><button className="primary-btn" disabled={busy}>{busy?'Submitting...':'Submit complaint'}</button></form></section>}
    <section className="panel"><div className="panel-heading"><div><h3>Complaint history</h3><p className="muted">Your submitted complaints and their latest status.</p></div><button className="icon-btn" onClick={load} title="Refresh"><RefreshCw size={17}/></button></div>
      {loading ? <div className="empty">Loading complaints...</div> : items.length===0 ? <div className="empty"><MessageSquare size={28}/><b>No complaints yet</b><span>Your submitted complaints will appear here.</span></div> : <div className="table-wrap"><table><thead><tr><th>Reference</th><th>Complaint</th><th>Submitted</th><th>Status</th><th>Action</th></tr></thead><tbody>{items.map(c=><tr key={c.id}><td className="ref">{c.complaintNumber}</td><td><b>{c.title}</b><div className="table-sub">{c.description}</div></td><td>{c.createdAt ? new Date(c.createdAt).toLocaleDateString() : '—'}</td><td><StatusBadge status={c.status}/></td><td>{c.status==='CLOSED' ? <button className="small-btn" onClick={()=>setFeedbackFor(c)}>Give feedback</button> : <span className="muted">—</span>}</td></tr>)}</tbody></table></div>}
    </section>
    {feedbackFor && <div className="modal-backdrop"><div className="modal"><div className="panel-heading"><div><h3>Share your feedback</h3><p className="muted">{feedbackFor.complaintNumber} · {feedbackFor.title}</p></div><button className="icon-btn" onClick={()=>setFeedbackFor(null)}>×</button></div><form onSubmit={submitFeedback} className="stack-form"><label>Rating<select value={rating} onChange={e=>setRating(e.target.value)}>{[5,4,3,2,1].map(n=><option value={n} key={n}>{n} / 5</option>)}</select></label><label>Comment<textarea rows="3" maxLength="1000" value={comment} onChange={e=>setComment(e.target.value)} placeholder="Tell us about your experience"/></label><button className="primary-btn" disabled={busy}>{busy?'Submitting...':'Submit feedback'}</button></form></div></div>}
  </Layout>
}
function Stat({icon,label,value}) { return <div className="stat-card"><div className="stat-icon">{icon}</div><div><div className="stat-value">{value}</div><div className="stat-label">{label}</div></div></div> }
