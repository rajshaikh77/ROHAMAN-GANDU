"""Serve the production build on a loopback ephemeral port. QA, then render sequential frame numbers."""
import time, subprocess as sp, sys, json, threading, os, functools, http.server, io, hashlib, base64, secrets
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
os.chdir(Path(__file__).resolve().parents[1])
track=json.load(open('dist/timings.json'))
beats=track['beats']
W,H=1080,1920
qa=Path('qa');qa.mkdir(exist_ok=True)
output=Path('output');output.mkdir(exist_ok=True)
token='/'+secrets.token_hex(16)
N=track['totalFrames']
frame=0
def summary(pics,file,cols=5,w=274):
    h=round(w*16/9)
    sheet=Image.new('RGB',(cols*w,((len(pics)+cols-1)//cols)*(h+21)),'#111622')
    dr=ImageDraw.Draw(sheet)
    for j,(p,t) in enumerate(pics):
        x=(j%cols)*w;y=j//cols*(h+21)
        im=Image.open(p);assert im.size==(W,H)
        sheet.paste(im.resize((w,h),Image.Resampling.LANCZOS),(x,y))
        dr.text((x+8,y+h+3),t,fill='white')
    sheet.save(qa/file,quality=95)
class Handler(http.server.SimpleHTTPRequestHandler):
    protocol_version='HTTP/1.1'
    def end_headers(self):
        self.send_header('Cache-Control','no-cache')
        super().end_headers()
    def log_message(self,*args):pass
    def do_POST(self):
        global frame
        if self.path!=token+'/'+str(frame):
            return self.send_error(400)
        data=self.rfile.read(int(self.headers['Content-Length']))
        if not data.startswith(b'\xff\xd8') or len(data)<20000:return self.send_error(400)
        proc.stdin.write(data)
        frame+=1
        if frame%100==0:print(f'{frame}/{N} {frame/(time.time()-start):.1f} fps',flush=True)
        self.send_response(204);self.end_headers()
def digest():
    return hashlib.sha256(b''.join(p.read_bytes() for p in sorted(Path('dist').rglob('*')) if p.is_file())).hexdigest()
def check(page):
    marks=[(b['start']+(b['end']-b['start'])*f,b['id']) for b in beats for f in [.20,.58,.86]]
    marks=[(0.,1)]+marks+[(track['duration']-.17,20)]
    shots=[];hashes={};tests=[]
    for j,(t,k) in enumerate(marks):
        t=round(t*30)/30
        info,uri=page.evaluate("t=>[setTime(t),director.canvas.toDataURL('image/jpeg',.975)]",t)
        assert info['beat']==k
        if info['word']:assert info['word']['width']<763
        raw=base64.b64decode(uri.split(',')[1])
        p=qa/f'beat{k:02}_{j:02}.jpg';p.write_bytes(raw)
        shots.append((p,f'{k:02}   {t:.2f} s'))
        hashes[t]=hashlib.sha256(raw).hexdigest()
        if j%3==2:
            tests.append(t)
            page.evaluate('t=>director.audit(t,false)',t)
        if j%12==0:print('Captured',j,flush=True)
    summary(shots[2:-1:3],'beats.jpg',5,292)
    summary(shots[1:-1:3],'early.jpg',5,243)
    summary(shots[3:-1:3],'late.jpg',5,243)
    summary([shots[0],shots[-1]],'ends.jpg',2,460)
    mismatches=[];raw=[]
    for t in tests[::-1]:
        entry=page.evaluate("t=>director.audit(t,true)",t)
        raw.append(entry)
        if not entry['samePose'] or entry['channelsChanged']>0:
            mismatches.append(t)
        if entry['channelsChanged'] or not entry['samePose']:print('Raw seek',entry,flush=True)
        uri=page.evaluate("()=>director.canvas.toDataURL('image/jpeg',.975)")
        data=base64.b64decode(uri.split(',')[1])
        if hashes[t]!=hashlib.sha256(data).hexdigest():
            from PIL import ImageChops
            diff=ImageChops.difference(Image.open(shots[tests.index(t)*3+2][0]), Image.open(io.BytesIO(data)))
            print('Different',t,diff.getbbox(),diff.getextrema(),flush=True)
            diff.point(lambda x:min(255,x*15)).save(qa/f'delta-{round(30*t)}.png')
    failures=page.evaluate("""()=>director.data.captions.flatMap((w,i)=>{
        let f=Math.round(w.start*30)
        let m=director.caption(f/30)
        return m?.idx!==i||m.width>761?[i]:[]})""")
    (qa/'seek.json').write_text(json.dumps(raw,indent=2))
    if 'seek' in sys.argv:
        assert not mismatches
        return
    routes=page.evaluate("()=>director.places.map((_,i)=>director.place(i).keys.map(k=>k[0]))")
    groups={'opening':[j/6 for j in range(30)]}
    for i in range(0,19,5):
        groups[f'joins-{i}']=[b['start']+dt/30 for b in beats[i+1:i+6] for dt in (-6,-1,0,1,6)]
    for i,keys in enumerate(routes):
        groups[f'path-{i}']=keys
    groups['impacts']=[v for name,event in track['events'].items() for v in (event if isinstance(event,list) else [event])]
    groups['windup']=[57.9+j*.11 for j in range(30)]
    extra={}
    for name,samples in groups.items():
        frames=[]
        for t in samples:
            fr=min(N-1,round(t*30))
            if fr not in extra:
                info,uri=page.evaluate("t=>[setTime(t),director.canvas.toDataURL('image/jpeg',.965)]",fr/30)
                img=base64.b64decode(uri.split(',')[1])
                p=qa/f'inspect-{fr:04d}.jpg';p.write_bytes(img)
                extra[fr]=[p,info]
            frames.append((extra[fr][0],f'{fr/30:.2f} s'))
        summary(frames,name+'.jpg',5,210)
    (qa/'positions.json').write_text(json.dumps({fr:info for fr,(p,info) in extra.items()}))
    result=dict(build=digest(),size=[W,H],beats=len(beats),snapshots=len(shots),extra=len(extra),locations=len(routes),keys=sum(map(len,routes)),reverseTests=len(tests),maxChannelDelta=max(z['maxDelta'] for z in raw),identicalPoses=all(z['samePose'] for z in raw),mismatches=mismatches,captionsTested=len(track["captions"]),captionFailures=failures,errors=errors,warnings=warnings,gpu=gpu,elapsed=round(time.time()-start,2))
    print(result,flush=True);(qa/'report.json').write_text(json.dumps(result,indent=2))
    assert not errors and not mismatches and not failures
def preview(page):
    page.evaluate('()=>{for(const s of director.starts)setTime(s);setTime(0)}')
    state=page.evaluate("""async()=>{
      const a=document.querySelector('audio')
      a.playbackRate=1; a.currentTime=0
      const record=[],samples=[],now=performance.now()
      const small=document.createElement('canvas')
      small.width=144;small.height=256
      const c=small.getContext('2d')
      let next=0,prev=-1
      await a.play()
      while(!a.ended){
        await new Promise(requestAnimationFrame)
        const frame=Math.min(1836,Math.floor(a.currentTime*30))
        if(frame===prev)continue
        const r=setTime(frame/30)
        record.push([frame,r.beat,r.word?.idx])
        if(frame>=next){
          c.drawImage(director.canvas,0,0,144,256)
          samples.push([frame,small.toDataURL('image/jpeg',.94)])
          next+=frame<150?10:30
        }
        prev=frame
      }
      return {elapsed:(performance.now()-now)/1000,record,samples,rate:a.playbackRate}
    }""")
    prints=[]
    for i,(f,url) in enumerate(state.pop('samples')):
        name=qa/f'moving-{i:03}.jpg'
        name.write_bytes(base64.b64decode(url.split(',')[1]))
        prints.append(name)
    assert state['rate']==1 and not errors
    assert {r[1] for r in state['record']}==set(range(1,21))
    state['build']=digest()
    (qa/'preview.json').write_text(json.dumps(state))
    print('Realtime preview',state['elapsed'],len(state['record']),'samples, 20 beats',len(prints),'thumbnails',errors)
def render(page):
    global proc
    result=json.load(open('qa/report.json'))
    assert not any(result[k] for k in ['errors','mismatches','captionFailures']) and result['build']==digest()
    filename='output/The_Mailed_Bank_Flow.mp4'
    assert not Path(filename).exists()
    proc=sp.Popen(['ffmpeg','-loglevel','error','-n','-f','image2pipe','-framerate','30','-vcodec','mjpeg','-i','-','-i','public/narration.m4a','-map','0:v','-map','1:a','-vf','scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-crf','15','-preset','fast','-threads','8','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-c:a','copy','-movflags','+faststart','-metadata','title=The Man Who Mailed an Entire Bank',filename],stdin=sp.PIPE)
    try:
        for j in range(0,N,60):
            page.evaluate("""async ([url,start,end])=>{
             for(let i=start;i<end;i++){
                setTime(i/30);
                let image=await new Promise(r=>director.canvas.toBlob(r,'image/jpeg',.98))
                const res=await fetch(url+'/'+i,{method:'POST',body:image})
                if(!res.ok) throw Error('capture failed '+i)
             }}""",[token,j,min(j+60,N)])
            if errors:raise RuntimeError(errors)
    finally:
        proc.stdin.close()
        ret=proc.wait()
    assert frame==N and ret==0 and not errors
    print('Rendered',N,'in',round(time.time()-start,1),'s',filename,flush=True)
    (qa/'export.json').write_text(json.dumps(dict(frames=N,gpu=gpu,errors=errors,warnings=warnings),indent=2))
if __name__=='__main__':
    srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory='dist'))
    threading.Thread(target=srv.serve_forever,daemon=True).start()
    start=time.time();errors=[];warnings=[]
    def msg(m):
        if m.type in ('error','warning'):
            (errors if m.type=='error' else warnings).append(m.text)
            if len(errors)+len(warnings)<6:print(m.type,m.text[:850],flush=True)
    with sync_playwright() as pw:
        browser=pw.chromium.launch(channel='chrome',headless=True,args=['--enable-webgl','--use-gl=angle','--use-angle=d3d11','--ignore-gpu-blocklist','--enable-gpu','--disable-background-timer-throttling','--disable-renderer-backgrounding'])
        try:
            page=browser.new_page(viewport=dict(width=W,height=H))
            page.on('requestfailed',lambda r:print(r.url,r.failure,flush=True))
            page.on('console',msg);page.on('pageerror',lambda e:errors.append(str(e)))
            page.goto('http://127.0.0.1:%d/?render=1'%srv.server_port,wait_until='domcontentloaded')
            page.wait_for_function('()=>!!(window.director||window.failure)',polling=100,timeout=60000)
            print(page.evaluate('()=>window.failure||"ready"'),errors)
            gpu=page.evaluate('()=>director.gpu');print(gpu,flush=True)
            (render if 'render' in sys.argv else preview if 'preview' in sys.argv else check)(page)
        finally:
            browser.close()
            srv.shutdown()
