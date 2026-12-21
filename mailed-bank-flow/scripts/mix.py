"""Rebuild captions, edit list and audio from the saved Edge WordBoundary stream."""
from pathlib import Path
import json, numpy as np, subprocess as sp, os, math, re
os.chdir(Path(__file__).resolve().parents[1])
R=48000
def ff(*ar):return sp.run(['ffmpeg','-hide_banner','-nostats','-y',*ar],capture_output=True,check=True)
def dump(p,obj):Path(p).write_text(json.dumps(obj,indent=2))
def save(p,s):
    import wave
    with wave.open(p,'wb') as f:
        f.setparams((s.shape[1] if s.ndim>1 else 1,2,R,0,'NONE',''))
        f.writeframes((s.clip(-1,1)*32767).astype('<i2').tobytes())
raw=json.load(open('audio/WordBoundary.json'))
voice=np.frombuffer(ff('-i','audio/brian.mp3','-ac','1','-ar',str(R),'-f','f32le','-').stdout,np.float32)
# Measure MP3 decoder delay against the voice's clean post-pause consonants.
anchors=[]
for a,b in zip(raw,raw[1:]):
    if b['offset']-a['offset']-a['duration']>2e6:
        t=b['offset']/1e7
        anchors.append([t,t+np.flatnonzero(abs(voice[int((t-.10)*R):])>.007)[0]/R-.10])
anchors=np.array(anchors)
slope,intercept=np.polyfit(*anchors.T,1)
print('Decode alignment',slope,intercept,'max error',np.max(abs(anchors[:,0]*slope+intercept-anchors[:,1])))
def at(t):return t/1e7*slope+intercept
trim=.174
ex=[(92,.14),(124,.13),(174,.15),(181,.42)]
for i,d in reversed(ex):
    k=round((at(raw[i]['offset'])-.14)*R)
    voice=np.concatenate((voice[:k],np.zeros(round(d*R)),voice[k:]))
voice=voice[round(trim*R):]
story=[s.split('|') for s in Path('scripts/story.txt').read_text().splitlines()]
words=[];beats=[];idx=0
for j,(line,dir) in enumerate(story,1):
    start=len(words)
    for token in line.replace('Vernal, Utah,','Vernal,~Utah,').split():
        b=raw[idx]
        assert token.replace('~',' ').strip('.,')==b['text'],(b,token)
        shift=sum(d for i,d in ex if idx>=i)-trim
        w=at(b['offset'])+shift; e=at(b['offset']+b['duration'])+shift
        words.append(dict(text=token.replace('~',' '),start=round(w,5),end=round(e,5),beat=j))
        idx+=1
    beats.append(dict(id=j,text=line,direction=dir,start=round(words[start]['start']*30)/30 if j>1 else 0,first=start,last=idx-1))
assert idx==len(raw)
frames=math.ceil((words[-1]['end']+1.06)*30)
duration=frames/30
N=frames*1600
voice=np.pad(voice,(0,N-len(voice)))
md=['# The Man Who Mailed an Entire Bank','','Vernal, Utah, 1916  |  1080 × 1920  |  30 fps  |  Brian, en-US','',
'The postage covered the facing bricks. The postman, expressions, crossed letters and final impression are visual jokes. The postage rule concerns one sender and one recipient on the same day.','',
'Historical sources  ·  [Smithsonian collection record](https://postalmuseum.si.edu/object/npm_2022.2007.1)  ·  [Parcel Post exhibition](https://postalmuseum.si.edu/exhibition/reaching-rural-america-past-exhibits/precious-packages-americas-parcel-post-service)','',
'| Shot | In–out (s) | Narration | Blocking and camera |','|---|---|---|---|']
for j,b in enumerate(beats):
    b['end']=beats[j+1]['start'] if j+1<len(beats) else duration
    assert 2<=b['end']-b['start']<=5
    md.append(f"| {j+1:02} | {b['start']:.2f}–{b['end']:.2f} | {b['text']} | {b['direction']} |")
    print(j+1,round(b['start'],2),round(b['end']-b['start'],2))
Path('script_and_beats.md').write_text('\n'.join(md),encoding='utf8')
rng=np.random.default_rng(1916)
fx=np.zeros((N,2)); music=fx.copy()
def put(t,a,vol,pan=0,bus=fx):
    k=round(t*R);s=a[:N-k]*vol
    bus[k:k+len(s)]+=s[:,None]*np.sqrt([1-pan,1+pan])
def time(d):return np.arange(round(d*R))/R
def noise(x,n):
    return np.convolve(rng.normal(size=len(x)),np.ones(n)/np.sqrt(n),'same')
def tap(t,p=115,v=.09,pan=0):
    x=time(.29)
    y=(np.sin((p*x+.72*(1-np.exp(-x*55)))*6.283)+.46*np.sin(x*p*13.3))*np.exp(-29*x)+.65*noise(x,6)*np.exp(-110*x)
    put(t,y,v,pan)
def ping(t,p=921,v=.04,pan=.1):
    x=time(.8)
    put(t,sum(np.sin(6.283*f*p*x)*a*np.exp(-x*f*6) for f,a in [(1,1),(2.04,.42),(3.43,.23)]),v,pan)
def rush(t,d=.32,v=.025):
    x=time(d)
    put(t-d*.56,(noise(x,58)*.9+noise(x,5)*.25)*np.sin(np.pi*x/d)**2,v)
def pluck(t,p,v,pan):
    x=time(.64)
    y=sum(a*np.sin(x*6.283*p*f)*np.exp(-x*(7+f*2)) for f,a in [(1,1),(2,.56),(3,.23),(4,.12)])
    put(t,y*(1-np.exp(-x*350)),v,pan,music)
