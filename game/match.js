import {deal,resolve,playPair,clash,suits} from './duel.js'
import {commitIntent} from './rival.js'
import {drawDuel,handX} from './table.js'
import {title,guide,finish} from './screens.js'
import {ocean} from './reef.js'
import {wake,sound} from './sound.js'
import {c,box,type,ink,paper} from './ink.js'

const game={state:null,hover:null,help:false,locked:0,fierce:false,mute:false,code:''}
const seconds=()=>performance.now()/1000
const play=name=>{if(!game.mute)sound(name)}
let targets=[]

function pairSound(){
  const {choice,state,plan}=game
  if(choice.length<2)return 'pick'
  const pair=playPair(state.you.hand,choice)
  if(pair.twins)return 'twins'
  if(pair.frenzy)return 'pair'
  return pair.bait.suit===state.foe.hand[plan[0]].suit?'lure':'pick'
}
function start(seed){
  const state=deal(seed,game.fierce)
  Object.assign(game,{state,choice:[],previous:null,picked:-1,dealt:seconds(),plan:commitIntent(state),hover:null})
  play('deal')
}
function act(key){
  if(game.locked)return
  if(!game.mute&&window.AudioContext)wake()
  const {state,choice,plan}=game
  if(key==='help'){game.help=!game.help;return}
  if(key==='sound'){game.mute=!game.mute;return}
  if(key==='home'&&(game.help||state?.result)){
    Object.assign(game,{state:null,help:false,hover:null})
    return
  }
  if(game.help)return
  if(!state||state.result){
    if(key==='mode'&&!state)game.fierce=!game.fierce
    if(key==='deal'){
      start(Number(game.code)||crypto.getRandomValues(new Uint32Array(1))[0]%99999+1)
      game.code=''
    }
    if(key==='retry'&&state)start(state.seed)
    return
  }
  const from=choice.slice()
  if(typeof key==='object'&&key){
    const {slot,index}=key
    if(slot>choice.length)return
    if(choice.includes(index)&&choice.indexOf(index)!==slot){
      if(choice.length===2)choice.reverse()
    }else choice[slot]=index
    play(pairSound())
  }else if(typeof key==='number'&&key>=0&&key<5){
    if(choice.includes(key))choice.splice(choice.indexOf(key),1)
    else if(choice.length<2)choice.push(key)
    else choice[1]=key
    play(pairSound())
  }
  if(key==='undo'&&choice.length){choice.pop();play('undo')}
  if(key==='bite'&&choice.length){choice.shift();play('undo')}
  if(key==='bait'&&choice.length===2){choice.pop();play('undo')}
  if(key==='swap'&&choice.length===2){choice.reverse();play('swap')}
  if(from.join()!==choice.join()){
    game.from=from
    game.picked=seconds()
  }
  if(key==='clash'&&choice.length===2){
    game.next=resolve(state,choice,plan)
    game.locked=seconds()
    game.phase=0
    game.hover=null
    play('snap')
  }
}
function advance(t){
  const delta=t-game.locked
  if(delta>.26&&game.phase===0){
    const {out,back}=game.next.log
    play(out.hit||back.hit?'hit':'block')
    game.phase++
  }
  if(delta>.71&&game.phase===1){
    if(!game.next.result)play('trade')
    game.phase++
  }
  if(delta<1.24)return
  const state=game.next
  Object.assign(game,{previous:game.state.you.hand,state,locked:0,dealt:t,choice:[]})
  if(!state.result){game.plan=commitIntent(state);play('draw')}
  else {game.finished=t;play(state.result)}
}

function button(key,x,y,w,h,label,color,size){
  const hot=game.hover===key
  const top=y-h/2-(hot?3:0)
  box(x-w/2,y-h/2+6,w,h,12,ink,ink,4)
  box(x-w/2,top,w,h,12,color||'#41516a',hot?paper:ink,4)
  box(x-w/2+6,top+4,w-12,5,3,'#ffffff55')
  type(label,x,top+h/2+2,size,color?ink:'#8aa2b5',w-16)
  if(color)targets.push({key,x,y,w,h})
}

