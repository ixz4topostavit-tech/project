
import React from 'react'
import { useAuth } from '../contexts/auth'

export default function Topbar(){
  const { user, logout } = useAuth()
  const openAuth = ()=>{
    const e = document.getElementById('auth-modal-root')
    if(e) e.classList.remove('hidden')
  }
  return (
    <header className="topbar">
      <div className="search"><input placeholder="Search music, artists..." /></div>
      <div className="actions">
        {!user && <button className="btn auth-btn" onClick={openAuth}><span className="person">👤</span> Sign In / Register</button>}
        {user && <div className="signed"><span>{user.name}</span> <button className="link" onClick={logout}>Log out</button></div>}
      </div>
    </header>
  )
}
