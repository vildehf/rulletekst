'use client'

import { useState } from 'react'
import './RegistrationForm.css'

export default function RegistrationForm({ eventId }: { eventId: number }) {
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    const form = new FormData(e.currentTarget)

    try {
      const response = await fetch('/api/registrations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: form.get('name'),
          email: form.get('email'),
          age: Number(form.get('age')),
          event: eventId,
        }),
      })

      if (response.ok) {
        setMessage('Du er nå påmeldt filmkvelden!')
      } else {
        const result = await response.json()

        const errorMessage =
          result.errors?.[0]?.message === 'The following field is invalid: email'
            ? 'Denne e-postadressen er allerede påmeldt filmkvelden.'
            : result.errors?.[0]?.message
        setMessage(errorMessage || 'Påmeldingen kunne ikke gjennomføres.')
      }
    } catch {
      setMessage('Noe gikk galt. Prøv igjen.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="registration-form">
      <h2>Meld deg på filmkvelden</h2>

      <label htmlFor="name">Navn</label>
      <input id="name" name="name" required />

      <label htmlFor="email">E-post</label>
      <input id="email" name="email" type="email" required />

      <label htmlFor="age">Alder</label>
      <input id="age" name="age" type="number" min="0" required />

      <button type="submit" disabled={loading}>
        {loading ? 'Sender...' : 'Meld meg på'}
      </button>

      <p role="status">{message}</p>
    </form>
  )
}
