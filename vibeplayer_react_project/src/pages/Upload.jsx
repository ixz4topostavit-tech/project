
import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'

export default function Upload(){
  const inputRef = useRef()
  const [log, setLog] = useState([])

  async function uploadFiles(files){
    for(const f of files){
      const fd = new FormData()
      fd.append('track', f)
      fd.append('title', f.name.replace(/\.[^/.]+$/, ""))
      try{
        const res = await fetch('/api/upload', { method: 'POST', body: fd })
        if(res.ok){
          setLog(l => [...l, 'Uploaded ' + f.name])
        } else {
          setLog(l => [...l, 'Failed ' + f.name])
        }
      }catch(e){
        setLog(l => [...l, 'Error ' + f.name])
      }
    }
  }

  function onFiles(e){
    const files = Array.from(e.target.files).filter(f=>f.type.startsWith('audio/'))
    if(files.length) uploadFiles(files)
  }

  function onDrop(e){
    e.preventDefault()
    const files = Array.from(e.dataTransfer.files).filter(f=>f.type.startsWith('audio/'))
    if(files.length) uploadFiles(files)
  }

  return (
    <motion.div className="page upload" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
      <h2>Upload</h2>
      <div className="dropzone" onDrop={onDrop} onDragOver={(e)=>e.preventDefault()}>
        <input ref={inputRef} type="file" multiple hidden onChange={onFiles} accept="audio/*" />
        <button className="btn" onClick={()=>inputRef.current.click()}>Select files</button>
        <div className="muted">or drag & drop audio files here</div>
      </div>
      <div className="log">
        {log.map((l,i)=>(<div key={i}>{l}</div>))}
      </div>
    </motion.div>
  )
}
