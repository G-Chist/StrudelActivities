// @title MyTinySong
// @by G-Chist

setcpm(45/4)

$: n(irand(8).seg(16))
  .superimpose(x=>x.add(36).fast(2))
  .penv(1.5)
  .scale("c2:phrygian")
  .sound("tri, saw, sine")
  .crush(perlin
         .range(5,10)
         .round()
         .fast(2))
  .detune("-1, 1")
  .lpf(300).lfo().hpf(slider(100,100,400))
  .postgain(0.9)
