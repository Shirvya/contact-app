import React, { useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Nav from './components/Nav'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './components/Home'
import View from './components/View'
import Insert from './components/Insert'
import Card from './components/Card'
import Update from './components/Update'
import Edit from './components/Edit'
import Delete from './components/Delete'
import DeleteData from './components/DeleteData'
import Login from './components/Login'
import Logout from './components/Logout'


function App() {
  const [user, setUser] = useState(() => localStorage.getItem('contactAppUser'))

  const login = (email) => {
    localStorage.setItem('contactAppUser', email)
    setUser(email)
  }

  const logout = () => {
    localStorage.removeItem('contactAppUser')
    setUser(null)
  }

  const protectedPage = (page) => user ? page : <Navigate to="/login" replace />

  return (
    
    <>
      <Header />
      <div className="row">
        {user && <Nav />}
        <div className={user ? 'main' : 'main auth-main'}>
          <Routes>
            <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login onLogin={login} />} />
            <Route path="/logout" element={user ? <Logout onLogout={logout} /> : <Navigate to="/login" replace />} />
            <Route path="/" element={protectedPage(<Home />)} />
            <Route path="/insert" element={protectedPage(<Insert />)} />
            <Route path="/view" element={protectedPage(<View />)} />
            <Route path="/Card/:id" element={protectedPage(<Card />)} />
            <Route path="/update" element={protectedPage(<Update />)} />
            <Route path="/edit/:id" element={protectedPage(<Edit />)} />
            <Route path="/delete" element={protectedPage(<Delete />)} />
            <Route path="/deletedata/:id" element={protectedPage(<DeleteData />)} />
          </Routes>
        </div>
      </div>
      <Footer />
    </>
  )
}
export default App
