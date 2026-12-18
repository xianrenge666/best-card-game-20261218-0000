import {at,end,ink,oval,shape,gleam,paper} from './ink.js'

// Each fish is drawn inside the same little 120-unit porthole.
export const palettes = [
  ['#ff574c','#ff9972','#bb2042','#581635'],
  ['#ffcd23','#ffef77','#ee6a19','#71302b'],
  ['#c083ff','#f2b9ff','#7c43d7','#372279'],
  ['#37e5cf','#aaffda','#048ea7','#084665']
]
export function pip(s,x,y,size,line=ink,w=2.7,fill=palettes[s][0]){
  at(x,y,size/32)
  shape([
    'M0 -16 Q7 -7 15 14 L0 8 -15 14 Q-8 -8 0 -16Z',
    'M-3 -16 H13 L3 -3 H13 L-9 17 -4 4 H-14Z',
    'M-16 0 Q-8 -21 13 -9 Q2 -10 0 -4 Q10 -8 16 0 Q8 21 -13 9 Q-2 10 0 4 Q-10 8 -16 0Z',
    'M0 -16 L5 -6 16 -5 8 3 10 15 0 9 -10 15 -8 3 -16 -5 -5 -6Z'
  ][s],fill,line,w)
  end()
}
function eye(x,y,r,angry=false) {
  oval(x,y,r,r,paper,ink,3)
  oval(x+2,y+1,r*.55,r*.66,ink)
  oval(x+4,y-2,r*.18,r*.18,'white')
  if(angry) shape(`M${x-r*1.5} ${y-r} l${r*2.7} ${r} q${-r*1.2} ${-r*1.35} ${-r*2.7} ${-r}Z`,ink)
}
function tail(a,b) {
  shape('M-24 3 Q-40 -16 -55 -11 L-49 5 -56 23 Q-40 27 -24 3Z',a)
  shape('M-46 -4 L-32 4 -47 15 -42 5Z',b,null)
}
function minnow([a,b,d]) {
  tail(a,b)
  shape('M-20 -6 Q-14 -37 -31 -38 Q-1 -45 10 -11 M-16 12 Q-26 31 -12 41 L13 23',d)
  shape('M-36 4 Q-9 -37 28 -21 Q45 -13 47 3 L55 10 43 14 Q8 43 -36 4Z',a)
  shape('M-27 10 Q7 19 43 5 L48 10 Q20 33 -27 10',paper,null)
  shape('M-7 2 Q-14 -8 -30 -10 Q-31 9 -10 13',b)
  eye(20,-5,16)
  shape('M32 12 Q41 16 46 10',null,ink,2)
}
function shrimp([a,b,d]) {
  shape('M23 -14 Q-4 -65 -52 -30 M30 -12 Q12 -57 47 -42 M-6 11 l10 19 M5 12 l10 14 M17 10 l9 12',null,ink,3)
  shape('M-38 8 Q-21 17 0 2 L-2 27 -16 23 -26 33 -45 21Z',b)
  shape('M44 -9 L57 -8 Q49 14 13 14 L-14 0 Q-32 -3 -32 18 Q-54 16 -43 -8 Q-33 -34 5 -24 Q35 -31 44 -9Z',a)
  shape('M-30 -21 Q-37 -12 -25 1 M-12 -25 Q-24 -10 -9 3 M6 -24 Q-9 -5 7 11',null,ink,3)
  shape('M-38 6 Q-38 -12 -22 -15 L-6 -20 21 -19 12 -12 -22 -7Z',b,null)
  eye(28,-11,13)
  shape('M14 18 Q7 41 41 30 L51 19 36 20 46 9 Q25 4 14 18Z',d)
}
function puffer([a,b,d]) {
  tail(d,a)
  for(let i=0;i<12;i++){
    at(0,0,1,i*Math.PI/6)
    shape('M-9 -30 L0 -49 9 -30Z',b)
    end()
  }
  oval(0,0,38,37,a,ink,3)
  shape('M-35 8 Q-2 -2 37 6 Q29 33 0 35 Q-29 34 -35 8Z',paper,null)
  for(const [x,y] of [[-22,-15],[-9,-23],[3,-27],[-6,-7],[-25,-2],[-5,18],[-19,14]])
    oval(x,y,3.5,3.5,d)
  eye(18,-10,14)
  oval(37,8,9,7,b,ink,3)
  oval(38,8,3,3,ink)
  shape('M-8 3 Q-35 -9 -32 12 Q-24 19 -9 8',b)
}
function jelly([a,b,d]) {
  for(let i=-2;i<=2;i++){
    at(i*15,0,1,i*.09)
    for (const [w,color] of [[11,ink],[6,i%2?a:b]])
      shape(`M0 -5 C22 18 -24 24 2 ${37-(i%2)*9}`,null,color,w)
    end()
  }
  shape('M-47 0 Q-44 -46 -3 -46 Q42 -45 48 -4 Q40 11 27 3 Q12 17 -1 6 Q-17 15 -26 4 Q-40 12 -47 0Z',a)
  shape('M-40 -9 Q-19 -51 20 -35 Q-2 -31 -10 -10Z',b,null)
  shape('M-38 0 Q-34 -11 -23 -4 Q-13 3 -4 -5 Q9 -10 22 -4 Q33 -11 42 -6',null,d,5)
  eye(19,-16,10);eye(-6,-13,9)
  gleam(-22,-26,9)
}
function crab([a,b,d]){
  for(let i of [-1,1]){
    at(0,0,1,0,i)
    shape('M23 8 Q42 -3 51 28 L36 17 30 44 19 23 6 34 11 16',d)
    shape('M31 8 Q61 -1 52 -37 L39 -20 33 -43 Q3 -25 31 8Z',a)
    shape('M31 -33 Q20 -24 30 -8 L35 -20Z',b,null)
    end()
  }
  shape('M-34 4 Q-27 -22 0 -17 Q28 -20 35 4 L27 21 Q0 35 -26 21Z',a)
  shape('M-22 14 Q0 0 22 14 Q0 36 -22 14Z',b,null)
  eye(-12,-9,12,true);eye(14,-9,12,true)
  shape('M-7 9 L2 14 11 8',null)
}
function squid([a,b,d]) {
  shape('M-24 -6 L-44 -30 -11 -32 16 -52 31 -26 52 -10 26 1Z',d)
  shape('M-26 8 Q-25 -33 17 -50 Q42 -21 24 9Z',a)
  shape('M-19 -9 L14 -40 4 -12Z',b,null)
  for(let i of [-1,1]){
    at(0,4,1,0,i)
    shape('M0 0 Q19 -9 29 15 Q33 30 43 15 L39 9 Q55 10 50 25 Q30 44 17 20 Q27 45 6 40 Q18 29 2 20',a)
    oval(35,26,4,3,b)
    end()
  }
  eye(-11,1,13,true);eye(14,-1,13,true)
  shape('M-4 12 L7 12 2 21Z',ink)
}
function saw([a,b,d]) {
  tail(d,a)
  shape('M-21 -13 Q-19 -31 -42 -42 Q2 -49 14 -14 M-8 17 L-20 39 18 20',a)
  shape('M-42 5 Q-6 -35 30 -17 L57 -26 43 -6 55 0 39 9 43 17 Q3 39 -42 5Z',a)
  shape('M-32 10 L20 -1 42 14 Q10 29 -32 10Z',paper,null)
  shape('M10 0 L47 -10 39 8 23 13Z',ink)
  shape('M20 0 L25 7 28 -2 34 5 37 -4 41 1',paper,null)
  eye(4,-7,10,true)
  shape('M-17 -4 L-21 6 M-11 -7 L-15 4 M-25 9 L-37 23 -5 13',null)
}
function rex([a,b,d]){
  tail(d,a)
  shape('M-34 -9 L-41 -34 -24 -26 -17 -44 -1 -30 15 -42 18 -17Z',b)
  shape('M-32 20 Q-50 -17 -6 -30 Q24 -37 49 -17 L30 -2 54 17 Q50 41 -4 33Z',a)
  shape('M-21 20 Q9 14 46 19 Q28 38 -21 20Z',b,null)
  shape('M-8 -1 L46 -18 36 0 47 16 26 15 Q5 15 -8 -1Z',ink)
  shape('M3 -4 L13 6 15 -7 26 4 31 -12 39 -3 42 -15 M15 12 L21 5 27 13 33 3 38 13',paper,null)
  eye(-11,-11,13,true)
  shape('M-13 6 L-40 5 -49 21 -16 17Z',d)
  gleam(-28,-24,6)
}
export function specimen(card,x,y,size) {
  at(x,y,size,-.11)
  ;[minnow,shrimp,puffer,jelly,crab,squid,saw,rex][card.rank-2](palettes[card.suit])
  end()
}
