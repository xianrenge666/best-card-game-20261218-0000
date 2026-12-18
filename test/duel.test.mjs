import {test} from 'node:test'
import assert from 'node:assert/strict'
import {deal,moves,limit,playPair,resolve,clash} from '../game/duel.js'
import {commitIntent,giftThreat} from '../game/rival.js'

function replay(seed,path) {
  return path.split(' ').reduce((s,move)=>
    resolve(s,Array.from(move,k=>Number(k)-1),commitIntent(s)),deal(seed,true))
}

test('the opening and every later draw keep cumulative rank difference within one',()=>{
  for(let seed=1;seed<=10000;seed++){
    const {you,foe}=deal(seed)
    const a=you.hand.concat(you.pile), b=foe.hand.concat(foe.pile)
    assert.equal(new Set(a.concat(b).map(c=>c.id)).size,32)
    let gap=0
    for(let i=0;i<a.length;i++){
      gap+=a[i].rank-b[i].rank
      assert.ok(Math.abs(gap)<=1)
    }
  }
})

test('the rival can decide from the two hands, life, round and visible draws alone',()=>{
  const s=deal(57,true)
  const view=structuredClone(s)
  for(const side of [view.you,view.foe])side.pile.length=1
  assert.deepEqual(commitIntent(s),commitIntent(view))
  for(const m of [[0,0],[-1,3],[0,5],[1],[1,2,3],null])
    assert.throws(()=>resolve(s,m,[0,1]))
})

test('a safety play gives away a forced knockout on deal 682',()=>{
  const path='31 41 43 13 34'
  const s=replay(682,path)
  assert.deepEqual([s.you.life,s.foe.life],[7,11])
  const other=playPair(s.foe.hand,commitIntent(s))
  for(const [move,hits,harm,gift] of [[[2,4],9,5,10],[[4,2],4,0,15]]){
    const mine=playPair(s.you.hand,move)
    const r=clash(s,mine,other)
    assert.deepEqual([r.out.hit,r.back.hit,giftThreat(mine.bait,s.foe,other)],[hits,harm,gift])
  }
  const danger=replay(682,path+' 53')
  const plan=commitIntent(danger)
  assert.equal(playPair(danger.foe.hand,plan).power,15)
  assert.ok(moves.every(m=>resolve(danger,m,plan).result==='Defeat'))
  const win=replay(682,path+' 35 43')
  assert.equal(win.result,'Victory')
  assert.equal(win.you.life,1)
  assert.throws(()=>resolve(win,[1,2],[2,1]))
})

test('deal 57: identical player state, opposite decisions after changing the bait',()=>{
  const prefix='14 34 41 '
  const left=replay(57,prefix+'34'), right=replay(57,prefix+'43')
  assert.deepEqual(left.you,right.you)
  assert.equal(left.foe.life,right.foe.life)
  const damage=(s,m)=>{
    const r=resolve(s,m,commitIntent(s)).log
    return [r.out.hit,r.back.hit]
  }
  assert.deepEqual(damage(left,[1,3]),[5,0])
  assert.deepEqual(damage(left,[3,1]),[4,2])
  assert.deepEqual(damage(right,[1,3]),[1,0])
  assert.deepEqual(damage(right,[3,1]),[6,0])
  for(const [line,result] of [
    ['34 24 23 43 13','Victory'], ['34 42 23 15 12','Defeat'],
    ['43 24 23 23 34 12','Defeat'], ['43 42 23 23 13','Victory']
  ])assert.equal(replay(57,prefix+line).result,result)
})

test('preview equals resolution, including the maximum attack with each received card',()=>{
  for(let seed=1;seed<=100;seed++){
    let s=deal(seed,true)
    while(!s.result){
      const plan=commitIntent(s)
      const e=playPair(s.foe.hand,plan)
      for (const m of moves){
        const p=playPair(s.you.hand,m)
        const next=resolve(s,m,plan)
        assert.deepEqual(next.log,clash(s,p,e))
        if(next.result)continue
        for(const [seat,used,card,newSeat] of [[s.you,p,e.bait,next.you],[s.foe,e,p.bait,next.foe]]){
          assert.equal(newSeat.hand.filter(c=>c.hot).length,1)
          const max=Math.max(...moves.filter(([i])=>newSeat.hand[i].id===card.id)
            .map(m=>playPair(newSeat.hand,m).power))
          assert.equal(max,giftThreat(card,seat,used))
        }
      }
      s=resolve(s,moves[(seed*7+s.round*3)%moves.length],plan)
      assert.ok(s.round<=limit)
    }
  }
})

test('a stalemate has a finite horizon and simultaneous damage is symmetric',()=>{
  const s=deal(2)
  s.round=limit
  const p=playPair(s.you.hand,[1,2])
  s.you.life=s.foe.life=1
  assert.equal(clash(s,p,p).result,'Draw')
  s.you.life++
  assert.equal(clash(s,p,p).result,'Victory')
})
