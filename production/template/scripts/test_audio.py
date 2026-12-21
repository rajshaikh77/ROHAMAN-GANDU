import tempfile
from pathlib import Path
import numpy as np
from clock import RATE,edit,anchor,write_wave,decode
from mix import normalize
x=np.zeros(RATE*5,dtype='<i2')
tone=(8000*np.sin(2*np.pi*300*np.arange(RATE)/RATE)).astype('<i2')
x[:RATE]=tone
x[2*RATE:3*RATE]=tone
x[4*RATE:]=tone
raw=[dict(text='tone',offset=i*10000000,duration=10000000) for i in (0,2,4)]
ref={'word':2,'offset':.04}
plan={'cuts':[[1.1,1.8],[3.2,3.8]],'events':{'impact':ref},'beats':[0,{'word':1}]}
y,c,r=edit(x,raw,plan)
assert c['duration']==3.7 and c['words'][1]['start']==1.3
assert abs(anchor(c,ref)-2.74)<1e-9 and len(r['original']['quiet'])==2 and not r['edited']['quiet']
assert np.array_equal(y[-RATE:],tone)
try: edit(x,raw,{'cuts':[[.8,1.5]]})
except ValueError: pass
else: raise AssertionError('Cut into speech accepted')
with tempfile.TemporaryDirectory() as d:
    wav=Path(d)/'test.wav'
    write_wave(wav,normalize(y.astype(float)/32768))
    assert len(decode(wav))==len(y)
print('Silence review, rejected speech cut, remap, contact and two-pass normalization passed')
