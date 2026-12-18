import {at,end,c,type,shape,box,wash,gleam,ink,mint,paper,coral,gold} from './ink.js'
import {champion} from './champions.js'
import {tableCard,cardFace,sash} from './cards.js'
import {pip,palettes} from './specimens.js'
import {giftThreat} from './rival.js'
import {limit,playPair,clash} from './duel.js'

function lifeBar(enemy,seat,hit,spent){
  const color=enemy?coral:mint
  const x=enemy?866:24
  at(x,0)
  type(enemy?'BARON BRINE':'YOU • FINN',0,39,35,color,190,'title','left',7)
  const life=Math.max(0,seat.life-(spent?hit:0))
  type(`${life}/${seat.max}`,308,38,37,paper,112,'title','right',7)
  box(0,67,309,27,8,ink,ink,6)
  box(2,69,305*life/seat.max,23,6,spent?color:gold)
  const actual=305*Math.max(0,seat.life-hit)/seat.max
  if(actual>0)box(2,69,actual,23,6,color)
  c.save()
  const path=new Path2D()
  path.rect(2+actual,69,Math.max(0,305*life/seat.max-actual),23)
  c.clip(path)
  for(let i=0;i<35;i++)shape(`M${10*i} 92 l10 -23`,null,'#ad472c',4)
  c.restore()
  for(let i=1;i<seat.max;i++)box(2+305*i/seat.max,68,2,25,0,'#14203e8c')
  end()
}

function damageArrow(hit,y,dir,impact,t) {
  const active=hit>0
  const color=active?coral:mint
  at(600+dir*5*Math.sin(t*4),y,1+impact*.17)
  at(0,0,1,0,dir)
  shape('M-82 -31 H29 V-53 L91 0 29 53 V31 H-82 L-61 0Z',color,ink,6)
  shape('M-76 -26 H34 V-40 L70 -8 30 -19 H-67Z','#ffffff55',null)
  end()
  type(hit===null?'?':active?'−'+hit:'BLOCK',-dir*4,2,active?50:31,ink,101)
  end()
}

function token(card,x,y) {
  if(!card)return
  box(x-31,y-18,62,36,7,ink,palettes[card.suit][0],2)
  type(card.rank,x-13,y+2,29,paper)
  pip(card.suit,x+12,y,24,ink,1)
}
function tradeForecast(enemy,seat,used,gift,last,projection){
  const x=enemy?870:20, color=enemy?coral:mint
  at(x,384)
  box(0,0,310,112,13,'#041126ed','#49728b',2)
  if(projection!=null){
    type('AFTER CLASH',155,28,23,color)
    type(projection<=0?`KO  (${projection})`:`${projection} HP`,155,76,43,projection<=0?coral:paper)
  }else if(last){
    type('FINAL ROUND',155,37,33,gold)
    type('Most life wins',155,81,25,paper)
  }else{
    type(enemy?'HE GETS':'YOU GET',13,30,22,color,82,'title','left')
    if(gift)token(gift,132,29)
    else type('BAIT',132,31,22,paper)
    box(12,55,152,2,0,'#31516b')
    type('DRAW',13,85,21,'#a0c5dd',80,'title','left')
    token(seat.pile[0],132,84)
    shape('M180 47 V102 M172 30 h20 l-8 -7 M192 30 l-8 7',null,'#64829b',3)
    const threat=gift&&used?giftThreat(gift,seat,used):null
    type('MAX BITE',246,24,22,gold)
    type(threat??'?',246,61,47,paper)
    const extra=threat?threat-gift.rank-2:0
    type(extra===4?'HOT + SUIT':extra===3?'HOT + TWINS':'HOT +2',246,95,16,'#a0c5dd')
  }
  end()
}

