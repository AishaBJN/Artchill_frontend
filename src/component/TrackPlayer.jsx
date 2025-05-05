import React, { useEffect, useRef, useState } from 'react';

function TrackPlayer() {
  const [file, setFile] = useState([]);
  const audioRef = useRef(null);
  const [currentSrc, setCurrentSrc] = useState(null);
  const [currentMusic, setCurrentMusic] = useState(null);

  function handleFileChange(event) {
    //https://www.youtube.com/watch?v=pWd6Enu2Pjs
    //fixd by ai
    if (event.target.files) {
      const list = Array.from(event.target.files); 
      setFile(prev => [...prev, ...list]);
    }
  }

  function handlePlay(musicFile, index) {
        //fixd by ai
    if (currentSrc) {

      URL.revokeObjectURL(currentSrc); // Clean up previous URL
    }
    const url = URL.createObjectURL(musicFile);
    setCurrentSrc(url);
    setCurrentMusic(index);
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.play();
      }
    }, 0);
  }

  //https://www.youtube.com/watch?v=M4TTeSVX3HI
  const playNext = () => {
    if (file.length > 0) {
      const nextIndex = (currentMusic + 1) % file.length;
      handlePlay(file[nextIndex], nextIndex);
    }
  };

  const playPrevious = () => {
    if (file.length > 0) {
      const prevIndex = (currentMusic - 1 + file.length) % file.length;
      handlePlay(file[prevIndex], prevIndex);
    }
  };

  //generate by ai 
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleEnded = () => {
      playNext();
    };

    audio.addEventListener('ended', handleEnded);
    return () => {
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentMusic, file]); 

  return (
    <div className='trackContainer'>
      
      <input className='inputFile' type='file' accept='.mp3' multiple onChange={handleFileChange} />
      
      {file.length > 0 && (
        <div> 
          <p>Songs list:</p>
          <ul>
            {file.map((music, idx) => (
              <li key={idx}>
                {music.name}
                <button onClick={() => handlePlay(music, idx)}>
                  Play
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {currentSrc && (
        //https://www.geeksforgeeks.org/html-audio-autoplay-attribute/ 
        <div className="audio-controls">
          <audio 
            ref={audioRef} 
            src={currentSrc} //ai  
            controls 
            onEnded={() => playNext()} //ai 
          />

          <div className="">
            <button onClick={playPrevious}>Previous</button>
            <button onClick={playNext}>Next</button>
          </div>
          {/*generate by ai */}
          <p>Now playing: {file[currentMusic]?.name}</p>
        </div>
      )}
    </div>
  );
}

export default TrackPlayer;