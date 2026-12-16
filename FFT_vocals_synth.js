setcpm(300/4)

const waveform = "sine, square:0:0.5, saw:2:0.3"

// N = 25
$: stack(
  freq("974.376").gain(0.618).s(waveform),
  freq("1000.457").gain(1.000).s(waveform),
  freq("985.151").gain(0.475).s(waveform),
  freq("994.181").gain(0.741).s(waveform),
  freq("1007.520").gain(0.632).s(waveform),
  freq("1946.891").gain(0.375).s(waveform),
  freq("1960.377").gain(0.294).s(waveform),
  freq("1972.551").gain(0.285).s(waveform),
  freq("980.710").gain(0.211).s(waveform),
  freq("962.032").gain(0.340).s(waveform),
  freq("1462.608").gain(0.140).s(waveform),
  freq("1934.164").gain(0.229).s(waveform),
  freq("1472.003").gain(0.235).s(waveform),
  freq("1967.491").gain(0.234).s(waveform),
  freq("1511.505").gain(0.362).s(waveform),
  freq("1480.629").gain(0.216).s(waveform),
  freq("1484.297").gain(0.175).s(waveform),
  freq("1942.927").gain(0.234).s(waveform),
  freq("1926.902").gain(0.218).s(waveform),
  freq("1509.256").gain(0.217).s(waveform),
  freq("1515.370").gain(0.237).s(waveform),
  freq("1161.917").gain(0.185).s(waveform),
  freq("500.270").gain(0.199).s(waveform),
  freq("1448.432").gain(0.171).s(waveform),
  freq("1441.148").gain(0.154).s(waveform)
)
  
.ftrans("<0 1 2 3 4 5 6 7 8 7 6 5 4 3 2 1 0 -1 -2 -3 -4 -5 -6 -7 -8>")  // transpose the frequency
  
//.distort("2")
//.penv("5").pattack("0.5")
.lpf(200)
.hpf(4000)
.lpf(100)
.postgain(10)
