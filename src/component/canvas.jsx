import { useRef, useEffect, useState } from 'react'
import React from 'react'
import { ChromePicker } from 'react-color'


function Canvas() {

    //ref https://www.turing.com/kb/canvas-components-in-react
    const canvasRef = useRef(null)

    //ref https://www.youtube.com/watch?v=5tgdFtcy1bk
    const contextRef = useRef(null)
    const [isPressed, setIsPressed] = useState(false)
    const [color, setColor] = useState('#000')
    const [brush, setBrush] = useState(false)
    const [pen, setPen ] = useState(false)
    const [eraser, setEraser] = useState(false)
    const [size, setSize] = useState(1)

    
    
    const handleBrush = () => {
        //fixed by open ai
        setBrush(true)
        setPen(false)
        setEraser(false)
        if(contextRef.current){
            contextRef.current.lineCap = 'round'
            contextRef.current.lineWidth = size
            contextRef.current
            contextRef.current.globalCompositeOperation = 'source-over'

        }
    }

    const handlePen = () => {
        //fixed by open ai
        setPen(true)
        setBrush(false)
        setEraser(false)
        if(contextRef.current){
            //fixed by open ai
            contextRef.current.lineCap = 'round'
            contextRef.current.lineWidth = size
            contextRef.current.globalCompositeOperation = 'source-over'




        }
    }

    const handleErase = () => {
        setEraser(true)
        setBrush(false)
        setPen(false)

        if(contextRef.current){
            contextRef.current.lineCap = 'round'
            contextRef.current.lineWidth = size 
            //ref https://www.youtube.com/watch?v=VHIEhgLS7uE
            contextRef.current.globalCompositeOperation = 'destination-out'
        }
    }


    
    function beginDraw(event){
        //fixed by open ai
        if(!brush && !pen && !eraser) return
        contextRef.current.beginPath()
        contextRef.current.moveTo(event.nativeEvent.offsetX, event.nativeEvent.offsetY)
        setIsPressed(true)
    }

    function updateDraw(event){
        if(!isPressed || !brush && !pen && !eraser) return
        contextRef.current.lineTo(event.nativeEvent.offsetX, event.nativeEvent.offsetY)

        contextRef.current.stroke()

    }

    function endDraw(){
      
        setIsPressed(false)


    }

    

    //ref https://www.turing.com/kb/canvas-components-in-react
    useEffect(() => {
        const canvas = canvasRef.current;

        if(contextRef.current){
            contextRef.current.strokeStyle = color
        }

        if (!canvas) return;

        const ctx = canvas.getContext('2d')
        ctx.fillStyle = 'white'
        ctx.fillRect(0, 0, 50, 50 )
        ctx.lineCap = 'round'
        contextRef.current = ctx 

    },[color])








    return (
        
    <div > 
 

      <div className='toolcontainer'>

       {/* ref https://www.youtube.com/watch?v=yOjJy0L7Rt8 */}
      <div className="color">
        <ChromePicker  color={color} onChange={(event)=> setColor(event.hex)} />
      </div>

      <button type='button' className='brush' onClick={handleBrush}> <img src='https://cdn-icons-png.flaticon.com/512/45/45135.png' alt='brush'></img></button>  
      <button type='button' className='pen' onClick={handlePen}> <img src='https://www.svgrepo.com/show/304506/edit-pen.svg' alt='pen'></img></button>
      <button type='button' className='eraser' onClick={handleErase}> <img src='https://static-00.iconduck.com/assets.00/eraser-icon-512x512-6m95qgcg.png' alt='eraser'></img></button>
      <input  className='size' type='range' min= '1' max='50' value={size}
       onChange={(event)=> {const newSize = parseInt(event.target.value);
        setSize(newSize);
         if (contextRef.current) {
            contextRef.current.lineWidth = newSize;}}}></input>
    </div>


      <canvas 
      ref={canvasRef} 
      className='canvas' 
      height={900} 
      width={800}
      onMouseDown={beginDraw}
      onMouseMove={updateDraw}
      onMouseUp={endDraw}
      > </canvas>

      <p className='title' >Drawing Title</p>
      <input className='inputTitle'></input>
      <button className='titleSaveBtn'>Save</button>
    </div>


  )
}

export default Canvas
