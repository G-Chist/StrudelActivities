// @title MyTinySong
// @by G-Chist
$: n("8 5 0 3")
  .superimpose(x=>x.add(36).fast(2))
  .penv(1.5)
  .sometimes(
    x=>x
      .ply(4)
      .lpf(200)
  )
  .scale("c2:phrygian")
  .sound("tri, sine")
  .crush(perlin
         .range(5,10)
         .round()
         .fast(16)
        )
  .detune("-0.5, 0.5")
  .delay(1)
  .lpf(300)
  .lfo()
  .hpf(slider(100,100,400))
  .postgain(0.3)
