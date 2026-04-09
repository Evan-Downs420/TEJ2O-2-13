/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Evan
 * Created on: Apirl 2026
 * This program will start a countdown
*/

// variable
const strip = neopixel.create(DigitalPin.P16, 4, NeoPixelMode.RGB)
let counter = 4

basic.showIcon(IconNames.Happy)

// button a
input.onButtonPressed(Button.A, function(){
    while (counter >= 0) {
        strip.clear()

        // display number
        let displayValue = 4 - counter

        // show neopixels
        strip.range(0, counter).showColor(neopixel.colors(NeoPixelColors.Violet))
        basic.showNumber(counter)

        basic.pause(1000)

        // change showNumber
        counter = counter - 1
    }

    // clear screen
    strip.clear()
    strip.show()
    basic.clearScreen()
    basic.showIcon(IconNames.Happy)
})
