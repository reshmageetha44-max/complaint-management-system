import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, LifeBuoy, ShieldCheck } from 'lucide-react'
import { useAuth } from '../auth'
import { messageFromError } from '../api'

export default function AuthPage({ mode }) {
  const isRegister = mode === 'register'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const { login, register } = useAuth()
  const navigate = useNavigate()
  const submit = async (e) => {
    e.preventDefault(); setError(''); setBusy(true)
    try {
      const user = isRegister ? await register(name, email, password) : await login(email, password)
      navigate(user.role === 'SUPPORT' ? '/support' : '/dashboard')
    } catch (err) { setError(messageFromError(err)) } finally { setBusy(false) }
  }
  return <div className="auth-page">
    <section className="auth-art"><div className="art-brand"><LifeBuoy/> Resolve<span>.</span></div><div className="art-content"><div className="art-tag">A BETTER WAY TO GET HELP</div><h1>Every issue<br/>deserves a<br/><em>resolution.</em></h1><p>Raise a concern, follow its progress, and stay informed at every step.</p><div className="art-points"><span><ShieldCheck size={17}/> Secure access</span><span><ShieldCheck size={17}/> Transparent tracking</span></div></div><div className="art-footer">COMPLAINT MANAGEMENT SYSTEM · FSD-15</div></section>
    <section className="auth-form-side"><div className="auth-card"><div className="mobile-brand"><LifeBuoy/> Resolve.</div><div className="form-kicker">{isRegister ? 'CREATE YOUR ACCOUNT' : 'WELCOME BACK'}</div><h2>{isRegister ? 'Get started' : 'Sign in to Resolve'}</h2><p className="muted">{isRegister ? 'Create an account to submit and track complaints.' : 'Enter your details to access your workspace.'}</p>
      <form onSubmit={submit}>
        {isRegister && <label>Full name<input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" minLength="2" maxLength="80" required/></label>}
        <label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required/></label>
        <label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 8 characters" minLength="8" required/></label>
        {error && <div className="alert error">{error}</div>}
        <button className="primary-btn full" disabled={busy}>{busy ? 'Please wait...' : isRegister ? 'Create account' : 'Sign in'} <ArrowRight size={17}/></button>
      </form>
      <div className="auth-switch">{isRegister ? 'Already have an account?' : "Don't have an account?"} <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Sign in' : 'Create account'}</Link></div>
      <div className="auth-note">Support accounts are provisioned by an administrator.</div>
    </div></section>
  </div>
}
