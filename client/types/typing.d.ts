type Draw= {
    ctx : CanvasRenderingContext2D;
    prevPoint: Point | null ;
    currentPoint :Point;
};
type Point= {
    x: number;
    y:number;
};