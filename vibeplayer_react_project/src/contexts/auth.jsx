
import React, { createContext, useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const AuthContext = createContext()

export function AuthProvider({ children }){
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  useEffect(()=>{
    const raw = localStorage.getItem('vibe_user')
    if(raw) setUser(JSON.parse(raw))
  },[])

  function register({ name, email }){
    const u = { name, email }
    localStorage.setItem('vibe_user', JSON.stringify(u))
    setUser(u)
    navigate('/')
  }

  function login({ email }){
    const raw = localStorage.getItem('vibe_user')
    if(!raw) return false
    const u = JSON.parse(raw)
    if(u.email === email){
      setUser(u)
      navigate('/')
      return true
    }
    return false
  }

  function logout(){
    localStorage.removeItem('vibe_user')
    setUser(null)
    navigate('/')
  }

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(){ return useContext(AuthContext) }
