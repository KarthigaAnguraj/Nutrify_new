import { useState } from 'react'
import { Apple, CheckCircle2, Plus, Save } from 'lucide-react'
import api, { getErrorMessage } from '../api'

const numericFields = [
  ['servingSize', 'Serving size', '100'],
  ['calories', 'Calories (kcal)', ''], ['protein', 'Protein (g)', ''], ['carbs', 'Carbs (g)', ''],
  ['fats', 'Fats (g)', ''], ['fiber', 'Fiber (g)', ''], ['sugar', 'Sugar (g)', ''],
  ['saturatedFat', 'Saturated fat (g)', ''], ['cholesterol', 'Cholesterol (mg)', ''],
  ['sodium', 'Sodium (mg)', ''], ['potassium', 'Potassium (mg)', ''],
  ['vitaminC', 'Vitamin C (mg)', ''], ['calcium', 'Calcium (mg)', ''], ['iron', 'Iron (mg)', '']
]
const initial = { name: '', category: 'Fruits', image: '', servingSize: '100', servingUnit: 'g', calories: '', protein: '', carbs: '', fats: '', fiber: '', sugar: '', saturatedFat: '', cholesterol: '', sodium: '', potassium: '', vitaminC: '', calcium: '', iron: '', foodType: 'Vegetarian' }

export default function AddFood({ onAdded }) {
  const [form, setForm] = useState(initial)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const update = e => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async e => {
    e.preventDefault(); setLoading(true); setMessage(''); setError('')
    try {
      const payload = { ...form }
      numericFields.forEach(([key]) => { payload[key] = Number(form[key]) })
      const { data } = await api.post('/api/foods/addfood', payload)
      setMessage(data.message || 'Food added successfully!')
      setForm(initial)
      onAdded?.()
    } catch (err) {
      setError(getErrorMessage(err))
    } finally { setLoading(false) }
  }

  return (
    <div className="page-content">
      <section className="page-intro"><div><span className="section-kicker">NUTRIFY ADMIN STUDIO</span><h2>Add something nourishing.</h2><p>Grow the food library with accurate nutrition information.</p></div><div className="intro-stamp"><Apple size={27} /><span>ADMIN<br />TOOLS</span></div></section>
      <form className="admin-form-card" onSubmit={submit}>
        <div className="form-card-heading"><div><span className="section-kicker">FOOD DETAILS</span><h3>Tell us about this food</h3></div><span className="admin-badge">ADMIN ACCESS</span></div>
        <div className="admin-fields">
          <div className="wide-field"><label>Food name *</label><input className="plain-input" name="name" value={form.name} onChange={update} minLength="2" placeholder="e.g. Avocado toast" required /></div>
          <div><label>Category *</label><select className="select-input" name="category" value={form.category} onChange={update}>{['Fruits','Vegetables','Grains','Indian Dishes','Protein','Dairy','Nuts'].map(x => <option key={x}>{x}</option>)}</select></div>
          <div><label>Food type *</label><select className="select-input" name="foodType" value={form.foodType} onChange={update}><option>Vegetarian</option><option>Non-Vegetarian</option></select></div>
          <div><label>Serving unit *</label><select className="select-input" name="servingUnit" value={form.servingUnit} onChange={update}>{['g','ml','piece','cup','tbsp'].map(x => <option key={x}>{x}</option>)}</select></div>
          <div className="wide-field"><label>Image URL *</label><input className="plain-input" type="url" name="image" value={form.image} onChange={update} placeholder="https://example.com/food-image.jpg" required /></div>
        </div>
        <div className="nutrition-form-heading"><span className="section-kicker">NUTRITION FACTS</span><p>Enter the nutritional values for one serving. Values are numbers.</p></div>
        <div className="admin-fields nutrition-fields">
          {numericFields.map(([name, label, placeholder]) => <div key={name}><label>{label} *</label><input className="plain-input" type="number" min="0" step="any" name={name} value={form[name]} onChange={update} placeholder={placeholder || '0'} required /></div>)}
        </div>
        {error && <div className="form-error">{error}</div>}
        {message && <div className="form-success"><CheckCircle2 size={17} />{message}</div>}
        <div className="form-submit-row"><span>Double-check values before publishing.</span><button className="primary-button" disabled={loading}>{loading ? 'Saving...' : <>Save food item <Save size={17} /></>}</button></div>
      </form>
    </div>
  )
}
