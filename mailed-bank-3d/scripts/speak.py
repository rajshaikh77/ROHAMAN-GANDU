from pathlib import Path
import asyncio, json, edge_tts
edge_tts.communicate.SSL_CTX.load_default_certs()
root=Path(__file__).resolve().parents[1]
story=[s.split('|')[0] for s in (root/'scripts/story.txt').read_text().splitlines()]
async def speech():
    words=[]
    mp3=bytearray()
    voice=edge_tts.Communicate(' '.join(story),'en-US-BrianNeural',rate='+6%',boundary='WordBoundary')
    async for c in voice.stream():
        if c['type']=='audio':mp3.extend(c['data'])
        elif c['type']=='WordBoundary':
            words.append({k:c[k] for k in ('text','offset','duration')})
    assert words
    (root/'audio/brian.mp3').write_bytes(mp3)
    (root/'audio/WordBoundary.json').write_text(json.dumps(words,indent=1))
    print(len(words),words[-1],flush=True)
    i=0
    for s in story:
        print(round(words[i]['offset']/1e7,2),words[i]['text'],s)
        i+=len(s.split())-int('Vernal, Utah' in s)
if __name__=='__main__':asyncio.run(speech())
