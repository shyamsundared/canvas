
'use client'
import { useDraw } from "@/hooks/useDraw";
import { drawLine } from "@/utils/drawLine";


import { useEffect, useState } from "react";
import { ChromePicker, Color } from "react-color";
import { io } from "socket.io-client";
const socket =io('http://localhost:3001')
type DrawLineProps={
  prevPoint :Point | null,
  currentPoint : Point,
  color:string
}
export default function Home() {
  const [color,setcolor]=useState<string>('#000')

  const {canvasRef,onmouseDown,clear}=useDraw(createLine)
  useEffect(()=>{
    const ctx =canvasRef.current?.getContext("2d")
    socket.emit('client-ready')
    socket.on('get-canvas-state',()=>{
      if(!canvasRef.current?.toDataURL())return
      socket.emit('canvas-state',canvasRef.current.toDataURL())
    })
    socket.on('canvas-state-from-server',(state :string)=>{
      const Img =new Image()
      Img.src=state
      Img.onload=()=>{
        ctx?.drawImage(Img,0,0)
      }
    })
    socket.on('draw-line',({prevPoint,currentPoint,color}:DrawLineProps)=> {
      if (!ctx) return
      drawLine({ctx,prevPoint,currentPoint,color})
    })
    socket.on('clear',clear)
    return ()=>{
      socket.off('draw-line')
      socket.off('clear')
      socket.off('get-canvas-state')
      socket.off('canvas-state-from-server')
    }
  },[canvasRef])
  function createLine({ctx,prevPoint,currentPoint}: Draw){
   
    socket.emit('draw-line',({color,prevPoint,currentPoint}))
    drawLine({ctx,prevPoint,currentPoint,color})
  }
  return (<div className=" w-screen h-screen bg-white flex justify-center item-center ">
    <div className='flex flex-col gap-10 pr-10'>
    <ChromePicker color={color} onChange={(e)=>setcolor(e.hex)}/>
      
    <button type='button' className="p-2 rounded-md border border-black" onClick={()=>socket.emit('clear')}>
      clear
    </button>
    </div>
    <canvas onMouseDown ={onmouseDown} ref={canvasRef}   width={750} height={750} className="border border-black rounded "/>
   
    </div>
  );
}
