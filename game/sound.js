let audio
export function wake(){
  audio??=new AudioContext()
  if(audio.state==='suspended')audio.resume()
}
const tunes={
  deal:[330,415,494,659,830], draw:[494,659], pick:[660,990], undo:[494,330], swap:[554,830,554],
  pair:[554,659,830],lure:[659,988,1318],twins:[440,880,440,880],
  block:[110,165], trade:[392,494,587,784], hit:[77,61,43], snap:[262,523],
  Victory:[392,494,587,784,988,1175,1568],Defeat:[311,294,233,196,146],Draw:[330,392,330]
}
export function sound(name){
  if(!audio)return
  const crash=name==='hit', finale=['Victory','Defeat','Draw'].includes(name)
  if(['pick','snap','draw','deal','hit'].includes(name)){
    const n=Math.floor(audio.sampleRate*(crash ? .18 : .07))
    const data=audio.createBuffer(1,n,audio.sampleRate)
    const samples=data.getChannelData(0)
    let last=0
    for(let i=0;i<n;i++){
      last=.77*last+.23*(Math.random()*2-1)
      samples[i]=last*(crash ? .55 : .16)*(1-i/n)**2
    }
    const flick=audio.createBufferSource()
    flick.buffer=data
    flick.connect(audio.destination)
    flick.start()
  }
  tunes[name].forEach((f,i)=>{
    const start=audio.currentTime+i*(finale ? .125 : crash ? .035 : .052)
    const length=finale ? .62 : crash ? .24 : .14
    const osc=audio.createOscillator(),gain=audio.createGain()
    osc.type=crash?'sawtooth':i%2?'triangle':'sine'
    osc.frequency.setValueAtTime(f,start)
    osc.frequency.exponentialRampToValueAtTime(f*(crash ? .42 : finale ? 1 : 1.15),start+length)
    gain.gain.setValueAtTime(.0001,start)
    gain.gain.exponentialRampToValueAtTime(crash ? .075 : .115,start+.007)
    gain.gain.exponentialRampToValueAtTime(.0001,start+length)
    osc.connect(gain).connect(audio.destination)
    osc.start(start);osc.stop(start+length+.01)
  })
}
