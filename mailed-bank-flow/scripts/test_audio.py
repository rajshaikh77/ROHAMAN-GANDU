"""Validate this recording's cue mapping, edit and stereo mix."""
from pathlib import Path
from clock import audit,decode,RATE
import json,hashlib
t=json.loads(Path('public/timings.json').read_text())
x=decode('audio/voiceover.wav')
assert hashlib.sha256(Path('audio/voiceover.wav').read_bytes()).hexdigest()=='e0c12d8b6167647da4e6b1b60b741772d75e556b31fed0f80402ee556f391806'
assert len(x)==t['totalFrames']*RATE//30
assert len(t['captions'])==191 and len(t['words'])==190
assert all(0<=w['start']<w['end']<=t['duration'] for w in t['captions'])
assert ' '.join(w['text'] for w in t['captions'])==' '.join(b['text'] for b in t['beats'])
assert t['events']['slam']==t['slam']==t['words'][-1]['start']+.38
meter=json.loads(Path('audio/loudness.json').read_text())
assert abs(float(meter['input_i'])+14)<.2 and float(meter['input_tp'])< -1
words=[(round(w['start']*RATE),round(w['end']*RATE),w['text']) for w in t['words']]
print(audit(x,words))
print('Verified speech hash, duration, wording, events and AAC levels.')
