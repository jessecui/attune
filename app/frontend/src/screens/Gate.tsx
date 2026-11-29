import { useState, type FormEvent } from 'react'
import { Logo } from '../components/Logo'
import { api } from '../api'

/** The access prompt, shown as a dialog over the start screen: it asks for the creator's name. */
export function Gate({ onDone }: { onDone: () => void }) {
  const [password, setPassword] = useState(''), [error, setError] = useState(''), [busy, setBusy] = useState(false)
  const submit = async (e: FormEvent) => {
    e.preventDefault(); setBusy(true); setError('')
    try { await api.login(password); onDone() } catch (err) { setError((err as Error).message) } finally { setBusy(false) }
  }
  return (
    <div className="fixed inset-0 z-10 grid place-items-center p-4" style={{ background: 'rgba(17,24,39,0.45)' }}>
      <form onSubmit={submit} role="dialog" aria-modal="true" aria-labelledby="gate-title" className="w-full max-w-md rounded-lg border border-gray-200 bg-surface p-6 shadow-xl">
        <div className="flex items-center gap-2">
          <Logo />
          <h1 id="gate-title" className="text-lg font-semibold text-gray-900">Attune</h1>
        </div>
        {/* Spacing, field and button follow the same prompt in MentorML and PhiloSearch */}
        <p className="mt-4 text-gray-500">An app that trains an AI model tuned to your communication style</p>
        <label htmlFor="password" className="mt-4 block font-medium text-gray-900">To continue, enter the name of this project's creator.</label>
        <input id="password" type="text" autoFocus autoComplete="off" placeholder="Full name" value={password}
          onChange={(e) => setPassword(e.target.value)} aria-invalid={!!error} aria-describedby={error ? 'gate-error' : undefined}
          // 16px on phones: iOS Safari zooms the page when a field with smaller text is focused
          className="mt-2 h-10 w-full rounded-md border border-gray-300 bg-surface px-3 text-base sm:text-sm focus:border-teal-600 focus:ring-2 focus:ring-teal-600/30 focus-visible:outline-none!" />
        {error && <p id="gate-error" role="alert" className="mt-2 text-red-700">{error}</p>}
        <button disabled={busy || !password}
          className="mt-4 flex h-10 w-full cursor-pointer items-center justify-center rounded-md bg-teal-700 text-sm font-medium text-white hover:bg-teal-600 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-500">
          {busy ? 'Checking' : 'Continue'}
        </button>
      </form>
    </div>
  )
}
