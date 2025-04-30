import { useRef, useEffect, useState } from 'react'
import React from 'react'

function Canvas() {

    //ref https://www.turing.com/kb/canvas-components-in-react
    const canvasRef = useRef(null)

    //ref 
    // https://www.youtube.com/watch?v=5tgdFtcy1bk
    const contextRef = useRef(null)
    const [isPressed, setIsPressed] = useState(false)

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
        

        if (!canvas) return;

        const ctx = canvas.getContext('2d')
        ctx.fillStyle = 'white'
        ctx.fillRect(0, 0, 50, 50 )
        ctx.lineCap = 'round'
        ctx.strokeStyle = 'black'
        contextRef.current = ctx 
    },[])






    return (
    <div >  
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
