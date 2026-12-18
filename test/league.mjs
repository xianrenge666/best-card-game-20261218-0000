import {deal, moves, playPair, resolve, clash, limit} from '../game/duel.js'
import {commitIntent, advantage} from '../game/rival.js'
import assert from 'node:assert/strict'

export function choose(s,plan,mode) {
  const e = playPair(s.foe.hand,plan)
  const score = m => {
    const p = playPair(s.you.hand,m)
    const {out,back} = clash(s,p,e)
    switch(mode) {
      case 'big': return p.bite.rank*10 + p.bait.rank
      case 'combo': return p.power*20 + p.guard
      case 'shield': return -back.hit*20 + out.hit
      case 'rush': return out.hit*20 - back.hit
      case 'net': return out.hit-back.hit
      case 'trade': return advantage(s,p,e)
    }
  }
  return moves.map(m=>[score(m),m]).sort((a,b)=>b[0]-a[0])[0][1]
}

export function game(seed,mode,trace=false,fierce=false) {
  let s = deal(seed,fierce)
  while (!s.result) {
    const plan = commitIntent(s)
    const move = choose(s,plan,mode)
    const next = resolve(s,move,plan)
    const cards = [...next.foe.hand,...next.you.hand]
    assert.equal(new Set(cards.map(c=>c.id)).size,10)
    assert.ok(next.round<=limit)
    if(trace) {
      const faces = hand=>hand.map(c=>c.rank+'FVTS'[c.suit]+(c.hot?'*':'')).join(' ')
      console.log(s.round,faces(s.you.hand),move,'vs',faces(s.foe.hand),plan,next.you.life,next.foe.life,next.result||'')
    }
    s=next
  }
  return s
}

if(import.meta.main){
  const fierce=process.argv.includes('--hard')
  const strategy=process.argv[3]
  if (strategy&&!strategy.startsWith('--')) game(+process.argv[2],strategy,true,fierce)
  else league(fierce)
}
function league(fierce){
  const n = Number(process.argv[2]) || 300
  for(const mode of ['big','combo','shield','rush','net','trade']) {
    let wins=0, draws=0, time=0, rounds=0, ahead=0, stronger=0
    for(let seed=1;seed<=n;seed++) {
      const start=deal(seed,fierce)
      const total=seat=>seat.hand.reduce((v,c)=>v+c.rank,0)
      const strong=total(start.you)>total(start.foe)
      stronger+=strong
      const s = game(seed,mode,false,fierce)
      wins+=s.result==='Victory'
      ahead+=strong&&s.result==='Victory'
      draws+=s.result==='Draw'
      time+=s.round===limit && Math.min(s.you.life,s.foe.life)>0
      rounds+=s.round
    }
    console.log(mode,{wins,draws,time,rounds:rounds/n, stronger,ahead})
  }
}
