
import React from 'react'
import { motion } from 'framer-motion'
export default function Browse(){
  return (
    <motion.div className="page browse" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
      <h2>Browse</h2>
      <p>Discover trending music (demo content).</p>
      <div className="grid">
        <div className="tile">Top Charts</div>
        <div className="tile">New Releases</div>
        <div className="tile">Mood</div>
      </div>
    </motion.div>
  )
}
