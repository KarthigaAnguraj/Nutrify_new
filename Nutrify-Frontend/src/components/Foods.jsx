import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal, Apple, Flame, Plus, Leaf, Utensils } from 'lucide-react'
import api, { getErrorMessage } from '../api'

const categories = ['All', 'Fruits', 'Vegetables', 'Grains', 'Indian Dishes', 'Protein', 'Dairy', 'Nuts']
const todayISO = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
const fallback = 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700'

export default function Foods({ foods, loading, onRefresh, user }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [selected, setSelected] = useState(null)
  const [error, setError] = useState('')
  const [searchResults, setSearchResults] = useState(null)
  const [searching, setSearching] = useState(false)
  const [quantity, setQuantity] = useState('1')

  const runSearch = async (e) => {
    e?.preventDefault()
    setError('')
    if (!query.trim()) {
      setSearchResults(null)
      return
    }
    try {
      setSearching(true)
      const { data } = await api.get(`/api/foods/foods/${encodeURIComponent(query.trim())}`)
      setSearchResults(Array.isArray(data) ? data : [])
    } catch (err) {
      setError(getErrorMessage(err))
      setSearchResults([])
    } finally {
      setSearching(false)
    }
  }

  const filtered = useMemo(() => (searchResults ?? foods).filter(food =>
    (category === 'All' || food.category === category) &&
    food.name?.toLowerCase().includes(query.toLowerCase())
  ), [foods, searchResults, category, query])

  const addToTrack = async () => {
    if (!selected || !quantity || Number(quantity) <= 0) return
    try {
      await api.post('/api/tracks/addfoodTrack', {
        foodId: selected._id,
        quantity: String(quantity),
        date: todayISO()
      })
      setSelected(null)
      setError('')
      alert(`${selected.name} added to your food diary!`)
    } catch (err) {
      setError(getErrorMessage(err))
    }
  }

  return (
    <div className="page-content">
      <section className="page-intro"><div><span className="section-kicker">FIND YOUR NEXT FAVOURITE</span><h2>Food that fuels you.</h2><p>Explore what's on the menu and get to know what's on your plate.</p></div><div className="intro-stamp"><Apple size={27} /><span>FRESH<br />CHOICES</span></div></section>
      <form className="food-toolbar" onSubmit={runSearch}>
        <div className="search-box"><Search size={19} /><input value={query} onChange={e => { setQuery(e.target.value); if (!e.target.value) setSearchResults(null) }} placeholder="Search for a food..." /><button className="search-submit" type="submit" aria-label="Search foods"><Search size={17} /></button></div>
        <span className="result-count">{searching ? 'Searching...' : `${filtered.length} items`}</span>
      </form>
      <div className="category-row">{categories.map(item => <button key={item} className={`category-chip ${category === item ? 'selected' : ''}`} onClick={() => setCategory(item)}>{item}</button>)}</div>
      {error && <div className="form-error">{error}</div>}
      {loading ? <div className="empty-state">Loading food options...</div> : filtered.length ? <div className="food-library-grid">
        {filtered.map(food => <article className="library-card" key={food._id}>
          <div className="library-image"><img src={food.image || fallback} alt={food.name} onError={e => { e.currentTarget.src = fallback }} /><span className="image-category">{food.category}</span></div>
          <div className="library-body"><div className="library-title-row"><h3>{food.name}</h3><span className={`food-type-dot ${food.foodType === 'Non-Vegetarian' ? 'nonveg' : ''}`} title={food.foodType} /></div>
            <div className="calorie-line"><Flame size={16} /> <strong>{food.calories ?? '—'}</strong> kcal <span>per serving</span></div>
            <div className="macro-row"><span><b>{food.protein ?? '—'}g</b> Protein</span><span><b>{food.carbs ?? '—'}g</b> Carbs</span><span><b>{food.fats ?? '—'}g</b> Fat</span></div>
            <button className="add-track-button" onClick={() => { setSelected(food); setQuantity('1') }}><Plus size={17} /> Add to my diary</button>
          </div>
        </article>)}
      </div> : <div className="empty-state"><Search size={25} /><strong>No matching foods</strong><span>Try another search or category.</span><button className="outline-button" onClick={() => { setQuery(''); setCategory('All'); setSearchResults(null); setError('') }}>Clear filters</button></div>}

      {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="modal-card" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={() => setSelected(null)}>×</button><span className="section-kicker">ADD TO YOUR DAY</span><h2>{selected.name}</h2><p>How many servings would you like to log?</p>
        <label>Quantity / servings</label><input className="plain-input" type="number" min="0.1" step="0.1" value={quantity} onChange={e => setQuantity(e.target.value)} />
        <div className="modal-nutrition"><span><b>{Math.round((selected.calories || 0) * Number(quantity || 0))}</b> kcal total</span><span>{selected.foodType}</span></div>
        <button className="primary-button full-button" onClick={addToTrack}>Add food to diary <Plus size={17} /></button>
      </div></div>}
    </div>
  )
}
