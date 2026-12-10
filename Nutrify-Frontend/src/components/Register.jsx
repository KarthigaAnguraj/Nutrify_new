import { useState } from 'react'
import { Apple, ArrowLeft, ArrowRight, UserRound, Mail, LockKeyhole, Ruler, Weight, CalendarDays } from 'lucide-react'
import api, { getErrorMessage } from '../api'

const initial = { name: '', age: '', email: '', password: '', height: '', weight: '' }

export default function Register({ onSwitch }) {
  const [form, setForm] = useState(initial)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const update = e => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async e => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const payload = { ...form, age: Number(form.age), height: Number(form.height), weight: Number(form.weight), role: 'user' }
      const { data } = await api.post('/api/users/register', payload)
      alert(data.message || 'Account created successfully. Please sign in.')
      onSwitch()
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page register-page">
      <div className="auth-visual">
        <div className="auth-brand"><span className="brand-mark"><Apple size={22} fill="currentColor" /></span> Nutrify<span className="brand-dot">.</span></div>
        <div className="visual-content">
          <span className="visual-kicker">✳ A FRESH START</span>
          <h1>Your journey.<br /><em>Your pace.</em><br />Your wellbeing.</h1>
          <p>Build a healthier relationship with food, one thoughtful choice at a time.</p>
          <div className="quote-card"><span>“</span><p>Take care of your body. It's the only place you have to live.</p><small>— YOUR DAILY REMINDER</small></div>
        </div>
        <div className="auth-orbit orbit-one" /><div className="auth-orbit orbit-two" />
        <div className="auth-bottom-note">NOURISH YOUR BODY · NURTURE YOURSELF</div>
      </div>
      <div className="auth-form-side">
        <div className="auth-mobile-brand"><Apple size={20} /> Nutrify<span className="brand-dot">.</span></div>
        <div className="auth-form-wrap register-wrap">
          <button className="back-link" onClick={onSwitch}><ArrowLeft size={16} /> Back to sign in</button>
          <div className="form-welcome">LET'S BEGIN <span>✳</span></div>
          <h2>Create your<br />wellness account.</h2>
          <p className="auth-subtitle">A few details and you're on your way.</p>
          <form onSubmit={submit} className="form-stack register-form">
            <div className="two-fields">
              <div><label>Full name</label><div className="input-wrap"><UserRound size={17} /><input name="name" placeholder="Your name" value={form.name} onChange={update} minLength="3" required /></div></div>
              <div><label>Age</label><div className="input-wrap"><CalendarDays size={17} /><input type="number" name="age" placeholder="18+" min="16" value={form.age} onChange={update} required /></div></div>
            </div>
            <label>Email address</label><div className="input-wrap"><Mail size={17} /><input type="email" name="email" placeholder="you@example.com" value={form.email} onChange={update} required /></div>
            <label>Password</label><div className="input-wrap"><LockKeyhole size={17} /><input type="password" name="password" placeholder="At least 8 characters" minLength="8" value={form.password} onChange={update} required /></div>
            <div className="two-fields">
              <div><label>Height (cm)</label><div className="input-wrap"><Ruler size={17} /><input type="number" name="height" placeholder="e.g. 165" min="1" value={form.height} onChange={update} required /></div></div>
              <div><label>Weight (kg)</label><div className="input-wrap"><Weight size={17} /><input type="number" name="weight" placeholder="e.g. 60" min="1" value={form.weight} onChange={update} required /></div></div>
            </div>
            {error && <div className="form-error">{error}</div>}
            <button className="primary-button auth-submit" disabled={loading}>{loading ? 'Creating account...' : <>Create account <ArrowRight size={18} /></>}</button>
          </form>
          <div className="secure-note"><LockKeyhole size={13} /> Your details are protected.</div>
        </div>
      </div>
    </div>
  )
}
