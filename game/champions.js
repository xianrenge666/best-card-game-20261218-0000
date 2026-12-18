import {at,end,c,shape,oval,gleam,dots,ink,coral,gold,paper,mint,wash} from './ink.js'

function teeth(x,y,count,slope,scale=1){
  at(x,y,scale,slope)
  for(let i=0;i<count;i++){
    shape(`M${i*15} -1 l8 ${i%3 ? 14 : 20} 8 -20Z`,paper,ink,2)
  }
  end()
}

function goggles(blink) {
  shape('M-117 -50 L-48 -35 -45 -3 -107 2Z','#44223b',ink,6)
  shape('M-110 -36 L-46 -24',null,coral,7)
  oval(-73,-22,22,22,gold,ink,6)
  oval(-73,-22,10,10,'#dd552f',ink,4)
  oval(-73,-22,4,4,paper)
  oval(-16,-21,51,48,'#cc4526',ink,7,-.2)
  oval(-13,-25,49,45,gold,ink,6,-.2)
  oval(-11,-25,39,36,'#14305b',ink,5,-.2)
  oval(-7,-24,34,31,wash(-50,62,mint,'#1286bb','#353082'),ink,3)
  if (!blink){
    oval(3,-24,21,24,paper,ink,4)
    oval(12,-23,10,17,ink)
    oval(14,-28,4,5,'white')
  }
  shape('M-44 -47 Q-13 -44 27 -26 Q9 -74 -27 -55Z','#1067a5',ink,4)
  shape('M-34 -41 Q-4 -31 29 -27 Q-1 -48 -34 -48Z',ink)
  shape('M-40 -29 L-32 -34 -14 -2 -25 -5Z M-34 -16 L-31 -17 -22 -6Z','#ffffff88',null)
  gleam(-46,-53,13)
}

