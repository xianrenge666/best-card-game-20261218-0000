import {moves, bitePower, playPair, clash} from './duel.js'

export function giftThreat(gift, seat, used) {
  const hot = {...gift, hot:true}
  let power = 0
  for (const c of [...seat.hand, seat.pile[0]]) {
    if (c === used.bait || c === used.bite) continue
    power = Math.max(power, bitePower(hot,c))
  }
  return power
}

// Only public cards. Evaluate a commitment against the entire space of replies.
export function advantage(state, p, e) {
  const r = clash(state,p,e)
  if (r.result) return r.result==='Draw' ? 0 : r.result==='Victory' ? 80 : -80
  const returnBites = giftThreat(e.bait,state.you,p) - giftThreat(p.bait,state.foe,e)
  const spent = e.bite.rank + e.bait.rank - p.bite.rank - p.bait.rank
  return r.out.hit - r.back.hit + returnBites * .42 + spent * .18
}

export function commitIntent(state) {
  const replies = moves.map(m=>playPair(state.you.hand,m))
  let best = Infinity, plan
  for (const m of moves) {
    const e = playPair(state.foe.hand,m)
    const scores = replies.map(p=>advantage(state,p,e)).sort((a,b)=>b-a)
    const risk = scores[0]*.54 + scores[1]*.24 + scores[2]*.12 + scores[3]*.1
    if (risk < best) { best = risk; plan = m }
  }
  return plan
}
