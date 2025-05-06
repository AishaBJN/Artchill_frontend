import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import axios from 'axios';

function DrawingDetails() {
  const { draw_id } = useParams();
  const navigate = useNavigate(); // ✅ ADD THIS LINE
  const [drawing, setDrawing] = useState(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  async function deleteDrawing() {
    try {
      const response = await axios.delete(`http://localhost:8000/drawings/${draw_id}/`);
      if (response.status === 204) {
        navigate('/drawings');
      }
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    const fetchDrawing = async () => {
      try {
        const response = await axios.get(`http://localhost:8000/drawings/${draw_id}/`);
        setDrawing(response.data);
      } catch (err) {
        setError('Failed to load drawing');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDrawing();
  }, [draw_id]);

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div className='drawingIdContainer'>
      <h1 className='drawingIdTitle'>{drawing.title}</h1>
      <p className='createdAt'><strong>Created at:</strong> {new Date(drawing.create_at).toLocaleString()}</p>
      <img 
        src={drawing.image_data} 
        alt={drawing.title} 
        className='drawingImg'
      />
      <button className='deleteDrawId' onClick={deleteDrawing}>Delete</button>
    </div>
  );
}

export default DrawingDetails;
