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

    function beginDraw(event){
        contextRef.current.beginPath()
        contextRef.current.moveTo(event.nativeEvent.offsetX, event.nativeEvent.offsetY)
        setIsPressed(true)
    }

    function updateDraw(event){
        if(!isPressed) return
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
        {/* ref https://www.youtube.com/watch?v=yOjJy0L7Rt8 */}
      <div className="color">
        <ChromePicker color={color} onChange={(event)=> setColor(event.hex)} />
      </div>

      <canvas 
      ref={canvasRef} 
      className='canvas' 
      height={700} 
      width={600}
      onMouseDown={beginDraw}
      onMouseMove={updateDraw}
      onMouseUp={endDraw}
      > </canvas>


    </div>


  )
}

export default Canvas
