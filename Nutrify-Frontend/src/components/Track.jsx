import { useEffect, useMemo, useState } from 'react'
import { CalendarDays, ClipboardList, Flame, Search, Utensils, RefreshCw } from 'lucide-react'
import api, { getErrorMessage } from '../api'

const toLocalISO = date => {
  const d = new Date(date)
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
}

export default function Track({ foods, user }) {
  const [date, setDate] = useState(toLocalISO(new Date()))
  const [entries, setEntries] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showAll, setShowAll] = useState(false)

  const loadEntries = async () => {
    if (!user?.id) return
    setLoading(true); setError('')
    try {
      const { data } = await api.get(showAll ? `/api/tracks/mytrack/${user.id}` : `/api/tracks/mytrack/${user.id}/${date}`)
      setEntries(Array.isArray(data) ? data : [])
    } catch (err) {
      setError(getErrorMessage(err))
      setEntries([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadEntries() }, [date, user?.id, showAll])

  const totalCalories = useMemo(() => entries.reduce((sum, entry) => {
    const food = entry.foodId && typeof entry.foodId === 'object' ? entry.foodId : foods.find(f => f._id === entry.foodId)
    return sum + (Number(food?.calories || 0) * Number(entry.quantity || 0))
  }, 0), [entries, foods])

  return (
    <div className="page-content">
      <section className="page-intro track-intro"><div><span className="section-kicker">YOUR DAILY FOOD JOURNAL</span><h2>Every bite tells a story.</h2><p>Look back at your meals and celebrate the care you're giving yourself.</p></div><div className="intro-stamp"><ClipboardList size={27} /><span>DAILY<br />JOURNAL</span></div></section>
      <div className="diary-summary">
        <div className="diary-summary-icon"><Flame size={23} /></div><div><span>CALORIES LOGGED</span><strong>{loading ? '—' : Math.round(totalCalories)} <small>kcal</small></strong><p>Based on the food entries for your selected date</p></div>
        <div className="diary-date"><label htmlFor="track-date"><CalendarDays size={16} /> SELECT DATE</label><input id="track-date" type="date" value={date} onChange={e => setDate(e.target.value)} /></div>
      </div>
      {error && <div className="form-error">{error}</div>}
      <div className="section-heading section-heading-spaced"><div><span className="section-kicker">YOUR MEALS</span><h2>{showAll ? 'All diary entries' : 'Diary entries'}</h2></div><div className="track-actions"><button className={`refresh-button ${showAll ? 'mode-active' : ''}`} onClick={() => setShowAll(!showAll)}>{showAll ? 'Selected date' : 'All entries'}</button><button className="refresh-button" onClick={loadEntries}><RefreshCw size={15} /> Refresh</button></div></div>
      {loading ? <div className="empty-state">Loading your diary...</div> : entries.length ? <div className="diary-list">
        {entries.map((entry, index) => {
          const food = entry.foodId && typeof entry.foodId === 'object' ? entry.foodId : foods.find(f => f._id === entry.foodId)
          const calories = (food?.calories || 0) * Number(entry.quantity || 0)
          return <article className="diary-entry" key={entry._id || index}>
            <div className="diary-entry-icon"><Utensils size={20} /></div><div className="diary-entry-main"><h3>{food?.name || 'Food item'}</h3><span>{food?.category || 'Meal'} · {entry.quantity} serving(s)</span></div>
            <div className="diary-entry-calories"><strong>{Math.round(calories)}</strong><span>kcal</span></div>
          </article>
        })}
      </div> : <div className="empty-state diary-empty"><div className="empty-illustration">🥑</div><strong>A fresh page for today.</strong><span>No meals logged on this date yet. Head to the food library and add your first meal.</span></div>}
      <p className="track-tip">✳ &nbsp;A gentle reminder: progress is built one meal at a time.</p>
    </div>
  )
}
