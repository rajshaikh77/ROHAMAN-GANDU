import {DirectorTimeline,travel,gesture,curve} from '../src/Rail.js'
import assert from 'node:assert/strict'
const rail=curve([[0,0],[.3,1],[1,2],[2,0]])
const epsilon=1e-6
assert.ok(Math.abs(2*rail(.3)[0]-rail(.3-epsilon)[0]-rail(.3+epsilon)[0])<1e-9)
assert.ok(rail(.31)[0]>1)
assert.throws(()=>curve([[0,1],[0,2]]))
assert.equal(travel(1.3),1)
assert.equal(gesture(1.12),1)
const c={duration:2,words:[{start:.8,end:1,text:'Hit'}],beats:[0,{word:0}],events:{hit:{word:0,offset:.02}}}
const keys=[0,.8,2].map(at=>({at,eye:[at,1,4],aim:[at*.7,1,0],focus:[0,1,at*.2],roll:at*.2}))
for(const [width,height] of [[1080,1920],[1080,1080],[1920,1080]]) for(const fps of [30,60]){
  const d=new DirectorTimeline(c,{width,height,fps},keys,()=>{})
  const snap=t=>{
    const s=d.setTime(t)
    return [s.camera.matrixWorld.toArray(),s.prev.matrixWorld.toArray(),s.camera.userData.focus,s.index,s.beat]
  }
  const t=[0,.79999,.8,1.4,1.99999], samples=t.map(snap)
  assert.deepEqual(t.toReversed().map(snap),samples.toReversed())
  assert.equal(d.setTime(.8).word,'Hit')
  assert.equal(d.setTime(1).word,'')
  assert.equal(d.setTime(.79).beat,0)
}
console.log('Rail, cues and seeking passed for all six format combinations')
