'use client'

import { useState } from 'react'
import { joinWaitlist } from '@/app/actions'
import styles from '@/app/page.module.css'

export default function WaitlistForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('loading')
    
    const formData = new FormData(e.currentTarget)
    const result = await joinWaitlist(formData)

    if (result?.error) {
      setStatus('error')
      setMessage(result.error)
    } else {
      setStatus('success')
      setMessage(result?.message || "YOU'RE ON THE LIST.")
    }
  }

  if (status === 'success') {
    return (
      <div className={styles.heroForm} style={{ padding: '1.2rem', textAlign: 'center', border: '2px dashed var(--accent-red)' }}>
        <h3 style={{ color: 'var(--accent-red)', margin: 0, fontFamily: 'var(--font-display)', letterSpacing: '0.05em' }}>
          {message}
        </h3>
      </div>
    )
  }

  return (
    <form className={styles.heroForm} onSubmit={handleSubmit}>
      <input 
        type="email" 
        name="email"
        placeholder="DROP YOUR EMAIL" 
        className={styles.heroInput} 
        required 
        disabled={status === 'loading'}
      />
      <button 
        type="submit" 
        className="btn"
        disabled={status === 'loading'}
        style={status === 'loading' ? { opacity: 0.7, cursor: 'not-allowed' } : {}}
      >
        {status === 'loading' ? 'COMMITTING...' : "Let's Fail & build together"}
      </button>
      {status === 'error' && (
        <p style={{ color: 'var(--accent-red)', marginTop: '0.5rem', textAlign: 'center', fontWeight: 'bold' }}>
          {message}
        </p>
      )}
    </form>
  )
}
