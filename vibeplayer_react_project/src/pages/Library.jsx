
import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function Library(){
  const [tracks, setTracks] = useState([])
  useEffect(()=>{
    fetch('/api/tracks').then(r=>r.json()).then(setTracks).catch(()=>setTracks([]))
  },[])

  function playTrack(t){
    localStorage.setItem('vibe_current_src', t.url)
    localStorage.setItem('vibe_current_meta', JSON.stringify(t))
    // trigger audio play via DOM hack: create audio element and play
    const a = new Audio(t.url)
    a.play()
  }

  return (
    <motion.div className="page library" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
      <h2>Library</h2>
      <div className="tracks">
        {tracks.length===0 && <div className="muted">No tracks uploaded yet.</div>}
        {tracks.map((t, i)=>(
          <div className="track" key={i}>
            <div className="left">
              <div className="cover" />
              <div className="meta"><div className="title">{t.title}</div><div className="artist">{t.artist||'Unknown'}</div></div>
            </div>
            <div className="right">
              <button className="btn small" onClick={()=>playTrack(t)}>Play</button>
              <a className="link" href={t.url} download>Download</a>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
