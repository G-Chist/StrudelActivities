setcpm(45/4)

$: n("8 5 0 3")
  .scale("<C4:locrian C3:locrian C2:locrian>")
  .s("sine, tri:0:0.2")

  // Chorus
  .chorus(.5)
  
  // Pitch glide
  .penv("-0.5").pattack("0.5")

  // Amp envelope
  .attack(3)
  .decay(0.50)
  .sustain(1)
  .release(1.0)

  // Low pass filter
  .lpf(60)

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
  .gain(0.1)
