setcpm(45/4)

const lead_scale = "G3:minor"

//const wubzometer = slider(3.68,0,16).segment(4)

const wubzometer = sine.range(2,8).segment(7).slow(4)

const wubzdepth = slider(0.37,0,1)

$: n(`
[0 8  5  3  0  7  5  3],
[8 16 11 9  6  13 11 9]
`).slow(2)
  .attack(0.05)
  .decay(0.1)
  .sustain(0.5)
  .release(0.1)
  .penv("10").pattack(0.2)
  .scale(lead_scale).transpose(-12)
  .lpf(2600).lfo({rate: wubzometer, depth: wubzdepth})
  .s("[saw, sine:0:0.5, pink:1:0.25]")
  .distort(3)
  .distorttype("chebyshev, fold")
  .lpf(900)
  .hpf(2000)
  .room(0.5)
  .roomsize(3)
  ._scope()
.postgain(0.06)
