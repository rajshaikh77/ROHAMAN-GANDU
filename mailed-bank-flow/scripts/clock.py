"""Create and audit a speech clock. All cuts use original, decoded seconds."""
import argparse, asyncio, json, math, subprocess, wave
from pathlib import Path
import numpy as np

RATE=48000

def save(path,x):
    Path(path).write_text(json.dumps(x,ensure_ascii=False,indent=2),encoding='utf8')

async def record(folder,voice):
    import edge_tts
    words=[]
    script=(folder/'script.txt').read_text(encoding='utf-8-sig')
    if (folder/'raw.json').exists():
        raise FileExistsError('Keep takes separate')
    speak=edge_tts.Communicate(script,voice,rate='+0%',boundary='WordBoundary')
    with (folder/'raw.mp3').open('xb') as fp:
        async for chunk in speak.stream():
            if chunk['type']=='audio': fp.write(chunk['data'])
            if chunk['type']=='WordBoundary': words.append(chunk)
    if not words: raise ValueError('No word boundaries')
    save(folder/'raw.json',dict(voice=voice,rate='+0%',script=script,words=words))

def decode(path):
    return np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',str(path),'-vn','-ac','1',
        '-ar',str(RATE),'-f','s16le','-']),dtype='<i2')

def write_wave(path,x):
    with wave.open(str(path),'wb') as f:
        f.setparams((1,2,RATE,0,'NONE','NONE'))
        f.writeframes(x.astype('<i2').tobytes())

def silence(x):
    # 10 ms RMS windows. Long quiet stretches are review candidates only.
    block=RATE//100
    rms=np.sqrt(np.mean(np.pad(x.astype(float)**2,(0,(-len(x))%block)).reshape(-1,block),axis=1))
    bounds=np.flatnonzero(np.diff(np.r_[False,rms<32768*10**(-42/20),False].astype(int)))
    return [(int(i*block),min(len(x),int(j*block))) for i,j in bounds.reshape(-1,2)]

def audit(x,words):
    return dict(duration=len(x)/RATE,
        quiet=[[a/RATE,b/RATE] for a,b in silence(x) if b-a>=.60*RATE],
        wordGaps=[[a/RATE,b/RATE] for a,b in zip([0]+[b for a,b,w in words],
                    [a for a,b,w in words]+[len(x)]) if b-a>=.60*RATE])

def edit(x,raw,plan):
    offset=round(plan.get('delay',0)*RATE)
    words=[(round(w['offset']*RATE/1e7)+offset,
            round((w['offset']+w['duration'])*RATE/1e7)+offset,w['text']) for w in raw]
    if not words or any(a<0 or b<=a or b>len(x) or not w.strip() or (i and words[i-1][0]>=a)
                         for i,(a,b,w) in enumerate(words)):
        raise ValueError('Check boundary order, delay and decoded length')
    cuts=[(round(a*RATE),round(b*RATE)) for a,b in plan.get('cuts',[])]
    quiet=silence(x)
    cursor=0
    chunks=[]
    for a,b in cuts:
        if not (cursor<=a<b<=len(x)) or any(i<b and j>a for i,j,_ in words):
            raise ValueError('Cuts must be ordered, disjoint and outside speech')
        if not any(i<=a and j>=b for i,j in quiet):
            raise ValueError('Edit outside measured quiet region')
        chunks.append(x[cursor:a])
        cursor=b
    out=np.concatenate(chunks+[x[cursor:]])
    def remap(s):
        return s-sum(b-a for a,b in cuts if b<=s)
    final=[(remap(a),remap(b),w) for a,b,w in words]
    captions=[dict(text=w,start=a/RATE,end=min(b,final[i+1][0] if i+1<len(final) else len(out))/RATE)
              for i,(a,b,w) in enumerate(final)]
    clock=dict(duration=len(out)/RATE,words=captions,beats=plan.get('beats',[0]),events=plan.get('events',{}))
    for ref in list(clock['events'].values())+clock['beats']:
        anchor(clock,ref)
    return out,clock,dict(original=audit(x,words),edited=audit(out,final),edits=plan)

def anchor(clock,ref):
    if ref=='end':return clock['duration']
    if ref==0:return 0
    if not isinstance(ref,dict) or not 0<=ref['word']<len(clock['words']):raise ValueError('Use a word anchor')
    t=clock['words'][ref['word']][ref.get('edge','start')]+ref.get('offset',0)
    if not 0<=t<=clock['duration']:raise ValueError('Cue outside final clock')
    return t

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('take',type=Path)
    p.add_argument('--record',metavar='VOICE')
    args=p.parse_args()
    d=args.take
    if args.record: asyncio.run(record(d,args.record))
    def read(file): return json.loads((d/file).read_text(encoding='utf-8-sig'))
    pcm=decode(d/'raw.mp3')
    out,clock,report=edit(pcm,read('raw.json')['words'],read('plan.json'))
    write_wave(d/'dry.wav',out)
    save(d/'review.json',report)
    save('public/timings.json',clock)
    print('Review the entire dry.wav and',d/'review.json')
    print(report['edited'])
