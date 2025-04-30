import React from 'react'
import { Routes, Route, BrowserRouter } from 'react-router'
import Home from './Pages/Home'
import './App.css'

function App() {
  return (
    
    <BrowserRouter> 
    <header className='header'>Artchill</header>
    <Routes>
      <Route path="/home" element={<Home />} ></Route>



    </Routes>
    </BrowserRouter>
  )
}

export default App