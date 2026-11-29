// @title ImmersiveHorrorSoundtrack
// @by G-Chist
setcpm(20/4)

const distanceToEnemy=slider(1,0,1)

$: n(irand(4).mul(2).segment(16))
  .clip(2)
  .superimpose(x=>x.add(36).fast(2))
  .penv(distanceToEnemy.range(0,5))
  .sometimesBy(distanceToEnemy,
    x=>x
      .ply(3)
      .lpf(100)
  )
  .scale("c2:phrygian")
  .sound("tri, sine")
  .crush(distanceToEnemy.range(12,4))
  .detune(distanceToEnemy.range(0,-1))
  .delay(1)
  .room(distanceToEnemy)
  .hpf(distanceToEnemy.range(400,100))
  .postgain(0.2)
