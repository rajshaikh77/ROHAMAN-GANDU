"""Run in the film root after npm run build. Check a known build before encoding."""
import base64, functools, hashlib, http.server, io, json, math, random, re, subprocess, sys, threading
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
import numpy as np
from clock import RATE, save, write_wave

DIST=Path('dist')
QA=Path('qa')
class Server(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass

def digest():
    h=hashlib.sha256()
    for p in sorted(DIST.rglob('*')):
        if p.is_file():
            h.update(str(p).encode())
            h.update(p.read_bytes())
    return h.hexdigest()

def verify(path,w,h,fps,count):
    meta=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-of','json',path]))
    video=next(s for s in meta['streams'] if s['codec_type']=='video')
    audio=next(s for s in meta['streams'] if s['codec_type']=='audio')
    assert [video[k] for k in ('codec_name','width','height','pix_fmt','avg_frame_rate','nb_frames')]==['h264',w,h,'yuv420p',f'{fps}/1',str(count)]
    assert audio['codec_name']=='aac' and audio['sample_rate']=='48000'
    for s in (audio,video):
        assert abs(float(s['start_time']))<1/fps and abs(float(s['duration'])-count/fps)<1/fps+.001
    with path.open('rb') as f:
        head=f.read(2**20)
        assert 0<head.find(b'moov')<head.find(b'mdat')
    check=subprocess.run(['ffmpeg','-hide_banner','-xerror','-i',path,'-af',
        'loudnorm=I=-14:TP=-1.5:LRA=9:print_format=json','-f','null','-'],stderr=subprocess.PIPE,check=True)
    meter=json.loads(re.findall(r'\{[^{}]+\}',check.stderr.decode(errors='replace'))[-1])
    print('Decoded',count,'frames. LUFS',meter['input_i'],'dBTP',meter['input_tp'])
    save(path.with_suffix('.probe.json'),dict(streams=meta['streams'],meter=meter,faststart=True))
    if path.name!='fixture.mp4' and (abs(float(meter['input_i'])+14)>1 or float(meter['input_tp'])>-1):
        raise ValueError('Review mix and AAC headroom')

def run(page,mode,errors):
    try:
        page.wait_for_function('Boolean(window.studio || window.failure)',polling=100,timeout=60000)
    except Exception as exc:
        raise RuntimeError('WebGL startup failed',page.url,errors) from exc
    if page.evaluate('window.failure'):raise RuntimeError(page.evaluate('window.failure'))
    fmt,clock,beats,events,gpu=page.evaluate('[studio.format,studio.clock,studio.beats,studio.events,studio.gpu]')
    w,h,fps=[fmt[key] for key in ('width','height','fps')]
    assert fmt==json.loads(Path('format.json').read_text())
    assert clock==json.loads(Path('public/timings.json').read_text(encoding='utf8'))
    duration=clock['duration']
    count=math.ceil(duration*fps-1e-8)
    words=clock['words']
    print(gpu,w,h,fps,count,flush=True)
    QA.mkdir(exist_ok=True)
    build=digest()
    def capture(i,png=False):
        t=i/fps
        state,data=page.evaluate("""([t,png])=>{
          const state=studio.draw(t)
          const img=document.querySelector('canvas').toDataURL(png?'image/png':'image/jpeg',.985)
          return [state,img.split(',')[1]]
        }""",[t,png])
        if errors:raise RuntimeError(errors)
        expected=next((j for j,x in enumerate(words) if x['start']<=t<x['end']),-1)
        assert state['index']==expected and state['beat']==sum(b<=t for b in beats)-1,(t,state)
        img=base64.b64decode(data)
        if png:assert Image.open(io.BytesIO(img)).size==(w,h)
        return img,state

    if mode=='qa':
        frames={0,count-1}
        frames.update(range(0,min(count,5*fps),max(1,fps//6)))
        for a,b in zip(beats,beats[1:]+[duration]):
            frames.update(math.ceil(fps*t) for t in (a,(a+b)/2,b-1/fps))
            frames.update(math.ceil(a*fps)+j for j in range(-3,4))
        for t in events.values():frames.update(round(t*fps)+j for j in [-1,0,1])
        for x in words:
            a=math.ceil(x['start']*fps)
            assert a/fps<x['end'],('No readable frame',x)
            frames.add(a)
        ordered=sorted(i for i in frames if 0<=i<count)
        seen={}
        for i in ordered:
            data,state=capture(i,True)
            (QA/f'frame-{i:05}.png').write_bytes(data)
            seen[i]=dict(hash=hashlib.sha256(data).hexdigest(),state=state)
        for i in ordered[::-1]+random.Random(7).sample(ordered,min(10,len(ordered))):
            data,state=capture(i,True)
            if seen[i]!=dict(hash=hashlib.sha256(data).hexdigest(),state=state):
                raise ValueError(f'Seek mismatch at {i}')
        save(QA/'checks.json',dict(build=build,frames=seen,gpu=gpu,errors=errors))
        print('QA passed for',len(ordered),'distinct frames, reverse and random seeks')
        return

    assert build==json.loads((QA/'checks.json').read_text())['build'],'Repeat QA on this build'
    out=Path('output')
    out.mkdir(exist_ok=True)
    path=out/('fixture.mp4' if clock.get('fixture') else 'film.mp4')
    if path.exists():raise FileExistsError('Keep original outputs. Version this folder or rename the prior test.')
    sound=DIST/'mix.wav'
    if clock.get('fixture'):
        sound=QA/'test.wav'
        x=np.zeros(round(RATE*duration))
        dt=np.arange(RATE//6)/RATE
        for i,t in enumerate(events.values()):
            start=round(t*RATE)
            x[start:start+len(dt)]=9500*np.exp(-dt*32)*np.sin(2*np.pi*(380+95*i)*dt)
        write_wave(sound,x)
    else:
        import wave
        with wave.open(str(sound)) as f:
            assert f.getframerate()==RATE and abs(f.getnframes()/RATE-duration)<1/RATE
        assert sound.read_bytes()==Path('public/mix.wav').read_bytes()
    params=['ffmpeg','-v','error','-n','-f','image2pipe','-framerate',str(fps),'-vcodec','mjpeg','-i','-',
        '-i',sound,'-map','0:v','-map','1:a','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
        '-color_primaries','bt709','-colorspace','bt709','-color_trc','bt709','-c:v','libx264','-threads','6',
        '-preset','fast','-crf','15','-c:a','aac','-b:a','192k','-af',f'apad,atrim=duration={count/fps}',
        '-ar','48000','-movflags','+faststart',path]
    with subprocess.Popen(params,stdin=subprocess.PIPE) as proc:
        for i in range(count):
            proc.stdin.write(capture(i)[0])
            if i%150==0:print(i,'/',count,flush=True)
        proc.stdin.close()
        if proc.wait():raise RuntimeError('Encoder failed')
    verify(path,w,h,fps,count)

if __name__=='__main__':
    mode=sys.argv[1]
    assert mode in ('qa','render') and (DIST/'index.html').exists()
    handler=functools.partial(Server,directory=str(DIST))
    with http.server.ThreadingHTTPServer(('127.0.0.1',0),handler) as server, sync_playwright() as pw:
        threading.Thread(target=server.serve_forever,daemon=True).start()
        flags=['--enable-webgl','--use-gl=angle','--use-angle=swiftshader' if '--software' in sys.argv else '--use-angle=d3d11']
        browser=pw.chromium.launch(channel='chrome',headless=True,args=flags)
        errors=[]
        try:
            page=browser.new_page()
            page.on('pageerror',lambda e:errors.append(str(e)))
            page.on('requestfailed',lambda r:errors.append(r.url+' '+str(r.failure)))
            page.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
            page.goto(f'http://127.0.0.1:{server.server_port}/')
            run(page,mode,errors)
            if errors: raise RuntimeError(errors)
        finally:
            browser.close()
            server.shutdown()
