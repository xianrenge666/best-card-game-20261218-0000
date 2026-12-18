import {deal,moves,resolve,playPair} from '../game/duel.js'
import {commitIntent} from '../game/rival.js'
import {choose} from './league.mjs'

const keys=m=>m.map(i=>i+1).join('')
function outcome(state,m){
  let s=state
  const path=[]
  while(!s.result){
    const plan=commitIntent(s)
    const move=path.length?choose(s,plan,'trade'):m
    s=resolve(s,move,plan)
    path.push(keys(move))
  }
  return [s.result,path.join(' '),s.you.life,s.foe.life]
}
function fork(s,plan,prior){
  const a=resolve(s,prior,plan)
  const b=resolve(s,prior.slice().reverse(),plan)
  if(a.result||b.result||a.you.life!==b.you.life||a.foe.life!==b.foe.life)return
  const intentA=commitIntent(a),intentB=commitIntent(b)
  const p=playPair(a.foe.hand,intentA),q=playPair(b.foe.hand,intentB)
  if(p.bite===q.bite&&p.bait===q.bait)return
  const x=choose(a,intentA,'trade'),y=choose(b,intentB,'trade')
  if(keys(x)===keys(y))return
  const ax=outcome(a,x),by=outcome(b,y)
  if(ax[0]!=='Victory'||by[0]!=='Victory')return
  const ay=outcome(a,y),bx=outcome(b,x)
  if(ay[0]!=='Defeat'||bx[0]!=='Defeat')return
  return {ax,ay,bx,by}
}
let found=0
for(let seed=1;seed<=+process.argv[2]&&found<4;seed++){
  let s=deal(seed,true)
  const path=[]
  while(!s.result){
    const plan=commitIntent(s)
    const best=choose(s,plan,'trade')
    if(s.round>=3)for(const m of moves){
      if(m[0]>m[1])continue
      const branches=fork(s,plan,m)
      if(branches){
        console.log(seed,path.join(' '),keys(m),branches)
        found++
        break
      }
    }
    path.push(keys(best))
    s=resolve(s,best,plan)
  }
}