def hit(i):return words[i]['start']
def bt(i,u=0):
    b=beats[i-1];return b['start']+u*(b['end']-b['start'])
# Staccato string/bass score, 112 bpm, with rests for the punchlines.
chords=[(50,57,65,69),(46,53,62,65),(55,62,67,70),(45,52,61,64)]
for z,t in enumerate(np.arange(.08,duration,60/112/2)):
    if hit(91)<t<hit(94) or hit(123)<t<hit(125) or hit(180)<t:continue
    ch=chords[z//8%4]
    pitch=ch[[0,2,1,3,0,1,2,3][z%8]]
    if z%8 in (1,5,7) and (z//8%3!=2 or z%8==5):continue
    pluck(t,440*2**((pitch-69)/12),.037 if z%4==0 else .023,(-1)**z*.26)
    if z%4==2:tap(t,540,.009,-.3)
# Visual contacts, sound onsets and camera landings share the same seconds.
marks=dict(brick=.278,cancel=hit(10),bell=19.29,price=hit(47),word=hit(93),
    crate=34.72,ding=35.53,flag=hit(157),slam=hit(189)+.38,
    coins=[hit(47)+.107*j for j in range(4)],
    pack=[32.06+j*.156 for j in range(10)],
    stacks=[39.18+j*.30 for j in range(7)],count=[53.12,54.08,54.72])
tap(marks['brick'],78,.158);tap(.305,179,.052);rush(.65,.33,.013)
rush(2.24,.24,.015);tap(hit(10),106,.149);ping(hit(10)+.034,1150,.033)
for t in [3.29,6.98,9.35,12.95,16.31,18.65,22.06,24.66,26.95,29.54,31.73,34.28,37.41,41.80,45.21,48.18,52.56,55.63,58.17]:
    rush(t,.25+(.12 if t in [6.98,34.28,41.8] else 0),.012 if t not in [3.29,18.65,41.80,48.18] else .019)
for j in range(7):tap(7.21+j*.16+.008*j*j,125+5*j,.036,-.25+j*.07)
rush(8.81,.63,.021)
for j in range(5):tap(10.34+.205*j,143+j*8,.048,.23)
rush(13.3,.36,.017)
for j,t in enumerate(marks['coins']):ping(t,778+j*122,.032,-.18);tap(t,283,.031,-.17)
rush(17.19,.32,.014);ping(marks['bell'],870,.041)
rush(22.68,.28,.022);tap(25.77,294,.048);ping(hit(93),1108,.041)
for t in [30.3,30.69,31.08]:rush(t,.26,.023)
for j,t in enumerate(marks['pack']):tap(t,139+j*6,.067,(j%5-2)*.18)
tap(33.77,201,.062);tap(marks['crate'],76,.128);tap(34.84,249,.043)
ping(marks['ding'],1244,.046)
for j,t in enumerate(marks['stacks']):
    tap(t,158-j*11,.061+.007*j,-.24)
    tap(t+.063,187-j*9,.057+.006*j,.24)
for j in range(11):
    tap(41.98+j*.31,102,.043);tap(42.08+j*.31,161,.026)
rush(46.21,.46,.034);rush(47.17,.37,.038)
tap(48.65,200,.048);tap(marks['flag'],340,.062)
for t in marks['count']:tap(t,256,.062)
for j in range(12):tap(55.87+j*.102,193-j*6,.045)
tap(57.11,121,.081);rush(58.61,.39,.018)
slam=hit(189)+.38
rush(slam-.12,.29,.042);tap(slam,60,.22);tap(slam+.018,144,.125)
for j,p in enumerate([587,740,880,1174]):ping(slam+.07+j*.055,p,.054)
for p in [147,220,293]:pluck(slam+.08,p,.054,0)
music*=np.minimum(1,np.arange(N)[::-1]/(R*.3))[:,None]
bed=music+fx
save('audio/voiceover.wav',voice);save('audio/score_and_foley.wav',bed)
save('audio/mix.wav',(voice[:,None]+bed)*.89)
norm='loudnorm=I=-14:TP=-1.6:LRA=7:print_format=json'
def measure(p):
    msg=ff('-i',p,'-af',norm,'-f','null','-').stderr.decode()
    return json.JSONDecoder().raw_decode(msg[msg.rindex('{'):])[0]
st=measure('audio/mix.wav')
norm+=''.join(':measured_'+p+'='+st['input_'+p.lower()] for p in ('I','TP','LRA','thresh'))+':offset='+st['target_offset']+':linear=true'
ff('-i','audio/mix.wav','-af',norm,'-ar','48000','-c:a','pcm_s24le','audio/master.wav')
ff('-i','audio/master.wav','-c:a','aac','-b:a','224k','public/narration.m4a')
stats=measure('public/narration.m4a')
print(duration,frames,stats)
dump('audio/loudness.json',stats)
# The synthesizer grouped the place name into one event. The silent gap
# ends 350 ms into the event in this recording. Preserve both representations.
captions=[dict(w) for w in words]
place=captions[14]
assert place['text']=='Vernal, Utah,'
captions[14:15]=[dict(place,text='Vernal,',end=place['start']+.28),dict(place,text='Utah,',start=place['start']+.35)]
dump('public/timings.json',dict(events=marks,captions=captions,voice='en-US-BrianNeural',fps=30,width=1080,height=1920,totalFrames=frames,duration=duration,words=words,beats=beats,slam=slam,alignment=dict(slope=slope,offset=intercept,trim=trim,pauses=ex)))
