type DrawLineProps = Draw &{
    color :string
}

export const drawLine = ({ctx,prevPoint,currentPoint,color}: DrawLineProps)=>{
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