import { useRef, useEffect, useState } from 'react';
import React from 'react';
import { ChromePicker } from 'react-color';
import axios from 'axios';
//ref https://www.youtube.com/watch?v=5tgdFtcy1bk
//https://www.youtube.com/watch?v=yOjJy0L7Rt8
//https://www.youtube.com/watch?v=VHIEhgLS7uE

function Canvas() {
    // Refs
    const canvasRef = useRef(null);
    const contextRef = useRef(null);
    

    // States
    const [isPressed, setIsPressed] = useState(false);
    const [color, setColor] = useState('#000');
    const [brush, setBrush] = useState(true); // Default to brush
    const [pen, setPen] = useState(false);
    const [eraser, setEraser] = useState(false);
    const [size, setSize] = useState(5);
    const [title, setTitle] = useState('');
    const [saveStatus, setSaveStatus] = useState('');
    const [canvases, setCanvases] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    // Initialize canvas
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        // Set white background for entire canvas
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.lineCap = 'round';
        ctx.strokeStyle = color;
        ctx.lineWidth = size;
        contextRef.current = ctx;
    }, []);

    // Fetch existing canvases
    useEffect(() => {
        const fetchCanvases = async () => {
            setIsLoading(true);
            try {
                const response = await axios.get('http://localhost:8000/drawings/');
                setCanvases(response.data);
            } catch (error) {
                console.error('Error fetching canvases:', error);
                setSaveStatus('Error loading saved canvases');
            } finally {
                setIsLoading(false);
            }
        };
        fetchCanvases();
    }, []);

    // Drawing functions
    const handleBrush = () => {
        setBrush(true);
        setPen(false);
        setEraser(false);
        if (contextRef.current) {
            contextRef.current.globalCompositeOperation = 'source-over';
        }
    };

    const handlePen = () => {
        setPen(true);
        setBrush(false);
        setEraser(false);
        contextRef.current.globalCompositeOperation = 'source-over';
    };

    const handleErase = () => {
        setEraser(true);
        setBrush(false);
        setPen(false);
        if (contextRef.current) {
            contextRef.current.globalCompositeOperation = 'destination-out';
        }
    };

    const beginDraw = (event) => {
        if (!brush && !pen && !eraser) return;
        contextRef.current.beginPath();
        contextRef.current.moveTo(
            event.nativeEvent.offsetX,
            event.nativeEvent.offsetY
        );
        setIsPressed(true);
    };

    const updateDraw = (event) => {
        if (!isPressed) return;
        contextRef.current.lineTo(
            event.nativeEvent.offsetX,
            event.nativeEvent.offsetY
        );
        contextRef.current.stroke();
    };

    const endDraw = () => {
        setIsPressed(false);
    };

    // Save canvas to server
    const saveCanvas = async () => {
        if (!canvasRef.current) return;
        
        setIsLoading(true);
        try {
            const imageData = canvasRef.current.toDataURL('image/png');
            const response = await axios.post('http://localhost:8000/drawings/', {
                title: title || 'Untitled',
                image_data: imageData
            });
            
            setCanvases(prev => [...prev, response.data]);
            setSaveStatus('Canvas saved successfully!');
            setTitle('');
            
            // Clear canvas after save
            const ctx = canvasRef.current.getContext('2d');
            ctx.fillStyle = 'white';
            ctx.fillRect(0, 0, canvasRef.current.width, canvasRef.current.height);
        } catch (error) {
            console.error('Save error:', error);
            setSaveStatus('Error saving canvas: ' + (error.response?.data?.message || error.message));
        } finally {
            setIsLoading(false);
        }
    };
    // styled by ai 
    return (
        
        <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto', marginBlockStart: '4cm' }}>
            <div style={{ display: 'flex', gap: '20px' }}>
                <div style={{ flex: 2 }}>
                    <div style={{ 
                        display: 'flex', 
                        gap: '10px', 
                        marginBottom: '10px',
                        alignItems: 'center'
                    }}>
                        <ChromePicker 
                            color={color} 
                            onChange={(color) => {
                                setColor(color.hex);
                                if (contextRef.current) {
                                    contextRef.current.strokeStyle = color.hex;
                                }
                            }} 
                            width="200px"
                        />
                        
                        <button 
                            onClick={handleBrush}
                            style={{ 
                                padding: '5px',
                                background: brush ? '#ddd' : 'transparent',
                                border: '1px solid #ccc'
                            }}
                        >
                            <img 
                                src="https://cdn-icons-png.flaticon.com/512/45/45135.png" 
                                alt="brush" 
                                width="24" 
                            />
                        </button>
                        
                        <button 
                            onClick={handlePen}
                            style={{ 
                                padding: '5px',
                                background: pen ? '#ddd' : 'transparent',
                                border: '1px solid #ccc'
                            }}
                        >
                            <img 
                                src="https://www.svgrepo.com/show/304506/edit-pen.svg" 
                                alt="pen" 
                                width="24" 
                            />
                        </button>
                        
                        <button 
                            onClick={handleErase}
                            style={{ 
                                padding: '5px',
                                background: eraser ? '#ddd' : 'transparent',
                                border: '1px solid #ccc'
                            }}
                        >
                            <img 
                                src="https://static-00.iconduck.com/assets.00/eraser-icon-512x512-6m95qgcg.png" 
                                alt="eraser" 
                                width="24" 
                            />
                        </button>
                        
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                            <span style={{ marginRight: '5px' }}>Size:</span>
                            <input 
                                type="range" 
                                min="1" 
                                max="50" 
                                value={size}
                                onChange={(e) => {
                                    const newSize = parseInt(e.target.value);
                                    setSize(newSize);
                                    if (contextRef.current) {
                                        contextRef.current.lineWidth = newSize;
                                    }
                                }}
                            />
                        </div>
                    </div>
                    
                    <canvas 
                        ref={canvasRef}
                        style={{
                            border: '1px solid #000',
                            backgroundColor: 'white',
                            cursor: 'crosshair'
                        }}
                        width={800}
                        height={600}
                        onMouseDown={beginDraw}
                        onMouseMove={updateDraw}
                        onMouseUp={endDraw}
                        onMouseLeave={endDraw}
                    />
                    
                    <div style={{ marginTop: '10px' }}>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Enter drawing title"
                            style={{ 
                                padding: '8px',
                                width: '300px',
                                marginRight: '10px'
                            }}
                        />
                        <button 
                            onClick={saveCanvas}
                            disabled={isLoading}
                            style={{
                                padding: '8px 16px',
                                background: '#4CAF50',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer'
                            }}
                        >
                            {/* */}
                            {isLoading ? 'Saving...' : 'Save Canvas'}
                        </button>
                        {saveStatus && (
                            <p style={{ 
                                color: saveStatus.includes('Error') ? 'red' : 'green',
                                marginTop: '5px'
                            }}>
                                {saveStatus}
                            </p>
                        )}
                    </div>
                </div>
               
            </div>
        </div>
    );
}

export default Canvas;