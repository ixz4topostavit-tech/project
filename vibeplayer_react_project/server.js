
const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 3000;
const UPLOAD_DIR = path.join(__dirname, 'uploads');

if(!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname.replace(/[^a-zA-Z0-9. _-]/g, ''))
});
const upload = multer({ storage });

const distDir = path.join(__dirname, 'dist');
if(fs.existsSync(distDir)){
  app.use(express.static(distDir));
} else {
  app.use(express.static(path.join(__dirname, 'public')));
}

app.post('/api/upload', upload.single('track'), (req, res) => {
  if(!req.file) return res.status(400).json({ error: 'No file uploaded' });
  const title = req.body.title || req.file.originalname;
  const artist = req.body.artist || '';
  const url = '/uploads/' + req.file.filename;
  const dbPath = path.join(__dirname, 'db.json');
  let db = [];
  if(fs.existsSync(dbPath)) db = JSON.parse(fs.readFileSync(dbPath));
  db.push({ title, artist, filename: req.file.filename, url });
  fs.writeFileSync(dbPath, JSON.stringify(db, null,2));
  res.json({ ok:true, url });
});

app.get('/api/tracks', (req, res) => {
  const dbPath = path.join(__dirname, 'db.json');
  if(!fs.existsSync(dbPath)) return res.json([]);
  const db = JSON.parse(fs.readFileSync(dbPath));
  res.json(db.map(t => ({ ...t, url: t.url })));
});

app.use('/uploads', express.static(UPLOAD_DIR));

app.get('*', (req,res)=>{
  if(fs.existsSync(path.join(distDir, 'index.html'))){
    res.sendFile(path.join(distDir, 'index.html'));
  } else {
    res.sendFile(path.join(__dirname, 'index.html'));
  }
});

app.listen(PORT, ()=> console.log('Server running on port', PORT));