function finn(t,blink){
  const flap=9*Math.sin(t*4)
  shape(`M-84 28 Q-124 ${23+flap} -175 ${-17+flap} L-163 16 -195 36 Q-138 40 -92 66Z`,coral,ink,6)
  shape('M-97 -26 Q-81 -85 -128 -121 Q-47 -127 -25 -57 L-35 -12Z',mint,ink,7)
  shape('M-96 -33 Q-81 -87 -114 -114 Q-59 -104 -37 -45Z','#0582ac',null)
  shape('M-83 0 Q-144 -4 -146 65 L-111 39 -91 80 -66 35Z','#126ca8',ink,6)
  shape('M-130 46 Q-120 5 -92 19 L-109 25Z',mint,null)
  shape('M-118 21 Q-114 -56 -42 -75 Q26 -97 90 -59 Q154 -50 147 -30 Q143 -17 117 -8 L86 6 119 24 Q113 68 47 86 Q-56 110 -118 21Z',
    wash(-78,164,'#79ffea','#00b6c2','#14539c','#422972'),ink,7)
  shape('M-77 -58 Q2 -98 87 -55 Q55 -60 23 -56 Q-31 -44 -77 -58 M55 -48 Q98 -64 135 -38 Q97 -47 55 -48',mint,null)
  shape('M-56 39 Q-7 4 47 -13 Q91 -31 140 -28 Q125 -10 78 1 L115 25 Q95 75 23 84 Q-19 83 -56 39Z',paper,null)
  shape('M-17 39 Q28 44 110 17 L94 44 42 64 30 83 Q-14 80 -17 39Z','#86d7dd',null)
  shape('M-3 14 Q48 9 122 -13 L100 15 116 27 Q43 65 4 32Z',ink,ink,5)
  shape('M21 36 Q43 20 81 36 Q56 48 21 36Z',coral,null)
  teeth(6,13,8,-.205,.94)
  shape('M39 47 L49 34 60 43 66 30 77 39 85 25 91 34 103 14 110 27',paper,ink,2)
  shape('M108 -35 Q121 -42 124 -34 L115 -30Z',ink)
  dots(48,-44,6,3,6,'#006397')
  shape('M-97 -4 l-2 25 M-87 -1 l-2 28 M-77 2 l-1 27',null,ink,5)
  shape('M-121 21 Q-76 52 -44 45 Q-26 72 17 87 L-7 106 Q-84 106 -121 62Z','#bd274b',ink,6)
  shape('M-122 18 Q-90 40 -33 37 L-44 52 Q-46 66 4 86 Q-42 87 -62 74 L-52 91 Q-97 82 -128 53Z',coral,ink,5)
  shape('M-115 33 Q-90 51 -59 45 M-115 45 L-77 61',null,'#ffab54',6)
  shape('M-61 37 Q-107 78 -107 109 Q-67 113 -20 72Z','#178aba',ink,6)
  shape('M-58 45 L-94 96 -40 64Z',mint,null)
  goggles(blink)
}
function baron(t,blink){
  const glow=1+Math.sin(t*4)*.11
  shape('M-81 10 Q-130 -52 -161 -48 L-141 -1 -167 44 -100 42Z',coral,ink,6)
  shape('M-91 10 L-144 -30 -126 1 -146 27Z','#9c2045',null)
  shape('M-73 -28 L-127 -79 -66 -67 -73 -104 -15 -78 20 -99 27 -48Z','#d8264f',ink,6)
  shape('M-116 -2 Q-111 -53 -57 -64 Q15 -100 97 -43 Q130 -28 108 -4 L84 11 127 24 Q136 78 50 87 Q-93 116 -116 -2Z',
    wash(-74,174,'#ffb047',coral,'#d52550','#692157'),ink,7)
  shape('M-91 -42 Q-10 -94 72 -49 L3 -44Z','#ff9668',null)
  dots(-93,-29,7,8,8,'#98204d')
  shape('M-31 12 Q27 -26 100 -39 L121 -22 98 -2 106 22 132 31 Q67 89 -9 52Z',ink,ink,4)
  shape('M-20 27 Q2 23 47 45 L23 56 -11 50Z','#e5325b',null)
  teeth(-19,9,7,-.38,1.35)
  shape('M-3 49 L11 33 24 51 30 30 50 48 52 21 69 40 75 9 93 32 105 2 114 29',paper,ink,3)
  shape('M-42 23 Q16 64 107 29 Q127 14 136 32 Q117 80 14 85 L22 73 -21 67Z','#ff8c59',ink,6)
  shape('M-7 61 Q48 77 122 41 Q66 84 -7 61Z',paper,null)
  shape('M-51 4 Q-108 30 -110 86 L-74 69 -69 96 -18 45Z','#9a1846',ink,6)
  shape('M-52 16 L-92 62 -70 50 -63 74 -37 33Z',coral,null)
  oval(-15,-24,39,35,'#92214a',ink,5)
  oval(-10,-27,32,29,blink?ink:gold,ink,5)
  if(!blink){
    oval(1,-26,12,21,ink)
    oval(4,-30,4,4,paper)
  }
  shape('M-68 -59 Q-24 -56 26 -33 Q-14 -87 -68 -59Z','#f34b4d',ink,6)
  shape('M25 -35 Q-14 -32 -57 -53 L-38 -37 -59 -32 -38 -21Z',ink)
  shape('M21 -62 Q47 -167 124 -106 L134 -85',null,ink,12)
  shape('M21 -62 Q47 -167 124 -106 L134 -85',null,'#ff9366',5)
  at(132,-77,glow)
  oval(0,0,35,35,'#ffb72233')
  oval(0,0,23,23,'#ffdb493a')
  oval(0,0,16,16,gold,ink,4)
  gleam(0,0,15,'white')
  end()
  at(-34,-74,1,-.31)
  shape('M-43 4 L-55 -48 -24 -22 0 -59 23 -22 51 -50 40 4Z',gold,ink,6)
  shape('M-33 -14 L31 -14 30 1 -32 1Z','#f7892d',null)
  for(let i=-1;i<=1;i++) oval(i*53,i?-47:-58,7,7,gold,ink,4)
  shape('M0 -31 L12 -15 0 0 -12 -15Z',mint,ink,4)
  gleam(-31,-8,10)
  end()
  oval(-92,22,11,16,null,gold,6)
}
export function champion(enemy,x,y,size,t,tilt=0,bruise=0,ko=false){
  const blink=(t+(enemy?2:0))%5.3<.14
  at(x,y+4*Math.sin(t*2+enemy),size,tilt,enemy?-1:1)
  if(bruise){c.shadowColor=enemy?'#ff4d67':'#39fcd4';c.shadowBlur=12}
  ;(enemy?baron:finn)(t,blink)
  if(ko){
    at(-10,-22)
    oval(0,0,26,26,ink)
    shape('M-13 -13 L13 13 M13 -13 L-13 13',null,paper,8)
    end()
    for(let i=0;i<3;i++){
      const f=t*3+i*Math.PI*2/3
      gleam(12+Math.sin(f)*100,-133+Math.cos(f)*16,15,gold)
    }
  }
  end()
}
