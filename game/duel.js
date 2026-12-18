export {deal, suits, shoal} from './deck.js'

export function bitePower(bite,bait) {
  const bonus = bite.suit===bait.suit ? 4 : bite.rank===bait.rank ? 3 : 0
  return bite.rank + (bite.hot ? 2 : 0) + bonus
}

export function playPair(hand, [biteIndex,baitIndex]) {
  const bite = hand[biteIndex], bait = hand[baitIndex]
  const frenzy = bite.suit === bait.suit
  const twins = bite.rank === bait.rank
  return {bite,bait,frenzy,twins,
    power:bitePower(bite,bait),
    guard:bait.rank + (twins ? 3 : 0)}
}

export const limit = 10
export const moves = Array.from({length:5}, (_,i) =>
  Array.from({length:5}, (_,j) => [i,j]).filter(([a,b]) => a !== b)).flat()

function strike(attacker,defender) {
  const lure = attacker.bite.suit === defender.bait.suit
  const block = defender.guard + (lure ? 3 : 0)
  const hit = Math.max(0,attacker.power - block)
  return {lure,block,hit}
}

export function clash(state,player,enemy) {
  const out = strike(player,enemy), back = strike(enemy,player)
  const left = state.you.life - back.hit, right = state.foe.life - out.hit
  let result = null
  if (Math.min(left,right)<=0 || state.round===limit)
    result = left === right ? 'Draw' : left > right ? 'Victory' : 'Defeat'
  return {player,enemy,out,back,left,right,result}
}

function tradeBaitAndDraw(seat,own,gift,life) {
  const hand = seat.hand.filter(c=>c!==own.bite && c!==own.bait)
    .map(c=>c.hot ? {...c,hot:false} : c)
  hand.push({...gift,hot:true},seat.pile[0])
  return {...seat,life,hand,pile:seat.pile.slice(1)}
}

export function resolve(state,choice,plan) {
  if (state.result || ![choice,plan].every(m=>m?.length===2 && moves.some(([a,b])=>m[0]===a && m[1]===b)))
    throw Error('Choose two different cards on each side')
  const p = playPair(state.you.hand,choice), e = playPair(state.foe.hand,plan)
  const log = clash(state,p,e)
  const {result,left,right} = log
  if (result) return {...state,result,log,you:{...state.you,life:left},foe:{...state.foe,life:right}}
  return {seed:state.seed,fierce:state.fierce,round:state.round+1,log,result,
    you:tradeBaitAndDraw(state.you,p,e.bait,left),foe:tradeBaitAndDraw(state.foe,e,p.bait,right)}
}