function bonus(pair,bite,lure){
  if(!bite && pair?.twins && lure)return 'TWIN+LURE +6'
  if(pair?.twins)return 'TWINS +3'
  if(bite && pair?.frenzy)return 'SUIT +4'
  if(!bite && lure)return 'LURE +3'
}
function clashTable(game,p,e,r,t,progress){
  const {choice,state,hover}=game
  const move=progress>0?Math.sin(Math.PI*Math.min(1,progress/.4)):0
  const impact=Math.max(0,1-Math.abs(progress-.27)*8)
  const lift=move*move*70
  const bite=p?.bite??state.you.hand[choice[0]]
  const bait=p?.bait
  damageArrow(r?.out.hit??null,204,1,impact,t)
  damageArrow(r?.back.hit??null,402,-1,impact,t)
  const hit=r?.back.hit??0
  const lure=bait?.suit===e.bite.suit
  const transfer=progress>.57&&!r?.result?ease((progress-.57)/.39):0
  const draw=(card,x,y,b,total,tag,side,active)=>{
    if(!b && transfer>0){
      x-=side*340*transfer
      y+=side*198*transfer
    }
    let scale=1-(b?0:transfer*.13)
    if(side>0){
      const deal=ease((t-game.dealt-(b ? .08 : 0))/.36)
      y-=(1-deal)*160
      x-=(1-deal)*124
      scale*=.45+.55*deal
    }
    const f=ease((t-game.picked)/.215)
    if(!game.locked&&side<0&&f<1&&card){
      const from=game.from.indexOf(state.you.hand.indexOf(card))
      if(from<0){
        x+=(handX(state.you.hand.indexOf(card))-x)*(1-f)
        y+=(615-y)*(1-f)
      }else if(from!==Number(!b)){
        y+=(b?198:-198)*(1-f)
        x+=(b?46:-46)*Math.sin(f*Math.PI)
      }
      scale+=.08*Math.sin(f*Math.PI)
    }
    tableCard(card,x,y,b,total,tag,side,side*(b?-.035:.035)+move*.12*side,scale,active)
  }
  draw(bite,428+lift,204,true,p?.power??(bite?.rank+(bite?.hot?2:0)),bonus(p,true),-1,!bite||hover==='bite')
  draw(e.bite,772-lift,402,true,e.power,bonus(e,true),1)
  draw(bait,428,402,false,r?.back.block,bonus(p,false,lure),-1,bite&&!bait||hover==='bait')
  draw(e.bait,772,204,false,r?.out.block??(e.guard+(bite?.suit===e.bait.suit?3:0)),bonus(e,false,bite?.suit===e.bait.suit),1)
  if(progress>.49&&!r?.result){
    type('TRADE!',600,304,42,gold,180,'title','center',7)
  }else if(r?.result){
    type(r.result.toUpperCase(),600,304,33,gold,174,'title','center',6)
  }else if(state.round===limit){
    type('LAST HIT',600,294,27,gold,155,'title','center',5)
    type('HIGH LIFE WINS',600,322,18,paper,160,'title','center',4)
  }else{
    type('BAITS SWAP',600,292,26,paper,166,'title','center',5)
    type('+2 NEXT BITE',600,320,22,gold,160,'title','center',4)
  }
  if(progress>.18 && progress<.58){
    for(const side of [-1,1]){
      const damage=side<0?hit:r.out.hit
      const k=(progress-.18)*2.5
      at(600+side*420,249-k*92,1.45-k*.4,-.13*side)
      type(damage?'−'+damage:'DENIED',0,0,damage?77:49,damage?gold:mint,230,'title','center',10)
      for(let i=0;i<14;i++){
        const d=44+86*k
        gleam(Math.sin(i*2.4)*d,Math.cos(i*2.4)*d,15*(1-k),i%2?gold:paper)
      }
      end()
    }
  }
}

export const handX=i=>94+i*161
const ease=f=>1-(1-Math.max(0,Math.min(1,f)))**3

