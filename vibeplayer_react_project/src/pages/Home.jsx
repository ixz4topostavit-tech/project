
import React from 'react'
import { motion } from 'framer-motion'

export default function Home(){
  return (
    <motion.div className="page home" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
      <section className="hero">
        <h1>Dark collections. Pure Vibe.</h1>
        <p>Upload music, share with others, and listen anywhere.</p>
      </section>
      <section className="features">
        <div className="card">Create playlists</div>
        <div className="card">Smooth transitions</div>
        <div className="card">Secure uploads</div>
      </section>
    </motion.div>
  )
}
