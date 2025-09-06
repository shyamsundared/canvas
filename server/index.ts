const express=require("express")
const http =require("http")
const app=express()
const server= http.createServer(app)
const  {Server} =require("socket.io")
import type { Socket } from "socket.io";
const io=new Server(server,{
    cors :{
        origin :'*',
    },
})
type Point={ x: number ,
    y:number
}
type DrawLine ={
    prevPoint :Point | null,
    currentPoint :Point,
    color:String
}
io.on('connection',(socket:Socket)=>{
    console.log("connxion")
    socket.on('client-ready',()=>{
        socket.broadcast.emit('get-canvas-state')
    })
    socket.on('canvas-state',(state)=>{
        socket.broadcast.emit('canvas-state-from-server',state)
    })
    socket.on('draw-line',({prevPoint,currentPoint,color}:DrawLine)=>{
        socket.broadcast.emit('draw-line',{prevPoint,currentPoint,color})
    })
    socket.on('clear',()=>io.emit('clear'))
})
server.listen(3001,()=>{
    console.log("dsv sserver is listening")
})