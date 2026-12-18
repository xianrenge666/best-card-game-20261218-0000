// Draw from matching depth bands. Each opening gets a fish from every band.
export function deal(seed, fierce=false) {
  let n = seed
  const random = () => {
    n = (Math.imul(n,1664525) + 1013904223) >>> 0
    return n / 4294967296
  }
  const fish = Array.from({length:32}, (_,id) => ({
    id, suit:id%4, rank:2+Math.floor(id/4), hot:false
  }))
  const pairs = []
  for (let i=0; i<32; i+=8) {
    const bank = shuffle(fish.slice(i,i+8),random)
    for(let j=0; j<8; j+=2) pairs.push(bank.slice(j,j+2))
  }
  const opening = shuffle([0,4,8,12],random)
  const order = opening.concat(shuffle(pairs.map((_,i)=>i).filter(i=>!opening.includes(i)),random))
  balanceDraws(pairs,order)
  const seat = (side,life) => {
    const pile = order.map(i=>pairs[i][side])
    return {life,max:life,hand:pile.splice(0,5),pile}
  }
  return {seed, fierce, round:1, you:seat(0,22), foe:seat(1,fierce ? 26 : 20), result:null}
}

function balanceDraws(pairs,order) {
  let gap=0
  for (const index of order) {
    const pair=pairs[index]
    if(gap*(pair[0].rank-pair[1].rank)>0)pair.reverse()
    gap+=pair[0].rank-pair[1].rank
  }
}

function shuffle(values, random) {
  const copy = values.slice()
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i+1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export const suits = ['Fang', 'Volt', 'Tide', 'Star']
export const shoal = ['Pip', 'Skitter', 'Puff', 'Drift', 'Knuckle', 'Flash', 'Razor', 'Rex']
