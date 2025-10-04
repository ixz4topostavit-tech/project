
import React from 'react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../contexts/auth'

export default function Sidebar(){
  const { user } = useAuth()
  return (
    <aside className="sidebar">
      <div className="brand">VibePlayer</div>
      <nav className="nav">
        <NavLink to="/" className={({isActive})=>isActive?'nav-link active':'nav-link'} end>Home</NavLink>
        <NavLink to="/browse" className={({isActive})=>isActive?'nav-link active':'nav-link'}>Browse</NavLink>
        <NavLink to="/library" className={({isActive})=>isActive?'nav-link active':'nav-link'}>My Library</NavLink>
        <NavLink to="/upload" className={({isActive})=>isActive?'nav-link active':'nav-link'}>Upload</NavLink>
      </nav>
      <div className="sidebar-bottom">
        {user ? <div className="profile">Signed in as <strong>{user.name}</strong></div> : <div className="profile muted">Not signed in</div>}
      </div>
    </aside>
  )
}
