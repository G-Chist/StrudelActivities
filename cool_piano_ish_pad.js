setcpm(45/4)

const lead_scale = "G3:minor"

$: n(`
[0 8  5  3  0  7  5  3],
[8 16 11 9  6  13 11 9]
`).slow(2)
  .penv(5.25).pattack(0.02)
  .scale(lead_scale).transpose(-12)
  .lpf(1600)
  .s("[saw, gm_piano, sine:0:0.5, pink:1:0.25]").delay(3).room(1.2).size(2).delaysync(1/16)
.postgain(0.03)
