/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Evan
 * Created on: Apirl 2026
 * This program will start a countdown
*/

// variable
const strip = neopixel.create(DigitalPin.P16, 4, NeoPixelMode.RGB)
let countdown = 4

basic.showIcon(IconNames.Happy)

// button a
input.onButtonPressed(Button.A, function(){
    while (countdown >= 0) {

        // show neopixels
        strip.range(0, countdown).showColor(neopixel.colors(NeoPixelColors.Violet))
        basic.showNumber(countdown)

        basic.pause(1000)

        // change showNumber
        countdown = countdown - 1
    }

    strip.clear()
    strip.show()
    basic.clearScreen()
    basic.showIcon(IconNames.Happy)
})
