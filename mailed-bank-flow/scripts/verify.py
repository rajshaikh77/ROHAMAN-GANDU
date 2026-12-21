"""Check frame cadence, metadata, mix, AAC equivalence and rendered caption regions."""
import json, os, subprocess as sp, numpy as np, hashlib
from pathlib import Path
from PIL import Image
os.chdir(Path(__file__).resolve().parents[1])
path=Path('output/The_Mailed_Bank_Flow.mp4')
def probe(*args):
    return json.loads(sp.check_output(['ffprobe','-v','error','-of','json',*args,str(path)]))
def bytesout(*args):
    return sp.check_output(['ffmpeg','-nostdin','-loglevel','error',*args])
src=json.load(open('public/timings.json'))
streams=probe('-show_streams','-show_format')
v,a=streams['streams']
assert (v['codec_name'],v['width'],v['height'],v['avg_frame_rate'],v['pix_fmt'],a['codec_name'])==('h264',1080,1920,'30/1','yuv420p','aac')
assert int(v['nb_frames'])==src['totalFrames']
assert float(v['start_time'])==float(a['start_time'])==0
assert abs(float(a['duration'])-float(v['duration']))<1/30
data=path.read_bytes()
assert 0<data.find(b'moov')<data.find(b'mdat')
pts=sorted(float(p['pts_time']) for p in probe('-select_streams','v','-show_entries','packet=pts_time','-show_packets')['packets'])
assert max(abs(t-i/30) for i,t in enumerate(pts))<.00001
def pcm(p):return bytesout('-i',str(p),'-vn','-f','s16le','-')
assert pcm('public/narration.m4a')==pcm(path)
# Compare all 62 reference renders against the exact corresponding decoded frame.
ref={0:Path('qa/beat01_00.jpg'),round((src['duration']-.17)*30):Path('qa/beat20_61.jpg')}
for j,b in enumerate(src['beats']):
    for i,q in enumerate([.2,.58,.86]):
        ref[round(30*(b['start']+(b['end']-b['start'])*q))]=Path(f"qa/beat{j+1:02}_{j*3+i+1:02}.jpg")
err=[];motion=[];prev=None
p=sp.Popen(['ffmpeg','-nostdin','-v','error','-xerror','-i',str(path),'-vf','scale=270:480:flags=area','-pix_fmt','rgb24','-f','rawvideo','-'],stdout=sp.PIPE)
for i in range(src['totalFrames']):
    image=np.frombuffer(p.stdout.read(270*480*3),dtype='uint8').reshape(480,270,3).astype('float32')
    assert image.std()>8
    if prev is not None:motion.append(float(abs(prev-image).mean()))
    prev=image
    if i in ref:
        check=np.asarray(Image.open(ref[i]).resize((270,480),Image.Resampling.BOX),dtype='float32')
        err.append(float(abs(check[319:357]-image[319:357]).mean()))
assert not p.stdout.read() and p.wait()==0 and len(err)==62
measure=sp.run(['ffmpeg','-hide_banner','-nostats','-i',str(path),'-vn','-af','loudnorm=I=-14:TP=-1.6:print_format=json','-f','null','-'],capture_output=True).stderr.decode()
loud=json.JSONDecoder().raw_decode(measure[measure.rindex('{'):])[0]
info=dict(file=str(path),bytes=len(data),sha256=hashlib.sha256(data).hexdigest(),video=v['codec_name'],fps=v['avg_frame_rate'],dimensions=[v['width'],v['height']],audio=a['codec_name'],audioHz=a['sample_rate'],audioChannels=a['channels'],videoSeconds=v['duration'],audioSeconds=a['duration'],LUFS=loud['input_i'],dBTP=loud['input_tp'],faststart=True,identicalAudio=True,frames=len(pts),cadence='CFR',referenceFrames=len(err),maxCaptionBandRGBError=max(err),consecutiveDuplicates=motion.count(0.0))
print(json.dumps(info,indent=2))
Path('qa/final.json').write_text(json.dumps(info,indent=2))
assert max(err)<7 and abs(float(info['LUFS'])+14)<.2
