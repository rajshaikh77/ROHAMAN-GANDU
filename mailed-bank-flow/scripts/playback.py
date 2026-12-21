"""Read-only 1x transport check. Use alongside a full viewing with sound."""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright

p=argparse.ArgumentParser(description=__doc__)
p.add_argument('video',type=Path)
a=p.parse_args()
if a.video.suffix.lower()!='.mp4' or not a.video.is_file():raise ValueError('Supply a local MP4')
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome',headless=True)
    try:
        page=browser.new_page()
        page.goto(a.video.resolve().as_uri(),wait_until='domcontentloaded')
        page.wait_for_selector('video')
        info=page.evaluate("""async()=>{
          const v=document.querySelector('video')
          v.pause(); v.playbackRate=1
          if(v.readyState<3) await new Promise(resolve=>v.addEventListener('canplay',resolve,{once:true}))
          await v.play()
          await new Promise(resolve=>setTimeout(resolve,500))
          v.pause()
          const seek=new Promise(resolve=>v.addEventListener('seeked',resolve,{once:true}))
          v.currentTime=0
          await seek
          await new Promise(resolve=>setTimeout(resolve,180))
          const first=v.getVideoPlaybackQuality()
          let stalls=0
          v.onwaiting=()=>{if(v.currentTime>.15)stalls++}
          const start=performance.now()
          const done=new Promise((resolve,reject)=>{
            v.onended=resolve;v.onerror=()=>reject(new Error('playback failed'))
            setTimeout(()=>reject(new Error('playback timed out')),1000*(v.duration||120)+15000)
          })
          await v.play(); await done
          const q=v.getVideoPlaybackQuality()
          return {seconds:v.duration,rate:v.playbackRate,elapsed:(performance.now()-start)/1000,
            dropped:q.droppedVideoFrames-first.droppedVideoFrames,
            frames:q.totalVideoFrames-first.totalVideoFrames,stalls,
            width:v.videoWidth,height:v.videoHeight,audioBytes:v.webkitAudioDecodedByteCount}
        }""")
        print(info)
        assert info['rate']==1 and info['frames']>0 and info['audioBytes']>0
        if info['stalls'] or info['dropped']:print('Repeat playback locally and investigate load or missed frames.')
    finally:
        browser.close()
