import React from 'react'
import { Routes, Route, BrowserRouter } from 'react-router'
import Home from './Pages/Home'
import DrawingDetails from './Pages/DrawingDetails'
import DrawingList from './Pages/DrawingList'
import NotesList from './Pages/NotesList'
import Navbar from './Pages/NavBar'
import Welcome from './Pages/Welcome'
import './App.css'

function App() {
  return (
    
    <>

    <BrowserRouter> 
    <Navbar />
     

    <Routes>

      <Route path="/" element={<Welcome />} ></Route>
      <Route path="/home" element={<Home />} ></Route>
      <Route path="/drawings" element={<DrawingList />} ></Route>
      <Route path='/drawings/:draw_id' element={<DrawingDetails />}></Route>
      <Route path="/notes" element={<NotesList />} ></Route>



    </Routes>
    </BrowserRouter>

    </>
  )
}

export default App