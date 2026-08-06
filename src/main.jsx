import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './index.css'

// Temporary placeholders. Each gets swapped for its real page component as
// those files land: Home (Day 14), AddPlace (Day 15), PlaceDetail (Day 16).
function Placeholder({ title }) {
  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col items-center justify-center gap-4 font-body">
      <h1 className="font-display text-3xl">{title}</h1>
      <p className="font-hand text-2xl text-sepia">the scrapbook is coming together…</p>
      <nav className="flex gap-4 font-display text-sm underline">
        <Link to="/">Home</Link>
        <Link to="/add">Add a place</Link>
        <Link to="/place/1">A place</Link>
      </nav>
    </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Placeholder title="Explum" />} />
        <Route path="/add" element={<Placeholder title="Add a place" />} />
        <Route path="/place/:id" element={<Placeholder title="Place detail" />} />
        <Route path="*" element={<Placeholder title="Lost the trail…" />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
)
