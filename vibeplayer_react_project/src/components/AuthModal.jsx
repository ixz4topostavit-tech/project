
import React, { useState } from 'react'
import { useAuth } from '../contexts/auth'
import { motion } from 'framer-motion'

export default function AuthModal(){
  const { register, login } = useAuth()
  const [mode, setMode] = useState('login') 
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  function openModal(){ const e = document.getElementById('auth-modal-root'); if(e) e.classList.remove('hidden') }
  function closeModal(){ const e = document.getElementById('auth-modal-root'); if(e) e.classList.add('hidden') }

  async function onSubmit(e){
    e.preventDefault()
    if(mode === 'register'){
      register({ name, email })
      closeModal()
    } else {
      const ok = login({ email })
      if(ok) closeModal()
      else alert('No user found — try register first.')
    }
  }

  // Expose open function to window for Topbar button (simple)
  if(typeof window !== 'undefined') window.openAuthModal = openModal

  return (
    <div id="auth-modal-root" className="auth-modal hidden" onClick={(e)=>{ if(e.target.id==='auth-modal-root') closeModal() }}>
      <motion.div className="auth-card" initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} exit={{y:20, opacity:0}} transition={{type:'spring', damping:20}}>
        <div className="auth-header">
          <h3>{mode === 'login' ? 'Sign in' : 'Create account'}</h3>
          <button className="close" onClick={closeModal}>✕</button>
        </div>
        <form onSubmit={onSubmit} className="auth-form">
          {mode === 'register' && <label className="field"><div className="label">Name</div><input value={name} onChange={e=>setName(e.target.value)} required /></label>}
          <label className="field"><div className="label">Email</div><input value={email} onChange={e=>setEmail(e.target.value)} required type="email" /></label>
          <div className="form-actions">
            <button className="btn primary" type="submit">{mode === 'login' ? 'Sign in' : 'Create account'}</button>
            <button type="button" className="btn ghost" onClick={()=>setMode(mode==='login'?'register':'login')}>{mode==='login'?'Create account':'Have an account? Sign in'}</button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}
