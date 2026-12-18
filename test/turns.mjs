import {deal,playPair,clash,resolve,limit} from '../game/duel.js'
import {commitIntent,giftThreat} from '../game/rival.js'
import {choose} from './league.mjs'
import assert from 'node:assert/strict'

const keys=move=>move.map(i=>i+1).join('')
const cards=pair=>[pair.bite,pair.bait].map(c=>c.rank+'FVTS'[c.suit]+(c.hot?'*':'')).join(' ')
function line(state,first){
  const trail=[]
  let s=state
  while (!s.result){
    const plan=commitIntent(s)
    const choice=trail.length===0?first:choose(s,plan,'trade')
    s=resolve(s,choice,plan)
    const {enemy,player,back,out}=s.log
    trail.push(`${keys(choice)} ${cards(player)} vs ${cards(enemy)}: ${out.hit}/${back.hit} → ${s.you.life}:${s.foe.life}`)
  }
  return [s.result,...trail]
}

function inspect(seed,path,fierce){
  let s=deal(seed,fierce)
  const move=str=>[...str].map(k=>Number(k)-1)
  for(const pair of path.slice(0,-1))s=resolve(s,move(pair),commitIntent(s))
  const chosen=move(path.at(-1))
  console.log(s.you.hand,s.foe.hand,s.you.life,s.foe.life,s.you.pile[0],s.foe.pile[0])
  console.log(line(s,chosen),line(s,chosen.slice().reverse()))
}

function search(count,fierce){
  let found=0,rounds=0,locked=0,hot=0,returnHits=0
  for(let seed=1;seed<=count;seed++){
    let s=deal(seed,fierce)
    const path=[]
    while (!s.result){
      const plan=commitIntent(s), play=choose(s,plan,'trade')
      const p=playPair(s.you.hand,play), e=playPair(s.foe.hand,plan)
      const r=clash(s,p,e)
      const alt=playPair(s.you.hand,[play[1],play[0]])
      const swap=clash(s,alt,e)
      const threat=giftThreat(p.bait,s.foe,e)
      const other=giftThreat(alt.bait,s.foe,e)
      if(found<8&&s.round>=3&&s.round<=7&&Math.max(s.you.life,s.foe.life)<=17&&
          !r.result&&!swap.result&&(p.frenzy||p.twins)&&
          (e.frenzy||e.twins||r.back.lure||r.out.lure)&&
          new Set(s.you.hand.map(c=>c.suit)).size===4&&
          new Set([p.bite,p.bait,e.bite,e.bait].map(c=>c.suit)).size>=2&&
          Math.max(threat,other)>=12&&Math.abs(threat-other)>=3&&
          r.out.hit>=3&&r.back.hit>=1&&swap.out.hit!==r.out.hit){
        const a=line(s,play),b=line(s,play.slice().reverse())
        if(a[0]==='Victory'&&b[0]==='Defeat'){
          console.log(seed,path.join(' '),a.slice(0,3),b.slice(0,3),threat,other)
          found++
        }
      }
      const next=resolve(s,play,plan)
      rounds++
      locked+=r.out.hit+r.back.hit===0
      hot+=p.bite.hot
      returnHits+=e.bite.hot
      assert.deepEqual(next.log,r)
      assert.ok(next.round<=limit)
      if(!next.result){
        assert.equal(next.you.hand[3].id,e.bait.id)
        assert.equal(next.foe.hand[3].id,p.bait.id)
        assert.equal(next.you.hand[4],s.you.pile[0])
        assert.equal(next.foe.hand[4],s.foe.pile[0])
      }
      s=next
      path.push(keys(play))
    }
  }
  console.log({rounds,locked,hot,returnHits})
}
const [count,...args]=process.argv.slice(2)
const fierce=args.includes('--hard')
const path=args.filter(arg=>arg!=='--hard')
if(path.length)inspect(+count,path,fierce)
else search(+count,fierce)
