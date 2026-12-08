import {camAt} from './src/engine/camera/camera';
import {SHOT_START} from './src/videos/04_kunci_laci_v1/timeline';
const shots = Object.entries(SHOT_START).sort((a,b)=>a[1]-b[1]);
for (let i=0;i<shots.length;i++){
  const [name, start] = shots[i];
  const end = i+1<shots.length ? shots[i+1][1] : 1674;
  const mid = Math.floor((start+end)/2);
  const c = camAt(mid/30);
  console.log(`${name} mid f${mid} cam=(${c.p.x.toFixed(2)},${c.p.y.toFixed(2)},${c.p.z.toFixed(2)}) fov=${c.fov.toFixed(1)}`);
}
