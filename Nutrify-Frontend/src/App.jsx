import { useEffect, useMemo, useState } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import {
  Activity, Apple, BarChart3, CalendarDays, ChefHat, CircleHelp,
  ClipboardList, Flame, HeartPulse, LayoutDashboard, LogOut, Plus,
  Search, Settings, ShieldCheck, Sparkles, Utensils, Users
} from 'lucide-react'
import api, { getErrorMessage } from './api'
import Login from './components/Login'
import Register from './components/Register'
import Dashboard from './components/Dashboard'
import Foods from './components/Foods'
import Track from './components/Track'
import AddFood from './components/AddFood'

function readToken(token) {
  try {
    const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    const data = JSON.parse(decodeURIComponent(atob(payload).split('').map(c =>
      '%' + c.charCodeAt(0).toString(16).padStart(2, '0')).join('')))
    if (data.exp && data.exp * 1000 < Date.now()) return null // expired token
    return data
  } catch {
    return null
  }
}

function AuthPage({ onLogin }) {
  const [mode, setMode] = useState('login')
  return mode === 'login'
    ? <Login onLogin={onLogin} onSwitch={() => setMode('register')} />
    : <Register onSwitch={() => setMode('login')} />
}

function ProtectedApp({ token, user, onLogout }) {
  const location = useLocation()
  const navigate = useNavigate()
  const [foods, setFoods] = useState([])
  const [loadingFoods, setLoadingFoods] = useState(true)
  const [notice, setNotice] = useState('')

  const navItems = [
    { label: 'Overview', path: '/', icon: LayoutDashboard },
    { label: 'Food library', path: '/foods', icon: Apple },
    { label: 'My food diary', path: '/track', icon: ClipboardList },
    ...(user?.role === 'admin' ? [{ label: 'Add food', path: '/add-food', icon: Plus }] : [])
  ]

  const loadFoods = async () => {
    try {
      setLoadingFoods(true)
      const response = await api.get('/api/foods/foods')
      setFoods(Array.isArray(response.data) ? response.data : [])
    } catch (error) {
      setNotice(getErrorMessage(error))
    } finally {
      setLoadingFoods(false)
    }
  }

  useEffect(() => { loadFoods() }, [])

  const pageTitle = navItems.find(item => item.path === location.pathname)?.label || 'Your wellness space'

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button className="brand" onClick={() => navigate('/')} aria-label="Nutrify home">
          <span className="brand-mark"><Apple size={21} fill="currentColor" /></span>
          <span>Nutrify<span className="brand-dot">.</span><small>WELLNESS, MADE SIMPLE</small></span>
        </button>

        <div className="side-label">WORKSPACE</div>
        <nav className="side-nav">
          {navItems.map(({ label, path, icon: Icon }) => (
            <button key={path} className={`nav-link ${location.pathname === path ? 'active' : ''}`}
              onClick={() => navigate(path)}>
              <Icon size={18} strokeWidth={1.9} /><span>{label}</span>
              {location.pathname === path && <span className="nav-indicator" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-promo">
          <div className="promo-icon"><Sparkles size={19} /></div>
          <strong>Small steps,<br />big changes.</strong>
          <p>Consistency is your superpower. Keep showing up.</p>
          <div className="promo-leaves">✳</div>
        </div>

        <div className="sidebar-bottom">
          <div className="profile-mini">
            <div className="avatar">{user?.name?.charAt(0)?.toUpperCase() || 'N'}</div>
            <div className="profile-copy"><strong>{user?.name || 'Nutrify member'}</strong><span>{user?.role || 'user'}</span></div>
            <button className="icon-button logout-button" onClick={onLogout} title="Log out"><LogOut size={17} /></button>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div>
            <div className="eyebrow">YOUR PERSONAL NUTRITION SPACE</div>
            <h1>{pageTitle}</h1>
          </div>
          <div className="topbar-right">
            <div className="today-pill"><CalendarDays size={16} /> {new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}</div>
            <div className="top-avatar">{user?.name?.charAt(0)?.toUpperCase() || 'N'}</div>
          </div>
        </header>

        {notice && <div className="notice notice-error"><CircleHelp size={17} />{notice}<button onClick={() => setNotice('')}>×</button></div>}

        <Routes>
          <Route path="/" element={<Dashboard user={user} foods={foods} loading={loadingFoods} onRefresh={loadFoods} />} />
          <Route path="/foods" element={<Foods foods={foods} loading={loadingFoods} onRefresh={loadFoods} user={user} />} />
          <Route path="/track" element={<Track foods={foods} user={user} />} />
          <Route path="/add-food" element={user?.role === 'admin'
            ? <AddFood onAdded={loadFoods} />
            : <Navigate to="/" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <footer className="footer"><span>© {new Date().getFullYear()} Nutrify</span><span>Made for healthier everyday choices <HeartPulse size={13} /></span></footer>
      </main>
    </div>
  )
}

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('nutrify_token'))
  const [user, setUser] = useState(() => token ? readToken(token) : null)

  const handleLogin = (newToken) => {
    localStorage.setItem('nutrify_token', newToken)
    setToken(newToken)
    setUser(readToken(newToken))
  }

  const handleLogout = () => {
    localStorage.removeItem('nutrify_token')
    setToken(null)
    setUser(null)
  }

  if (!token || !user) return <AuthPage onLogin={handleLogin} />
  return <ProtectedApp token={token} user={user} onLogout={handleLogout} />
}
