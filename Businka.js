setcpm(30)

$: n(`
<
[0 - 8 0 9 7]
[0 - 8 0 0 7]
[0 7 8 0 8 7]
>
`)
.fast(2)
.scale("B3:minor")
.sound("saw, pink:1:0.05, square:2:0.1")
.penv(10.5)
.pattack(0.025)
.distort(3)
.distorttype("diode, chebyshev")
.djf(sine.range(0.4,0.5).slow(6))
.room(1)
.postgain(0.25)

$: n("0 1 0 1 1 0").scale("B0:minor").sound("saw, pink:0:0.4").attack(0.2).postgain(1)

$: n(`
<
[0 - 8 0 9 7]
[0 - 8 0 0 7]
[0 0 8 0 8 0]
>
`)
.scale("B1:minor")
.sound("square, sine")
.penv(0.1)
.pattack(0.05)
.phaser("2")
.distort(4)
.distorttype("asym")
.postgain(1.2)
.lpf(700)
