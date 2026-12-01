import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import NavBar from './components/Navbar'
import { Navigate, Route, Routes } from 'react-router'
import Home from './pages/Home'
import Logs from './pages/Logs'
import NotFound from './pages/NotFound'
import Post from './pages/Post'
import Bananas from './pages/Bananas'
import Dashboard from './pages/Dashboard'
import DashboardHome from './pages/DashboardHome'
import Profile from './pages/Profile'
import Stats from './pages/Stats'
import Signup from './pages/Signup'
import Success from './pages/Success'

function App() {

  return (
    <>
      <NavBar />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/post/:postId" element={<Post />} />
        <Route path="/bananas" element={<Bananas />} />
        <Route path="/logs" element={<Logs />} />
        {/* Exemple de redirection */}
        <Route path="/ancienne-page" element={<Navigate to="/" replace />} />
        <Route path="/category" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />

        <Route path="/signup" element={<Signup />} />
        <Route path="/success" element={<Success />} />

        <Route path="/dashboard" element={<Dashboard />}>
          <Route index element={<DashboardHome />} />
          <Route path="stats" element={<Stats />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>

    </>
  )
}

export default App
