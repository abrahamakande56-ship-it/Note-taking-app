import React from 'react'
import { Routes, Route } from 'react-router-dom'
import HomePage from './Pages/HomePage'
import CreatePage from './Pages/CreatePage'
import NoteDetailPage from './Pages/NoteDetailPage'

import toast from 'react-hot-toast'

const App = () => {
  return (
    <div className="relative min-h-screen w-full">
      <div className="absolute inset-0 -z-10 overflow-hidden bg-black">
        <div
          className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl animate-pulse"
        />

        <div
          className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-green-400/10 blur-3xl animate-pulse"
        />

        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at top, rgba(0,255,157,0.15), transparent 55%)",
          }}
        />
      </div>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create" element={<CreatePage />} />
        <Route path="/note/:id" element={<NoteDetailPage />} />

      </Routes>

    </div>
  )
}

export default App
