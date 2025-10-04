
import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import Home from './pages/Home'
import Browse from './pages/Browse'
import Library from './pages/Library'
import Upload from './pages/Upload'
import { AuthProvider, useAuth } from './contexts/auth'
import Player from './components/Player'
import AuthModal from './components/AuthModal'
import { AnimatePresence, motion } from 'framer-motion'

function ProtectedRoute({ children }){
  const { user } = useAuth();
  if(!user) return <Navigate to="/" replace />;
  return children;
}

export default function App(){
  return (
    <AuthProvider>
      <div className="app-root">
        <Sidebar />
        <div className="main-area">
          <Topbar />
          <main className="content">
            <AnimatePresence mode="wait" initial={false}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/browse" element={<Browse />} />
                <Route path="/library" element={<Library />} />
                <Route path="/upload" element={
                  <ProtectedRoute>
                    <Upload />
                  </ProtectedRoute>} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </AnimatePresence>
          </main>
        </div>
        <Player />
        <AuthModal />
      </div>
    </AuthProvider>
  )
}
