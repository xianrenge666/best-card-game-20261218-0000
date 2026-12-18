export const ink = '#07142b', paper = '#fff6d8', gold = '#ffda47', coral = '#ff615b', mint = '#56f6df'
export let c = document.querySelector('canvas').getContext('2d')

export function plate(w,h,draw) {
  const target=c, canvas=document.createElement('canvas')
  canvas.width=w;canvas.height=h
  c=canvas.getContext('2d')
  c.lineJoin=c.lineCap='round'
  draw()
  c=target
  return canvas
}

export function at(x,y,scale=1,angle=0,mirror=1) {
  c.save()
  c.translate(x,y)
  c.rotate(angle)
  c.scale(scale*mirror,scale)
}
export function end(){c.restore()}

export function paint(path,fill,line,width) {
  if(fill){c.fillStyle=fill;c.fill(path)}
  if(line && width>0){c.lineWidth=width;c.strokeStyle=line;c.stroke(path)}
}
export function shape(d,fill,line=ink,w=3) {
  paint(new Path2D(d),fill,line,w)
}
export function oval(x,y,rx,ry,fill,line=ink,w=0,angle=0) {
  const path=new Path2D()
  path.ellipse(x,y,rx,ry,angle,0,2*Math.PI)
  paint(path,fill,line,w)
}
export function box(x,y,w,h,r,fill,line=ink,weight=0) {
  const path=new Path2D()
  path.roundRect(x,y,w,h,r)
  paint(path,fill,line,weight)
}
export function wash(y,h,...colors) {
  const g=c.createLinearGradient(0,y,0,y+h)
  colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
  return g
}
export function type(text,x,y,size,color=paper,max=1000,style='title',align='center',stroke=0) {
  c.save()
  c.translate(x,y)
  c.font=style==='title'?`${size}px Impact, "Arial Narrow", sans-serif`:`900 ${size}px "Trebuchet MS", Arial, sans-serif`
  c.textAlign=align
  c.textBaseline='middle'
  if(style==='title')c.transform(1,0,-.075,1,0,0)
  if(stroke){c.strokeStyle=ink;c.lineWidth=stroke;c.strokeText(text,0,0,max)}
  c.fillStyle=color
  c.fillText(text,0,0,max)
  c.restore()
}
export function gleam(x,y,s,color=paper) {
  at(x,y,s)
  shape('M0 -1 Q.1 -.1 .78 0 Q.1 .1 0 1 Q-.1 .1 -.78 0 Q-.1 -.1 0 -1',color,null)
  end()
}
export function rays(x,y,n,r,shade) {
  at(x,y)
  for(let i=0;i<n;i++){
    shape(`M0 0 L${r} 0 L${r} ${r*2.1/n}Z`,shade,null)
    c.rotate(Math.PI*2/n)
  }
  end()
}
export function dots(x,y,cols,rows,s,color) {
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++)
    oval(x+s*(i+j%2*.5),y+s*j,s*.43*(1-j/rows),s*.43*(1-j/rows),color)
}
