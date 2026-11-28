import React from 'react'
import { Link, NavLink, Route, Routes } from 'react-router-dom'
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



function App() {
  return (
    <>
      <Header />
      <div className="row">

        <Nav />
        <div className="main">
          <Routes>
            <Route path='/' element={<Home />} ></Route>
            <Route path='/insert' element={<Insert />} ></Route>
            <Route path='/view' element={<View />} ></Route>
            <Route path='/Card/:id' element={<Card />}></Route>
            <Route path='/update' element={<Update />} ></Route>
            <Route path='/edit/:id' element={<Edit />}></Route>
            <Route path='/delete' element={<Delete />} ></Route>
            <Route path='/deletedata/:id' element={<DeleteData />}></Route>
          </Routes>
        </div>
      </div>
      <Footer />
    </>
  )
}
export default App
