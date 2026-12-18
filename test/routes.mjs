// Find concrete winning paths through sampled deals. This verifier can rewind;
// unlike the league policies it is not a player win-rate estimate.
import {deal,moves,playPair,resolve} from '../game/duel.js'
import {advantage,commitIntent} from '../game/rival.js'

function findWin(initial,width){
  let front=[{state:initial,path:[]}]
  while(front.length){
    const options=[]
    for(const {state,path} of front){
      const plan=commitIntent(state)
      const enemy=playPair(state.foe.hand,plan)
      for(const m of moves){
        const next=resolve(state,m,plan)
        if(next.result==='Victory')return path.concat([m])
        if(next.result)continue
        const rating=state.you.life-state.foe.life+advantage(state,next.log.player,enemy)
        options.push({state:next,rating,path:path.concat([m])})
      }
    }
    front=options.sort((a,b)=>b.rating-a.rating).slice(0,width)
  }
}

const count=Number(process.argv[2]||100)
for(const hard of [false,true]){
  const unresolved=[]
  for(let seed=1;seed<=count;seed++){
    const start=deal(seed,hard)
    const path=findWin(start,3)||findWin(start,16)||findWin(start,80)
    if(!path)unresolved.push(seed)
    else {
      const end=path.reduce((s,m)=>resolve(s,m,commitIntent(s)),start)
      if(end.result!=='Victory')throw Error(`Replay failed for ${seed}`)
    }
  }
  console.log({hard,count,unresolved})
}
