
import React, { useEffect, useRef, useState } from 'react'

export default function Player(){
  const audioRef = useRef(new Audio())
  const [current, setCurrent] = useState(null)
  const [playing, setPlaying] = useState(false)

  useEffect(()=>{
    const src = localStorage.getItem('vibe_current_src')
    const meta = localStorage.getItem('vibe_current_meta')
    if(src){
      audioRef.current.src = src
      if(meta) setCurrent(JSON.parse(meta))
    }
    const audio = audioRef.current
    audio.onplay = ()=> setPlaying(true)
    audio.onpause = ()=> setPlaying(false)
    audio.ontimeupdate = ()=>{}
    return ()=>{ audio.pause(); audio.src = '' }
  },[])

  function toggle(){
    if(!audioRef.current.src) return
    if(audioRef.current.paused) audioRef.current.play()
    else audioRef.current.pause()
  }

  return (
    <div className="player">
      <div className="player-left">
        <div className="cover"></div>
        <div className="info">
          <div className="title">{current?current.title:'No track playing'}</div>
          <div className="artist">{current?current.artist:''}</div>
        </div>
      </div>
      <div className="controls">
        <button onClick={toggle}>{playing?'⏸':'▶'}</button>
      </div>
    </div>
  )
}