function hand(game,e,age) {
  const {state,hover,choice}=game
  box(0,511,1200,240,0,wash(511,239,'#193556','#0a132d'),ink,6)
  box(0,514,1200,3,0,'#457198')
  for(let i=0;i<5;i++){
    const x=handX(i)
    const card=state.you.hand[i]
    const index=choice.indexOf(i)
    const selected=index!==-1
    const active=hover===i
    const color=selected?index?mint:coral:gold
    const old=game.previous?.findIndex(c=>c.id===card.id)??-1
    const f=ease((age-(old>=0?0:state.round===1?i*.055:(i-3)*.09))/.38)
    const kept=old>=0
    const y=631-(selected?18:0)-(active?8:0)+(kept?0:235*(1-f))
    const flip=kept?1:Math.abs(Math.cos(f*Math.PI))
    const dx=kept?handX(old)-x:state.round===1?-220:160
    at(x+(1-f)*dx,y,1,(i-2)*.02*(selected?0:1)+(1-f)*(kept?0:.5))
    c.scale(Math.max(.04,flip),1)
    if(!kept&&f<.5){
      box(-72,-92,144,184,12,ink,gold,4)
      pip(3,0,0,48)
    }else{
      cardFace(card,0,0,1,0,active?gold:selected?color:null)
      if(selected)sash(index?'BAIT':'BITE',68,color)
      else if(choice.length===1){
        const bite=state.you.hand[choice[0]]
        const lure=card.suit===e.bite.suit
        const match=card.rank===bite.rank?'TWINS':card.suit===bite.suit?'SUIT':''
        const label=match&&lure?match+' + LURE':match==='SUIT'?'SUIT +4':match?'TWINS +3':lure?'LURE +3':''
        if(label)sash(label,68,gold,142,19)
      }
      box(-14,80,28,27,6,ink,color,2)
      type(i+1,0,95,21,paper)
    }
    end()
  }
}

export function drawDuel(game,t,button) {
  const {state,choice,plan}=game
  const e=playPair(state.foe.hand,plan)
  const p=choice.length===2?playPair(state.you.hand,choice):null
  const r=p?clash(state,p,e):null
  const progress=game.locked?(t-game.locked)/1.24:0
  const spent=progress>=.22
  const shock=spent?Math.max(0,1-(progress-.22)*4):0
  const lunge=progress>0?Math.sin(Math.PI*Math.min(1,progress/.37)):0
  const age=t-game.dealt
  at(shock*6*Math.sin(93*t),shock*5*Math.sin(133*t))
  lifeBar(false,state.you,r?.back.hit??0,spent)
  lifeBar(true,state.foe,r?.out.hit??0,spent)
  const reserves=state.foe.hand.filter(card=>card!==e.bite&&card!==e.bait)
  type(`ROUND ${state.round}/${limit}`,432,33,27,gold,154,'title','center',5)
  type('BARON’S HAND',432,71,20,paper,155,'title','center',4)
  reserves.forEach((card,i)=>cardFace(card,555+65*i,52+Math.abs(i-1)*2,.51,(i-1)*.085))
  button('help',769,48,46,46,'?',mint,27)
  button('sound',822,48,46,46,game.mute?'OFF':'♪',game.mute?paper:gold,25)
  champion(false,172+32*lunge-shock*14,247,.96,t,lunge*.09-shock*.19,shock)
  champion(true,1028-32*lunge+shock*14,247,.96,t,-.09*lunge+.19*shock,shock)
  tradeForecast(false,state.you,p,e.bait,state.round===limit,r?.result?r.left:null)
  tradeForecast(true,state.foe,e,p?.bait,state.round===limit,r?.result?r.right:null)
  clashTable(game,p,e,r,t,progress)
  end()
  hand(game,e,age)
  if(p){
    const flip=clash(state,playPair(state.you.hand,[choice[1],choice[0]]),e)
    const risk=giftThreat(p.bite,state.foe,e)
    const trade=state.round<limit&&!flip.result
    type(`Deal ${flip.out.hit}  •  Take ${flip.back.hit}`,1082,554,25,paper,191)
    type(trade?`Give ${risk} max bite`:flip.result,1082,590,24,trade&&risk>=12?coral:gold,187)
    button('swap',905,571,134,75,'S  FLIP   ',mint,27)
    shape('M942 561 l10 10 -10 10',null,ink,4)
  }else{
    type(choice.length?'2. Pick BAIT to block':'1. Pick a BITE to hit',1008,555,30,paper,330)
    type(choice.length?'Match his attack suit: +3 block':'Pair suits: +4 bite   •   Twins: +3 both',1008,592,20,gold,333)
  }
  button('undo',891,677,105,86,'Z UNDO',choice.length?paper:null,23)
  button('clash',1068,677,218,86,'CLASH  ↵',p?gold:null,39)
  if(game.drag?.moving){
    const {x,y,i}=game.drag
    cardFace(state.you.hand[i],x,y,.94,.09,gold)
  }
}
