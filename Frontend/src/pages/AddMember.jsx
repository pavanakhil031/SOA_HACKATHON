/**
 * AddMember – creates Member and optional Subscription in PostgreSQL
 */
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { membersApi, subscriptionsApi } from '../services/api'

const PLAN_OPTIONS = [
  { value: 'GOLD_YEARLY', label: 'Gold Yearly (1 Year)', months: 12 },
  { value: 'PREMIUM_MONTHLY', label: 'Premium Monthly (1 Month)', months: 1 },
  { value: 'STANDARD_MONTHLY', label: 'Standard Monthly (1 Month)', months: 1 },
  { value: 'BASIC_MONTHLY', label: 'Basic Monthly (1 Month)', months: 1 },
]

function addMonths(dateStr, months) {
  const date = new Date(dateStr || new Date().toISOString().slice(0, 10))
  date.setMonth(date.getMonth() + months)
  return date.toISOString().slice(0, 10)
}

export default function AddMember() {
  const navigate = useNavigate()
  const today = new Date().toISOString().slice(0, 10)
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    contact: '',
    plan: 'GOLD_YEARLY',
    startDate: today,
    expiryDate: addMonths(today, 12),
  })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  function handleChange(e) {
    const { id, value } = e.target
    setForm((prev) => {
      const next = { ...prev, [id]: value }
      if (id === 'plan' || id === 'startDate') {
        const selectedPlan = PLAN_OPTIONS.find((p) => p.value === (id === 'plan' ? value : prev.plan))
        if (selectedPlan) {
          next.expiryDate = addMonths(id === 'startDate' ? value : prev.startDate, selectedPlan.months)
        }
      }
      return next
    })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setError(null)
    try {
      const member = await membersApi.create({
        name: `${form.firstName} ${form.lastName}`.trim(),
        email: form.email.trim(),
        contact: form.contact.trim(),
      })

      if (form.plan && member?.memberId) {
        await subscriptionsApi.create({
          memberId: member.memberId,
          planType: form.plan,
          startDate: form.startDate || today,
          expiryDate: form.expiryDate || addMonths(form.startDate || today, 1),
        })
      }
      navigate('/members')
    } catch (err) {
      setError(err.response?.data?.message ?? 'Failed to create member. Check database constraints and fields.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <PageHeader
        title="Add new member"
        description="Register a new member and subscription directly in PostgreSQL."
      />
      <section className="panel">
        {error && <div className="error-banner" role="alert">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="firstName">First name</label>
              <input id="firstName" placeholder="e.g. Arjun" value={form.firstName} onChange={handleChange} required />
            </div>
            <div className="form-field">
              <label htmlFor="lastName">Last name</label>
              <input id="lastName" placeholder="e.g. Mehta" value={form.lastName} onChange={handleChange} />
            </div>
            <div className="form-field">
              <label htmlFor="email">Email address</label>
              <input id="email" type="email" placeholder="member@email.com" value={form.email} onChange={handleChange} required />
            </div>
            <div className="form-field">
              <label htmlFor="contact">Contact number</label>
              <input id="contact" type="tel" placeholder="9876543210" value={form.contact} onChange={handleChange} required />
            </div>
            <div className="form-field">
              <label htmlFor="plan">Membership plan</label>
              <select id="plan" value={form.plan} onChange={handleChange}>
                <option value="">No initial subscription</option>
                {PLAN_OPTIONS.map((p) => (
                  <option key={p.value} value={p.value}>{p.label}</option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="startDate">Start date</label>
              <input id="startDate" type="date" value={form.startDate} onChange={handleChange} disabled={!form.plan} />
            </div>
            {form.plan && (
              <div className="form-field">
                <label htmlFor="expiryDate">Expiry date</label>
                <input id="expiryDate" type="date" value={form.expiryDate} onChange={handleChange} required />
              </div>
            )}
          </div>
          <div className="form-actions">
            <button className="primary-button" type="submit" disabled={saving}>
              {saving ? 'Saving to database…' : 'Create member'}
            </button>
            <Link className="secondary-button" to="/members">Cancel</Link>
          </div>
        </form>
      </section>
    </>
  )
}
