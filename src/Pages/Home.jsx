import React, { useState } from 'react'
import Canvas from '../component/canvas'
import YoutubMusic from '../component/youtubMusic'
import Notes from '../component/Notes'
import TrackPlayer from '../component/TrackPlayer'

function Home() {
  const [playerChoise, setPlayerChoise] = useState(null)

  function handleYoutube(){
    setPlayerChoise(<YoutubMusic />)
  }

  function handleMp3(){
    setPlayerChoise(<TrackPlayer />)

  }

  return (
    <div className='homeContainer'>

      <Canvas />

      <div className='btnsContainer'>
        <button className='chooseYoutube' onClick={handleYoutube}>youtube</button>
        <button className='chooseMp3' onClick={handleMp3}>MP3</button>
      </div>
      <div className='playerChoiseContainer' >{playerChoise}</div>

      <Notes />
      
      
      

    </div>
  )
}

export default Home