import React, { useEffect, useState } from 'react'

export default function Reviews() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ name: '', rating: 5, message: '', location: '' })
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState('')
  const [warning, setWarning] = useState('')

  const API_BASE = import.meta.env.VITE_BACKEND_URL || 'https://ta-01kjdrm2bw6ndz7zdpm31s5afe-8000.wo-ni771pxmbqwar7ofgp48yk3ti.w.modal.host'

  const fetchReviews = async () => {
    try {
      setLoading(true)
      const res = await fetch(`${API_BASE}/reviews`)
      const data = await res.json()
      const list = Array.isArray(data.items) ? data.items : []
      // Sort newest first by created_at if available
      list.sort((a, b) => {
        const at = new Date(a.created_at || 0).getTime()
        const bt = new Date(b.created_at || 0).getTime()
        return bt - at
      })
      setItems(list)
    } catch (e) {
      setError('Unable to load reviews at the moment.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchReviews()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setWarning('')

    if (!form.name || !form.message) {
      setError('Please enter your name and a review message.')
      return
    }

    setSubmitting(true)

    // Optimistic add so it appears immediately
    const optimistic = {
      id: `temp-${Date.now()}`,
      name: form.name,
      rating: Number(form.rating) || 5,
      message: form.message,
      location: form.location || '',
      created_at: new Date().toISOString(),
      _optimistic: true,
    }
    setItems((prev) => [optimistic, ...prev])

    try {
      const res = await fetch(`${API_BASE}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          rating: Number(form.rating) || 5,
          message: form.message,
          location: form.location || undefined,
        }),
      })
      const data = await res.json().catch(() => ({}))

      if (res.ok && (data.status === 'created' || data.id)) {
        setSuccess('Thanks for your review!')
        setForm({ name: '', rating: 5, message: '', location: '' })
        // Refresh list to show the stored review from backend
        fetchReviews()
      } else if (data.status === 'unavailable') {
        setWarning('Review submitted, but database is not connected yet. It won’t persist until the backend database is configured.')
        setSuccess('Thanks for your review!')
        setForm({ name: '', rating: 5, message: '', location: '' })
      } else {
        throw new Error('Failed to submit')
      }
    } catch (e) {
      // Remove optimistic item on failure
      setItems((prev) => prev.filter((x) => !x._optimistic))
      setError('Could not submit your review. Please try again later.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="relative" id="reviews">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center mb-8">
          <h3 className="text-3xl font-bold text-white">Customer Reviews</h3>
          <p className="text-green-200/80">Share your experience with CJ’s Landscaping</p>
        </div>

        {/* Review Form */}
        <div className="rounded-2xl bg-slate-800/60 border border-green-500/20 p-6 mb-8">
          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div>
                <label className="block text-sm text-green-200/80 mb-1">Name</label>
                <input
                  type="text"
                  className="w-full rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-white placeholder:text-green-200/50"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-green-200/80 mb-1">Location (optional)</label>
                <input
                  type="text"
                  className="w-full rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-white placeholder:text-green-200/50"
                  placeholder="e.g., Vernon, NJ"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm text-green-200/80 mb-1">Rating</label>
                <select
                  className="w-full rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-white"
                  value={form.rating}
                  onChange={(e) => setForm({ ...form, rating: e.target.value })}
                >
                  {[5,4,3,2,1].map((r) => (
                    <option key={r} value={r}>{r} Stars</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-sm text-green-200/80 mb-1">Your Review</label>
                <textarea
                  className="w-full h-32 rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-white placeholder:text-green-200/50"
                  placeholder="Write your experience here..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                />
              </div>
              <div className="flex flex-col md:flex-row md:items-center md:justify-end gap-2 md:gap-3">
                {error && <span className="text-red-300 text-sm">{error}</span>}
                {warning && <span className="text-yellow-300 text-sm">{warning}</span>}
                {success && <span className="text-green-300 text-sm">{success}</span>}
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-400 disabled:opacity-60 text-slate-900 font-semibold px-4 py-2 rounded-lg transition"
                >
                  {submitting ? 'Submitting…' : 'Submit Review'}
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Reviews List */}
        {loading ? (
          <p className="text-green-200/80">Loading reviews…</p>
        ) : items.length === 0 ? (
          <p className="text-green-200/80">No reviews yet. Be the first to share your experience!</p>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {items.map((r) => (
              <div key={r.id || r._optimistic} className={`bg-slate-800/60 border ${r._optimistic ? 'border-yellow-400/40' : 'border-green-500/20'} rounded-xl p-6`}>
                <div className="text-yellow-400 mb-3">
                  {'★★★★★'.slice(0, Math.max(1, Math.min(5, Number(r.rating))))}
                </div>
                <p className="text-green-100/90">“{r.message}”</p>
                <p className="mt-3 text-green-300/80 text-sm">— {r.name}{r.location ? `, ${r.location}` : ''}</p>
                {r._optimistic && (
                  <p className="mt-2 text-yellow-300/80 text-xs">Pending save…</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
