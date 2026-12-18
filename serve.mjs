import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
const port=Number(process.argv[2]||8080)
createServer(async(req,res)=>{
  const path=req.url.split('?')[0]
  const file=path==='/'?'index.html':path.slice(1)
  try{
    if(!/^[\w-]+\.(js|html)$/.test(file))throw Error()
    const bytes=await readFile(new URL('./game/'+file,import.meta.url))
    res.writeHead(200,{
      'Content-Type':file.endsWith('.js')?'text/javascript':'text/html; charset=utf-8',
      'Cache-Control':'no-store',
      'Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'unsafe-inline'; img-src 'self' data:; connect-src 'none'; worker-src 'none'"
    }).end(bytes)
  }catch{res.writeHead(404).end()}
}).listen(port,'127.0.0.1',()=>console.log(`http://127.0.0.1:${port}/`))
