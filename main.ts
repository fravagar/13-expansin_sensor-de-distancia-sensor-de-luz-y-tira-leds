let luz = 0
let distancia = 0
let brillo = 100
let tira = neopixel.create(DigitalPin.P16, 8, NeoPixelMode.RGB)
tira.clear()
tira.show()
basic.forever(function () {
    // Leer sensores
    distancia = sonar.ping(
    DigitalPin.P1,
    DigitalPin.P1,
    PingUnit.Centimeters
    )
    luz = pins.analogReadPin(AnalogPin.P0)
    // Regular el brillo según la luz ambiental
    brillo = Math.constrain(luz, 0, 256)
    tira.setBrightness(brillo)
    // ZONA ROJA: menos de 10 cm
    // ZONA AMARILLA: entre 10 y 30 cm
    // ZONA VERDE: más de 30 cm
    if (distancia < 10) {
        tira.showColor(neopixel.colors(NeoPixelColors.Red))
        basic.pause(100)
        tira.clear()
        basic.pause(100)
        tira.show()
        basic.pause(100)
    }
    if (distancia >= 10 && distancia <= 70) {
        // Subida de luces
        for (let i = 0; i <= 7; i++) {
            tira.setPixelColor(i, neopixel.colors(NeoPixelColors.Yellow))
            tira.show()
            basic.pause(60)
        }
    }
    if (distancia > 90) {
        tira.showColor(neopixel.colors(NeoPixelColors.Green))
        basic.pause(100)
    }
})
