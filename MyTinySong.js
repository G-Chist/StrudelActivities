// @title MyTinySong
// @by G-Chist

samples('github:yaxu/clean-breaks')

const amenbrotha = s("amen/4").fast(1.0)
.fit()
.chop(16)
.cut(1)
.clip(slider(1.4,0.2,1.4))
.distort(sine.range(1.1,1.2))
.room(slider(2,0,2))
.ply("<1 2 4>")
.distorttype("sinefold")
.postgain(sine.range(0.1,0.3).fast(4))
.djf(slider(0.4904,0.2,0.8))

$: n(irand(8).seg(8))
  .superimpose(x=>x.add(24).fast(2))
  .penv(0.5)
  .scale("c2:minor")
  .sound("tri, sine").crush(perlin.range(5,15).round().slow(8))
  .lpf(500)
  .postgain(1.0)

$: amenbrotha._spectrum()
