import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router';

function DrawingList() {
  const [canvases, setCanvases] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDrawings = async () => {
      try {
        const response = await axios.get('http://localhost:8000/drawings/');
        setCanvases(response.data);
      } catch (err) {
        setError('Failed to load drawings');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDrawings();
  }, []);

  return (
    
    <div className='drawingsContainer'>
      
      <h2>Drawing List</h2>

      {isLoading && <p>Loading...</p>} {/*fixed by ai */}
      {error && <p className='drawingError'>{error}</p>}{/*fixed by ai */}

      <div className='listingContainer'>
        {canvases.map(drawing => (
        <div key={drawing.id} className='listbox'>
  <Link to={`/drawings/${drawing.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
    <img 
      src={drawing.image_data} 
      alt={drawing.title} 
      className='drawingimag'
    />
    <h3>{drawing.title}</h3>
  </Link>
</div>
        ))}
      </div>
    </div>
  );
}

export default DrawingList;
