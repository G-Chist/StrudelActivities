setcpm(90/4)

const lead_scale = "G4:minor"

const seq1 = `
<
[0 8 5 0 3 0 5 - 0 8 5 0 8 0 3 -]
[0 7 5 0 3 0 5 3 0 8 5 0 9 8 0 -]
[0 1 5 0 8 3 0 - 0 8 5 0 9 9 5 -]
[2 1 5 0 8 3 0 3 0 8 5 0 9 9 8 -]
[5 0 8 0 8 3 0 - 0 3 5 0 3 9 6 -]
>
`

const seq2 = 
`
<
[- 8 5 0 3 0 5 3 0 8 5 0 8 0 - -]
[2 8 5 0 3 0 5 3 0 8 5 0 8 0 - -]
[2 1 5 0 3 0 5 3 0 8 5 0 8 0 - -]
[2 1 5 0 8 0 5 3 0 8 5 0 8 0 - -]
[2 1 5 0 8 3 5 3 0 8 5 0 8 0 - -]
[2 1 5 0 8 3 0 3 0 8 5 0 8 0 - -]
[2 1 5 0 8 3 0 3 0 8 5 0 9 0 - -]
[2 1 5 0 8 3 0 3 0 8 5 0 9 9 - -]
[2 1 5 0 8 3 0 3 0 8 5 0 9 9 8 -]
>
` // hamming distance interpolation

$: n(seq1)
  .scale(lead_scale)
  .s("[saw, square:0:0.5, pink:1:0.75]")
  .lpf(2600)
  .adsr(".001:.071:.25:.071")
  .distort(2)
  .distorttype("diode")
  .lpf(3600)
  .lpenv(4).adsr(".0:.071:.15:.00")
  .hpf(800)
  .room(1.2).size(2)
.postgain(0.02).orbit(3)

$: n(`
[0 8 5 3], [8 16 11 9]
`).slow(2)
  .penv(5.25).pattack(0.02)
  .scale(lead_scale).transpose(-12)
  .lpf(1600)
  .s("[saw, sine:0:0.5, pink:1:0.25]").delay(4).room(1.2).size(2).delaysync(1/8)
.postgain(0.03).duck(3)

$: n("8 5 0 3")
  .slow(4)
  .scale(lead_scale).transpose(-24)
  .s("sine, tri:0:0.2")

  // Chorus
  .chorus(1)
  
  // Pitch glide
  .penv("-0.5").pattack("0.02")

  // Amp envelope
  .attack(3)
  .decay(0.50)
  .sustain(1)
  .release(1.0)

  // Low pass filter
  .lpf(600)

  // Filter envelope
  .lpenv(3)
  .lpa(0.029)
  .lpd(0.420)
  .lps(0.75)
  .lpr(0.71)
  
  // Reverb
  .room(1)
  .roomsize(1)
  
  // Output volume
  .gain(0.16)
