import {at,end,type,box,rays,gleam,ink,paper,coral,mint,gold} from './ink.js'
import {cardFace} from './cards.js'
import {champion} from './champions.js'
import {limit} from './duel.js'

function headline(label,y,size,color,width){
  type(label,600,y+10,size,ink,width,'title','center',19)
  type(label,600,y,size,color,width,'title','center',14)
}
export function title(game,t,button) {
  const fierce=game.fierce
  rays(600,360,28,980,'#66ffef0b')
  at(0,20,1,-.038)
  headline('CHOMPSWAP',111,160,gold,1040)
  end()
  champion(false,222,358,1.41,t,-.1)
  champion(true,978,366,1.38,t,.12)
  for(let i=-1;i<2;i++){
    const card=[{rank:6,suit:3},{rank:9,suit:0},{rank:5,suit:2}][i+1]
    card.id=4*(card.rank-2)+card.suit
    cardFace(card,600+123*i,333+33*Math.abs(i)+5*Math.sin(t*2+i),1.16,i*.31)
  }
  type('YOUR BEST BLOCK IS HIS NEXT BITE.',600,532,41,paper,1050,'title','center',8)
  button('mode',237,621,290,74,fierce?'HARD  •  26 HP':'REEF  •  20 HP',coral,30)
  button('deal',600,620,375,97,'DEAL IN   ↵',gold,51)
  button('help',964,621,290,74,'HOW TO PLAY',mint,31)
  type(`D   Difficulty                 ${game.code?'Deal #'+game.code:'Type a deal # or Enter for random'}                 H   Rules`,600,705,19,paper,1000,'body')
}
export function guide(game,button){
  box(0,0,1200,750,0,'#03091adc')
  box(100,42,1000,662,28,'#0a1c36','#54afbc',4)
  type('REEF RULES',600,101,52,gold)
  const rules=[
    ['1 • BITE','Baron locks his pair first. Pick your attack (1–5).'],
    ['2 • BAIT','Pick another card to block. Both hits land together.'],
    ['SUIT +4','Same suit on your pair? Add 4 to your Bite.'],
    ['TWINS +3','Equal ranks? Add 3 to both Bite and Bait.'],
    ['LURE +3','Bait matches the attacking suit? Block 3 more.'],
    ['SWAP','Trade baits. Each gets +2 as a Bite for one round.'],
    ['MAX BITE','Best attack with that bait next round, including your draw.'],
    ['WIN',`At zero life or after round ${limit}, higher life wins (even below 0).`]
  ]
  rules.forEach(([a,b],i)=>{
    type(a,156,170+i*49,26,i%2?mint:coral,180,'title','left')
    type(b,353,170+i*49,23,paper,697,'body','left')
  })
  type('S  Switch roles     Z  Undo     Enter  Clash     M  Sound     Esc  Back',600,571,22,gold,880,'body')
  if(game.state)button('home',342,640,312,65,'LEAVE MATCH',coral,26)
  button('help',game.state?830:600,640,312,65,'GOT IT',mint,29)
}
export function finish(game,t,button){
  const {you,foe,result,seed,round}=game.state
  const won=result==='Victory', lost=result==='Defeat'
  const color=won?mint:lost?coral:gold
  const age=t-game.finished
  rays(600,350,23,1020,won?'#95ffbc18':'#ff2e6614')
  const pop=1+Math.sin(Math.min(1,age*2.5)*Math.PI)*.12
  at(600,143,pop)
  at(-600,-143)
  headline(result.toUpperCase(),137,158,color,930)
  end();end()
  champion(false,232,380,won?1.45:1.05,t,won?-.23:.53,0,lost)
  champion(true,966,385,lost?1.39:1.03,t,lost?.12:-.45,0,won)
  type('FINN    :    BARON',600,270,30,paper,365,'title','center',6)
  const double=you.life<=0&&foe.life<=0
  const score=n=>double?n:Math.max(0,n)
  type(`${score(you.life)}  :  ${score(foe.life)}`,600,340,87,gold,321,'title','center',10)
  const {player,enemy,out,back}=game.state.log
  cardFace(player.bite,490,465,.68,-.14)
  cardFace(enemy.bite,710,465,.68,.14)
  type(`ROUND ${round}`,600,420,22,paper,119,'title','center',5)
  type(`${out.hit} HIT`,600,462,26,mint,117,'title','center',5)
  type(`${back.hit} TAKEN`,600,498,23,coral,117,'title','center',5)
  if(won)for(let i=0;i<74;i++){
    const x=(i*293+Math.sin(t+i)*26)%1200,y=((76+i*4)*age+i*87)%820-80
    if(x>390&&x<810&&y>65&&y<540)continue
    at(x,y,1,i+t*4)
    if(i%5)box(-4,-9,8,18,1,[gold,mint,coral,paper][i%4])
    else gleam(0,0,17)
    end()
  }
  button('retry',236,616,289,77,'R  •  SAME DEAL',mint,31)
  button('deal',600,616,376,96,'NEW DEAL   ↵',gold,44)
  button('home',964,616,289,77,'ESC  •  TITLE',paper,31)
  type(`DEAL #${seed}   /   ${game.fierce?'HARD':'REEF'}`,600,700,21,paper,490)
}
