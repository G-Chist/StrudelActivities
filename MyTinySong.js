// @title MyTinySong
// @by G-Chist
$: n("8 5 0 3")
  .superimpose(x=>x.add(36).fast(2))
  .penv(0.5)
  .sometimes(
    x=>x
      .ply(2)
      .lpf(600)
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
  .hpf(slider(100,100,400))
  .postgain(0.1)

/* random version:
// @title MyTinySong
// @by G-Chist
$: n(irand(8).segment(4))
  .superimpose(x=>x.add(36).fast(2))
  .penv(0.5)
  .sometimes(
    x=>x
      .ply(2)
      .lpf(600)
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
  .hpf(slider(100,100,400))
  .postgain(0.05)

*/