function describe(){
  const {state,choice,plan,help}=game
  if(help)return 'Reef rules. Enter to return.'
  if(!state)return 'Chompswap. Enter to deal, D for difficulty, H for rules.'
  const {round,you,foe,result}=state
  const status=`${result||'Duel'}, round ${round}, Finn ${you.life}, Baron ${foe.life}.`
  if(result)return `${status} R to replay deal ${state.seed} or Enter for a new deal.`
  const card=c=>`${c.rank} ${suits[c.suit]}${c.hot?' hot':''}`
  const e=playPair(foe.hand,plan)
  const labels=` Baron bites ${card(e.bite)}, baits ${card(e.bait)}. Hand: ${you.hand.map(card).join(', ')}.`
  if(choice.length<2)return status+labels+` Choose ${choice.length?'bait':'bite'} with 1 to 5.`
  const r=clash(state,playPair(you.hand,choice),e)
  return status+labels+` Deal ${r.out.hit}, take ${r.back.hit}. S to flip, Z to undo, Enter to clash.`
}
let lastDescription=''
function frame(){
  const t=seconds()
  if(game.locked)advance(t)
  targets=[]
  c.lineJoin=c.lineCap='round'
  ocean(t)
  if(!game.state)title(game,t,button)
  else if(game.state.result)finish(game,t,button)
  else {
    drawDuel(game,t,button)
    for(let i=0;i<5;i++)targets.push({key:i,x:handX(i),y:626,w:153,h:210})
    targets.push({key:'bite',x:428,y:204,w:152,h:184},{key:'bait',x:428,y:402,w:152,h:184})
  }
  if(game.help){targets=[];guide(game,button)}
  const description=describe()
  if(description!==lastDescription){
    c.canvas.setAttribute('aria-label',description)
    lastDescription=description
  }
  requestAnimationFrame(frame)
}
function pointer(e){
  const r=c.canvas.getBoundingClientRect()
  return [(e.clientX-r.left)*1200/r.width,(e.clientY-r.top)*750/r.height]
}
function point(e){
  const [px,py]=pointer(e)
  const key=targets.find(({x,y,w,h})=>Math.abs(x-px)<=w/2&&Math.abs(y-py)<=h/2)?.key
  game.hover=key
  c.canvas.style.cursor=key!=null&&!game.locked?'pointer':'default'
  return key
}
c.canvas.onpointerdown=e=>{
  if(game.locked||e.button!==0||!e.isPrimary)return
  const key=point(e)
  const [x,y]=pointer(e)
  game.drag={i:key,x,y}
  c.canvas.setPointerCapture(e.pointerId)
}
c.canvas.onpointermove=e=>{
  point(e)
  const drag=game.drag
  if(!drag||typeof drag.i!=='number')return
  const [x,y]=pointer(e)
  if(drag.moving||Math.hypot(x-drag.x,y-drag.y)>12){
    Object.assign(drag,{moving:true,x,y})
    c.canvas.style.cursor='grabbing'
  }
}
c.canvas.onpointerup=e=>{
  if(!e.isPrimary||e.button!==0)return
  const drag=game.drag
  game.drag=null
  if(!drag)return
  const key=point(e)
  if(drag.moving){
    if(key==='bite'||key==='bait')act({slot:key==='bite'?0:1,index:drag.i})
  }else if(key===drag.i&&key!=null)act(key)
}
c.canvas.onpointercancel=()=>game.drag=null
c.canvas.onpointerleave=()=>game.hover=null
window.onkeydown=e=>{
  if(e.ctrlKey||e.altKey||e.metaKey||e.repeat)return
  game.drag=null
  const k=e.key.toLowerCase()
  if(!game.state&&!game.help){
    if(/^\d$/.test(k)&&game.code.length<5)game.code+=k
    if(k==='backspace')game.code=game.code.slice(0,-1)
  }
  const keys={enter:game.help?'help':game.state&&!game.state.result?'clash':'deal',
    escape:game.help?'help':game.state?.result?'home':game.state?'help':'',z:'undo',
    backspace:'undo',s:'swap',m:'sound',h:'help','?':'help',r:'retry',d:'mode'}
  const key=/^[1-5]$/.test(k)?Number(k)-1:keys[k]
  if(key!=null){e.preventDefault();act(key)}
}
frame()
