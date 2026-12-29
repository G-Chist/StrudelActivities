setcpm(30)

// cursor parking below

// cursor parking above

const leadGain = slider(1.024,0,4)
const drumGain = slider(0,0,4)
const bassGain = slider(0,0,4)
const padGain = slider(0,0,4)

// lead
$: n(`
<
[0 1 2 4 2 1 0 1]
[7 1 2 4 7 1 0 1]
[0 0 - 4 - 1 0 1]
[7 0 - 4 - 1 0 1]
[0 1 2 4 2 1 0 1]
[7 1 2 4 7 1 0 1]
[0 0 2 4 7 1 0 1]
[7 0 7 4 6 1 0 1]
[7 0 7 8 8 1 0 1]
[8 8 7 8 8 1 0 1]
[0 8 7 0 8 1 0 1]
[0 8 7 0 0 8 0 1]
[0 1 7 0 0 1 0 1]
[0 8 - 0 0 - 0 1]
[0 1 - 0 0 - 0 1]
[0 0 - 4 0 - 0 1]
[0 0 - 4 0 - 0 0]
[0 0 - 0 0 - 0 0]
[0 0 0 4 0 0 0 1]
>
`)
.fast(2)
.scale("G3:phrygian")
.detune("1, -1, -2, 2")
.unison("5, 7")
.sound("saw, square:2:0.1, pink:1:0.2")
.attack(0.005)
.decay(0.1)
.sustain(0.2)
.release(0.1)
.penv(sine.range(0,5).slow(4))
.pattack(0.025)
.distort(1.5)
.distorttype("diode")
.djf(sine.range(0.3,0.7).slow(4))
.postgain(leadGain)
.duck(1)
.duckattack(0.0)
.duckdepth(0.01)
._spectrum()

// drums
$: s(
`
<
[bd sd bd sd]
[bd sd bd sd]
[[bd bd] sd [bd bd bd] sd]
[[sd sd] [sd bd] sd]
>
`)
  .bank("AkaiLinn")
  .lpf(1900)
  .distort(3)
  .orbit(1)
.postgain(drumGain)

// bass
$: n(`
<
[0 1 2 4 2 1 0 1]
[7 1 2 4 7 1 0 1]
>
`)
.fast(2)
.scale("G2:phrygian")
.sound("saw")
.attack(0.005)
.decay(0.1)
.sustain(0.4)
.release(0.1)
.penv(10.5)
.pattack(0.025)
.distort(0.2)
.distorttype("cubic")
.djf(sine.range(0.4,0.6).slow(4))
.duck(1)
.duckattack(0.05)
.duckdepth(0.1)
.postgain(bassGain)

// pad
$: n(`
<
[[0, 7, 14] - - - [0, 7, 14] - - -]
[[0, 7, 14] - - - [2, 9, 16] - - -]
>
`)
.slow(2)
.scale("G2:phrygian")
.sound("saw, sine")
.attack(0.5)
.decay(0.9)
.sustain(0.9)
.release(0.2)
.distort(0.5)
.delay(2)
.duck(1)
.duckattack(0.05)
.duckdepth(0.1)
.room(3)
.postgain(padGain)
