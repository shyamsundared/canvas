
'use client'
import { useDraw } from "@/hooks/useDraw";


import { useState } from "react";
import { ChromePicker, Color } from "react-color";

export default function Home() {
  const [color,setcolor]=useState<string>('#000')

  const {canvasRef,onmouseDown,clear}=useDraw(drawLine)
  
  function drawLine({ctx,prevPoint,currentPoint}: Draw){
    const {x:currx,y:curry}=currentPoint
    const linecolor=color
    const linewidth =5
    let startPoint =prevPoint ?? currentPoint
    ctx.beginPath()
    ctx.lineWidth=linewidth
    ctx.strokeStyle=color
    ctx.moveTo(startPoint.x,startPoint.y)
    ctx.lineTo(currx,curry)
    ctx.stroke()

    ctx.fillStyle=linecolor
    ctx.beginPath()
    ctx.arc(startPoint.x,startPoint.y,2,0,Math.PI*2)
    ctx.fill()

  }
  return (<div className=" w-screen h-screen bg-white flex justify-center item-center ">
    <div className='flex flex-col gap-10 pr-10'>
    <ChromePicker color={color} onChange={(e)=>setcolor(e.hex)}/>
      
    <button type='button' className="p-2 rounded-md border border-black" onClick={clear}>
      clear
    </button>
    </div>
    <canvas onMouseDown ={onmouseDown} ref={canvasRef}   width={750} height={750} className="border border-black rounded "/>
   
    </div>
  );
}
