import { useState } from 'react'
import { Apple, ArrowRight, Eye, EyeOff, LockKeyhole, Mail, Sparkles } from 'lucide-react'
import api, { getErrorMessage } from '../api'

export default function Login({ onLogin, onSwitch }) {
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { data } = await api.post('/api/users/login', form)
      if (!data.Token) throw new Error(data.message || 'Login failed. Check your credentials.')
      onLogin(data.Token)
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-visual">
        <div className="auth-brand"><span className="brand-mark"><Apple size={22} fill="currentColor" /></span> Nutrify<span className="brand-dot">.</span></div>
        <div className="visual-content">
          <span className="visual-kicker"><Sparkles size={15} /> YOUR HEALTHIER CHAPTER STARTS HERE</span>
          <h1>Feel good.<br /><em>Eat better.</em><br />Live brighter.</h1>
          <p>A little more mindful. A little more balanced. A whole lot more you.</p>
          <div className="visual-stats"><div><strong>01</strong><span>Track your meals</span></div><div><strong>02</strong><span>Know your nutrients</span></div><div><strong>03</strong><span>Build better habits</span></div></div>
        </div>
        <div className="auth-orbit orbit-one" /><div className="auth-orbit orbit-two" />
        <div className="auth-bottom-note">NOURISH YOUR BODY · NURTURE YOURSELF</div>
      </div>
      <div className="auth-form-side">
        <div className="auth-mobile-brand"><Apple size={20} /> Nutrify<span className="brand-dot">.</span></div>
        <div className="auth-form-wrap">
          <div className="form-welcome">WELCOME BACK <span>✳</span></div>
          <h2>Let's get you<br />feeling your best.</h2>
          <p className="auth-subtitle">Sign in to continue your wellness journey.</p>
          <form onSubmit={submit} className="form-stack">
            <label>Email address</label>
            <div className="input-wrap"><Mail size={18} /><input type="email" name="email" placeholder="you@example.com" value={form.email} onChange={update} required /></div>
            <label>Password</label>
            <div className="input-wrap"><LockKeyhole size={18} /><input type={showPassword ? 'text' : 'password'} name="password" placeholder="Enter your password" value={form.password} onChange={update} required /><button type="button" className="field-action" onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div>
            {error && <div className="form-error">{error}</div>}
            <button className="primary-button auth-submit" disabled={loading}>{loading ? 'Signing you in...' : <>Sign in to Nutrify <ArrowRight size={18} /></>}</button>
          </form>
          <p className="switch-auth">New to Nutrify? <button onClick={onSwitch}>Create an account</button></p>
          <div className="secure-note"><LockKeyhole size={13} /> Your wellness space, safely yours.</div>
        </div>
      </div>
    </div>
  )
}
