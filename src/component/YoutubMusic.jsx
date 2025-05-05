import React, {  useState } from 'react';
import axios from 'axios';

const YOUTUBE_API_KEY = 'AIzaSyA2EoNSwSOmroH7Gm5nddrftcIR-Vic5B4'



function YoutubMusic() {
    const [videos, setVideos] = useState([])
    const [index, setIndex] = useState(null)
    const [query, setQuery] = useState('')

    function handleSearchChange(event){
        setQuery(event.target.value)

    }


    async function searchYoutube (event){
        event.preventDefault()
        const response = await axios.get('https://www.googleapis.com/youtube/v3/search', {
            params: {
    
                maxResults: 30,
                type: 'video',
                part: 'snippet',
                q: query,
                key: YOUTUBE_API_KEY,
    
                
            }
        })
        //ref https://www.youtube.com/watch?v=EAyo3_zJj5c
        setVideos(response.data.items)
    
    }



  





    return (
        <div className="youtube-container">
            <div className="search-section">
                <form onSubmit={searchYoutube} className='searchForm'>
                    <input className='search' onChange={handleSearchChange} type='text' value={query} placeholder="Search YouTube..."></input>
                    <button type='submit' className='searchBtn'>Search</button>
                </form>

                <div className='searchResult'>
                    <h3>Search Results:</h3>
                    {/*https://www.youtube.com/watch?v=EAyo3_zJj5c*/}
                    {videos.map((video) => (
                        <div className='videos' key={video.id.videoId} onClick={() => setIndex(video.id.videoId)}> 
                            <img className='videosImg' src={video.snippet.thumbnails.medium.url} alt={video.snippet.title}></img>
                            <p className='videosTitle'>{video.snippet.title}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="player-section">
                {/*https://www.youtube.com/watch?v=EAyo3_zJj5c*/}
                {index && (
                    <div className='iframeContainer'>
                        <iframe 
                            id="player"  
                            type="text/html" 
                            src={`https://www.youtube.com/embed/${index}?autoplay=1&enablejsapi=1`}
                            title="YouTube video player"
                            allow="autoplay; encrypted-media"
                            allowFullScreen
                        ></iframe>
                    </div>  
                )}
            </div>
        </div>
    )
}

export default YoutubMusic