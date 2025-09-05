
import { useEffect, useRef, useState } from "react"

export const useDraw =(onDraw :({ctx,currentPoint,prevPoint} :Draw)=>void)=>{
    const [mouseDown,setmouseDown]=useState(false)
    const canvasRef =useRef<HTMLCanvasElement>(null)
    const prevPoint=useRef<null | Point>(null)
    const onmouseDown =()=>setmouseDown(true)
    const clear=()=>{
        const canvas=canvasRef.current
        if(!canvas) return 
        const ctx= canvas.getContext('2d')
        if(!ctx) return
        ctx.clearRect(0, 0, canvas.width, canvas.height)
    }
    useEffect(()=>{
        const handler = (e : MouseEvent)=>{
            if (!mouseDown)return
            console.log({x: e.clientX,y: e.clientY})
            const currentPoint=computepointincanvas(e)
            const ctx= canvasRef.current?.getContext("2d")
            if (!ctx || !currentPoint)return
            onDraw({ctx,currentPoint,prevPoint :prevPoint.current})
            prevPoint.current=currentPoint

        }
        const computepointincanvas =(e: MouseEvent)=>{
            const canvas= canvasRef.current
            if (!canvas)return
            const rect =canvas.getBoundingClientRect();
            let x = e.clientX-rect.left
            let y = e.clientY-rect.top
            return {x,y}

        }
        const mouseUp=()=>{
            setmouseDown(false)
            prevPoint.current=null
        }
        canvasRef.current?.addEventListener('mousemove', handler)
        window.addEventListener('mouseup',mouseUp)
        return ()=>{canvasRef.current?.removeEventListener('mousemove',handler)
        window.removeEventListener('mouseup',mouseUp)}
    },[onDraw])
    // add event listeners
    
    return {canvasRef,onmouseDown,clear}
}