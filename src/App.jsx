import React from 'react'
import { Routes, Route, BrowserRouter } from 'react-router'
import Home from './Pages/Home'
import DrawingDetails from './Pages/DrawingDetails'
import DrawingList from './Pages/DrawingList'
import TrackDetails from './Pages/TrackDetails'
import TrackList from './Pages/TrackList'
import NotesList from './Pages/NotesList'
import LoginSignup from './Pages/LoginSignup'
import Navbar from './Pages/NavBar'
import './App.css'

function App() {
  return (
    
    <>

    <BrowserRouter> 
    <Navbar />
     

    <Routes>

     <Route path="/" element={<LoginSignup />} ></Route>
      <Route path="/home" element={<Home />} ></Route>
      <Route path="/drawings" element={<DrawingList />} ></Route>
      <Route path='/drawings/:draw_id' element={<DrawingDetails />}></Route>
      <Route path="/tracks" element={<TrackList />} ></Route>
      <Route path="/notes" element={<NotesList />} ></Route>



    </Routes>
    </BrowserRouter>

    </>
  )
}

export default App