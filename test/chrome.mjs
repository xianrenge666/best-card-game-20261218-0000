import {spawn} from 'node:child_process'
import {writeFileSync,mkdirSync,readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {setTimeout as wait} from 'node:timers/promises'

const path=resolve(process.env.TEST_DIR || '../private/play')
mkdirSync(path,{recursive:true})
const server=spawn(process.execPath,['serve.mjs','8766'])
const chrome=spawn(process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe',[
  '--no-first-run','--no-default-browser-check','--disable-background-networking',
  '--disable-extensions','--headless=new','--remote-debugging-pipe',
  `--user-data-dir=${path}/profile`, 'about:blank'
],{stdio:['ignore','ignore','ignore','pipe','pipe']})
let serial=0,sessionId,partial=''
const pending=new Map()
const requests=new Set()
const send=(method,params={})=>new Promise((yes,no)=>{
  const id=++serial
  pending.set(id,{yes,no})
  chrome.stdio[3].write(JSON.stringify({method,id,params,sessionId})+'\0')
})
chrome.stdio[4].setEncoding('utf8')
chrome.stdio[4].on('data',part=>{
  const lines=(partial+part).split('\0')
  partial=lines.pop()
  for(const line of lines){
    const {id,result,method,error,params}=JSON.parse(line)
    if(id){
      if(error)pending.get(id).no(error)
      else pending.get(id).yes(result)
      pending.delete(id)
    }
    if(method==='Runtime.exceptionThrown'||method==='Log.entryAdded'){
      console.error(params.exceptionDetails?.exception?.description??params.entry?.text)
      process.exitCode=1
    }
    if(method==='Network.requestWillBeSent')requests.add(params.request.url)
  }
})
async function key(key){
  for(const type of ['keyDown','keyUp'])await send('Input.dispatchKeyEvent',{type,key})
}
async function click(x,y,count=1){
  for(const type of ['mouseMoved','mousePressed','mouseReleased'])
    await send('Input.dispatchMouseEvent',{type,x,y,button:'left',clickCount:count})
}
async function drag(x,y,dx,dy){
  await send('Input.dispatchMouseEvent',{type:'mousePressed',x,y,button:'left',clickCount:1})
  for(let i=1;i<=6;i++)await send('Input.dispatchMouseEvent',{type:'mouseMoved',x:x+(dx-x)*i/6,y:y+(dy-y)*i/6,buttons:1})
  await send('Input.dispatchMouseEvent',{type:'mouseReleased',x:dx,y:dy,button:'left',clickCount:1})
}
async function status(){
  const {result}=await send('Runtime.evaluate',{expression:`document.querySelector('canvas').getAttribute('aria-label')`})
  return result.value
}
async function shot(name){
  await send('Input.dispatchMouseEvent',{type:'mouseMoved',x:3,y:3})
  await wait(210)
  const {data}=await send('Page.captureScreenshot',{format:'jpeg',quality:82})
  const bytes=Buffer.from(data,'base64')
  writeFileSync(`${path}/${name}.jpg`,bytes)
  console.log(name,bytes.length,await status())
}
// Only a local viewing aid. The four originals always come from Page.captureScreenshot.
async function preview(){
  const photos=['01-duel','02-title','03-victory','04-defeat'].map(n=>
    readFileSync(`${path}/${n}.jpg`).toString('base64'))
  const {result}=await send('Runtime.evaluate',{awaitPromise:true,expression:`(async()=>{
    const sheet=document.createElement('canvas')
    sheet.width=768;sheet.height=640
    const pen=sheet.getContext('2d')
    pen.imageSmoothingQuality='high'
    for(const [i,src] of ${JSON.stringify(photos)}.entries()){
      const image=new Image()
      image.src='data:image/jpeg;base64,'+src
      await image.decode()
      if(i===0)pen.drawImage(image,0,0,768,480)
      else pen.drawImage(image,256*(i-1),480,256,160)
    }
    return sheet.toDataURL('image/jpeg',.83)
  })()`})
  writeFileSync(`${path}/preview.jpg`,Buffer.from(result.value.split(',')[1],'base64'))
}
try{
  console.log((await send('Browser.getVersion')).product)
  const {targetId}=await send('Target.createTarget',{url:'about:blank'})
  sessionId=(await send('Target.attachToTarget',{targetId,flatten:true})).sessionId
  for(const group of ['Runtime','Log','Network','Page'])await send(group+'.enable')
  await send('Emulation.setDeviceMetricsOverride',{width:1200,height:750,deviceScaleFactor:1,mobile:false})
  await send('Page.navigate',{url:'http://127.0.0.1:8766/'})
  await wait(670)
  for(const part of process.argv.slice(2)){
    if(part==='preview')await preview()
    else if(part.startsWith('@'))await shot(part.slice(1))
    else if(part.startsWith('!')){
      const label=await status()
      if(!label.includes(part.slice(1)))throw Error(`Expected ${part}, got ${label}`)
      console.log(label)
    }
    else if(part.startsWith('>'))await drag(...part.slice(1).split(',').map(Number))
    else if(part.startsWith('+')){
      for(const turn of part.slice(1).split('-')){
        for(const k of turn)await key(k)
        await key('Enter')
        await wait(1390)
      }
      await wait(420)
    }
    else if(part.startsWith('~'))await wait(+part.slice(1))
    else if(part.includes(','))await click(...part.split(',').map(Number))
    else if(/^\d+$/.test(part))for(const k of part)await key(k)
    else await key(part)
    await wait(60)
  }
  console.log(requests.size,'requests',Array.from(requests).filter(x=>!x.startsWith('http://127.0.0.1:8766/')&&!x.startsWith('data:')))
}finally{
  server.kill()
  sessionId=undefined
  await send('Browser.close')
}
