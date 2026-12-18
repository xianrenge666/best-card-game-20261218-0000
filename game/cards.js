import {at,end,c,box,shape,type,oval,gleam,dots,ink,gold,paper,mint,coral,rays,wash,plate} from './ink.js'
import {pip,palettes,specimen} from './specimens.js'
import {shoal} from './duel.js'

const prints=new Map()
function print(card){
  const [a,b,d,e]=palettes[card.suit]
  box(-72,-92,144,184,14,ink)
  box(-68,-88,136,176,11,wash(-88,176,b,a,d),a,2)
  box(-63,-83,126,166,9,e,ink,2)
  c.save()
  const path=new Path2D()
  path.roundRect(-61,-81,122,162,8)
  c.clip(path)
  rays(0,13,19,150,'#ffffff10')
  oval(0,11,54,54,wash(-46,110,d,e),a,1)
  dots(-60,45,18,6,7,'#00042e85')
  shape('M-63 -82 H-4 L-29 -27 -63 -18Z',a,ink,3)
  shape('M-63 -82 H-9 L-32 -34 -63 -25Z',b,null)
  type(card.rank,-39,-53,56,ink,43)
  pip(card.suit,37,-54,40,ink,2)
  gleam(14,-36,5,b)
  gleam(51,38,6,b)
  gleam(-47,-8,6,b)
  specimen(card,0,12,1.04)
  shape('M-62 52 L-37 60 37 60 62 52 V87 H-62Z',ink,null)
  type(shoal[card.rank-2].toUpperCase(),0,71,19,b,103)
  c.restore()
}

function face(card){
  if(!prints.has(card.id)){
    // Rasterize the intricate suit plate once at double resolution.
    prints.set(card.id,plate(288,368,()=>{
      at(144,184,2)
      print(card)
      end()
    }))
  }
  c.drawImage(prints.get(card.id),-72,-92,144,184)
}

export function sash(text,y,color,w=148,size=24){
  shape(`M${-w/2} ${y-17} h${w} l-6 17 6 17 h${-w} l6 -17Z`,color,ink,4)
  type(text,0,y+1,size,ink,w-16)
}
export function cardFace(card,x,y,scale=1,angle=0,highlight=null){
  at(x,y,scale,angle)
  box(-70,-84,144,185,14,'#000920aa')
  if(highlight){
    c.shadowBlur=15;c.shadowColor=highlight
    box(-76,-96,152,192,16,highlight)
    c.shadowBlur=0
  }
  face(card)
  if(card.hot){
    at(4,-79,1,-.06)
    box(-18,-14,36,27,6,gold,ink,3)
    type('+2',0,0,22,ink)
    end()
  }
  end()
}

export function tableCard(card,x,y,bite,total,bonus,side,angle=0,scale=1,active=false){
  at(x,y,scale,angle)
  const color=bite?coral:mint
  if(card){
    cardFace(card,0,0,1,0,active?gold:null)
    sash(`${bite?'BITE':'BAIT'}  ${total}`,69,color,155,29)
    if(bonus){
      const lower=(side>0)===bite
      at(side*(lower?108:79),lower?-43:-11,1,side*.05)
      box(-51,-17,102,34,6,ink,gold,2)
      type(bonus,0,1,20,gold,94)
      end()
    }
  }else{
    box(-70,-90,140,180,15,'#04152caf')
    c.setLineDash([7,6])
    box(-68,-88,136,176,14,null,active?gold:'#78a4b8',3)
    c.setLineDash([])
    type(bite?'1':'2',0,-21,42,active?gold:'#98bfcc')
    type(bite?'BITE':'BAIT',0,18,31,color)
    type(bite?'Attack':'Block',0,46,19,paper,120,'body')
  }
  end()
}
