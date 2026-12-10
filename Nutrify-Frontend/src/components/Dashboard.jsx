import { useEffect, useMemo, useState } from 'react'
import { Activity, ArrowRight, Apple, Flame, Leaf, Plus, Search, Sparkles, Utensils } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import api from '../api'

const fallbackImages = [
  'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700',
  'https://images.unsplash.com/photo-1547592180-85f173990554?w=700',
  'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=700'
]

export default function Dashboard({ user, foods, loading }) {
  const navigate = useNavigate()
  const featured = useMemo(() => foods.slice(0, 3), [foods])
  const [today, setToday] = useState(null)

  // Real numbers for today's diary
  useEffect(() => {
    if (!user?.id) return
    const d = new Date()
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    api.get(`/api/tracks/mytrack/${user.id}/${iso}`)
      .then(({ data }) => setToday(Array.isArray(data) ? data : []))
      .catch(() => setToday(null))
  }, [user?.id])

  const todayCalories = useMemo(() => (today || []).reduce((sum, e) =>
    sum + Number(e.foodId?.calories || 0) * Number(e.quantity || 0), 0), [today])
  return (
    <div className="page-content">
      <section className="hero-banner">
        <div className="hero-copy">
          <div className="hero-tag"><Sparkles size={14} /> A HEALTHIER YOU, EVERY DAY</div>
          <h2>Good food.<br /><em>Good mood.</em></h2>
          <p>Hey {user?.name?.split(' ')[0] || 'there'}, every healthy choice is a little win. Let's make today count.</p>
          <button className="hero-button" onClick={() => navigate('/foods')}>Explore food library <ArrowRight size={17} /></button>
        </div>
        <div className="hero-art">
          <div className="hero-circle"><img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800" alt="Colorful healthy salad" /></div>
          <span className="floating-chip chip-one"><Leaf size={15} /> Eat fresh</span>
          <span className="floating-chip chip-two"><HeartIcon /> Feel great</span>
          <span className="hero-spark">✳</span>
        </div>
        <div className="hero-decoration">N</div>
      </section>

      <div className="section-heading">
        <div><span className="section-kicker">YOUR NUTRITION SNAPSHOT</span><h2>A little overview</h2></div>
        <span className="muted-note">Your wellness journey starts here</span>
      </div>
      <div className="stat-grid">
        <div className="stat-card stat-green"><div className="stat-icon"><Apple size={20} /></div><span className="stat-label">FOOD OPTIONS</span><strong>{loading ? '—' : foods.length}</strong><small>In your food library</small><div className="stat-watermark">✳</div></div>
        <div className="stat-card stat-peach"><div className="stat-icon"><Flame size={20} /></div><span className="stat-label">CALORIES TODAY</span><strong>{today ? Math.round(todayCalories) : '—'}</strong><small>Track your daily intake</small><div className="stat-watermark">◌</div></div>
        <div className="stat-card stat-lilac"><div className="stat-icon"><Activity size={20} /></div><span className="stat-label">ENTRIES TODAY</span><strong>{today ? today.length : '—'}</strong><small>Start logging your meals</small><div className="stat-watermark">⌁</div></div>
        <div className="stat-card stat-yellow"><div className="stat-icon"><Leaf size={20} /></div><span className="stat-label">YOUR FOCUS</span><strong>Balance</strong><small>One meal at a time</small><div className="stat-watermark">✺</div></div>
      </div>

      <div className="section-heading section-heading-spaced">
        <div><span className="section-kicker">DISCOVER SOMETHING DELICIOUS</span><h2>From the food library</h2></div>
        <button className="text-link" onClick={() => navigate('/foods')}>View all <ArrowRight size={16} /></button>
      </div>
      {loading ? <div className="empty-state">Loading your food library...</div> : featured.length ? (
        <div className="food-preview-grid">
          {featured.map((food, i) => <article className="food-preview" key={food._id}>
            <img src={food.image || fallbackImages[i % 3]} alt={food.name} onError={e => { e.currentTarget.src = fallbackImages[i % 3] }} />
            <div className="food-preview-body"><span className="food-category">{food.category || 'NUTRITION'}</span><h3>{food.name}</h3><div className="food-preview-meta"><strong>{food.calories ?? '—'} <small>kcal</small></strong><span>{food.foodType || 'Food'}</span></div></div>
          </article>)}
        </div>
      ) : <div className="empty-state"><Apple size={24} /><strong>Your food library is waiting</strong><span>Food items will appear here once they're added by an admin.</span><button className="outline-button" onClick={() => navigate('/foods')}>Open food library</button></div>}

      <section className="bottom-quote"><div className="quote-leaf">✳</div><div><span> A THOUGHT TO TAKE WITH YOU</span><h3>“Healthy eating is a form of self-respect.”</h3><p>You don't need a perfect day. Just a nourishing next choice.</p></div><button onClick={() => navigate('/track')}><Plus size={18} /> Log a meal</button></section>
    </div>
  )
}
function HeartIcon() { return <span>♡</span> }
