setcpm(45/8)

$: n("[8, 13, 18] [5, 10, 15] [0, 5, 10] [3, 8, 13]")
  .scale("<C5:minor C4:minor C3:minor C2:minor>")
  .s("sine")

  // Amp envelope
  .attack(0.171)
  .decay(0.520)
  .sustain(0.75)
  .release(1.0)

  // Low pass filter
  .lpf(630)
  .lpq(12.4)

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
  .gain(1.5)
