"""Add a list of local foley or music files to dry.wav. Preserve sample count."""
import json, subprocess, re, sys
from pathlib import Path
import numpy as np
from clock import RATE,decode,anchor,write_wave

def normalize(x):
    def run(chain):
        return subprocess.run(['ffmpeg','-hide_banner','-f','f32le','-ar',str(RATE),'-ac','1','-i','-',
            '-af',chain,'-ar',str(RATE),'-f','s16le','-'],input=x.astype('<f4').tobytes(),
            stdout=subprocess.PIPE,stderr=subprocess.PIPE,check=True)
    base='loudnorm=I=-14:TP=-1.5:LRA=9'
    info=run(base+':print_format=json').stderr.decode(errors='replace')
    meter=json.loads(re.findall(r'\{[^{}]+\}',info)[-1])
    terms=['measured_'+name+'='+meter['input_'+name] for name in ('i','lra','tp','thresh')]
    result=run(base+':linear=true:offset='+meter['target_offset']+':'+':'.join(terms))
    y=np.frombuffer(result.stdout,dtype='<i2')
    if abs(len(y)-len(x))>RATE*.02:raise ValueError('Unexpected duration change')
    return np.pad(y[:len(x)],(0,max(0,len(x)-len(y))))

if __name__=='__main__':
    take=Path(sys.argv[1])
    clock=json.loads(Path('public/timings.json').read_text(encoding='utf8'))
    x=decode(take/'dry.wav').astype(float)/32768
    assert len(x)==round(clock['duration']*RATE)
    cues=take/'sounds.json'
    for fx in json.loads(cues.read_text(encoding='utf-8-sig')) if cues.exists() else []:
        t=anchor(clock,clock['events'][fx['event']])-fx.get('attack',0)
        first=round(t*RATE)
        sample=decode(take/fx['file']).astype(float)*10**(fx['db']/20)/32768
        if first<0 or first+len(sample)>len(x):raise ValueError('Check sound tail or pre-roll')
        x[first:first+len(sample)]+=sample
    write_wave('public/mix.wav',normalize(x))
