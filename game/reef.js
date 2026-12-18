import {c,at,end,plate,shape,box,oval,wash,gleam,ink} from './ink.js'

function frond(x,y,size,sway,color){
  at(x,y,size,sway)
  shape('M0 0 C-51 -89 29 -112 -17 -182 C58 -135 -17 -77 29 -74 Q10 -84 32 -128 Q28 -56 46 -70 Q65 -110 58 -137 Q87 -111 60 -55 L40 0Z',color,null)
  end()
}
function coralTree(x,y,size,angle,color,depth){
  at(x,y,size,angle)
  shape('M0 0 Q-17 -38 0 -83',null,color,13)
  if(depth>0){
    coralTree(-8,-46,.73,-.8,color,depth-1)
    coralTree(0,-82,.78,.51,color,depth-1)
  }
  end()
}
function scenery(){
  box(0,0,1200,750,0,wash(0,750,'#107891','#114368','#162953','#0b132c'))
  for(let i=0;i<15;i++){
    at(29+i*90,0,1,.42-i*.065)
    shape(`M0 0 H${i%3?28:78} L90 560 -70 560Z`,wash(0,560,'#66fff622','#539fff00'),null)
    end()
  }
  for(let i=0;i<56;i++){
    const x=i*22,y=20*Math.sin(i*7)
    oval(x,y,35,16,'#78ffd122')
  }
  for(let i=0;i<2;i++){
    at(i?1200:0,0,1,0,i?-1:1)
    for(let j=0;j<14;j++){
      at(j*29,154+Math.sin(j*32)*55,1+.4*Math.sin(j*7),-.1)
      shape('M-9 -5 L-3 -2 Q6 -8 12 -1 Q7 6 -3 2 L-9 6Z','#05264773',null)
      end()
    }
    for(let j=0;j<12;j++)frond(j*32,465,1+Math.cos(j*11)*.52,.22*Math.sin(j*7),'#113052')
    coralTree(67,467,1.35,-.05,'#20527a',5)
    coralTree(281,522,1.2,.29,'#1b456e',5)
    for(let y of [342,385,433]){
      shape(`M-10 ${y} Q280 ${y+70} 605 ${y-30}`,null,'#091a38',12)
      shape(`M-10 ${y-2} Q280 ${y+68} 605 ${y-32}`,null,'#446183',4)
    }
    for(let j=0;j<8;j++)frond(j*55-10,598,1.14+.4*Math.sin(j*15),.26*Math.cos(j*5),ink)
    coralTree(14,530,.95,.3,'#67254b',4)
    coralTree(7,537,.76,.1,'#db4058',4)
    end()
  }
  const vignette=c.createRadialGradient(600,300,90,600,300,700)
  vignette.addColorStop(0,'#050f32ae')
  vignette.addColorStop(.72,'#06204700')
  vignette.addColorStop(1,'#000522ac')
  box(0,0,1200,750,0,vignette)
}
let reef
export function ocean(t) {
  reef??=plate(1200,750,scenery)
  c.drawImage(reef,0,0)
  for(let i=0;i<53;i++){
    const x=(i*263)%1200+9*Math.sin(t+i), y=750-((t*(9+i%27)+i*121)%770)
    const r=2+i%7
    oval(x,y,r,r,'#71ebff10','#91f7fc55',1.2)
    oval(x+r*.36,y-r*.42,r*.28,r*.22,'#cfffee77')
    if(i%5===0)gleam(x-15,y+23,4+3*Math.sin(i+t),'#ccfffcbb')
  }
}
