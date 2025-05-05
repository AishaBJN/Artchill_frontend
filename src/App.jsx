import React from 'react'
import { Routes, Route, BrowserRouter } from 'react-router'
import Home from './Pages/Home'
import DrawingDetails from './Pages/DrawingDetails'
import DrawingList from './Pages/DrawingList'
import TrackDetails from './Pages/TrackDetails'
import TrackList from './Pages/TrackList'
import LoginSignup from './Pages/LoginSignup'
import './App.css'

function App() {
  return (
    
    <>
    <BrowserRouter> 
      <nav className='header'>Artchill</nav>

    <Routes>

     <Route path="/" element={<LoginSignup />} ></Route>
      <Route path="/home" element={<Home />} ></Route>
      <Route path="/drawings" element={<DrawingList />} ></Route>
      <Route path="/tracks" element={<TrackList />} ></Route>



    </Routes>
    </BrowserRouter>

    </>
  )
}

export default App