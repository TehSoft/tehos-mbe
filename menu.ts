//% weight=100 color=#318019 block="TehOS Rendszer" icon="\uf0ca"
namespace tehos {
    //% block="menü ikonokkal %array"
    export function menu(array: Image[]): number {
        if (!array || array.length == 0) {
            basic.clearScreen()
            return -1
        }
        let app = 0
        array[app].showImage(0)
        while (input.logoIsPressed()) {
            if (homeNyomva()) {
                while (homeNyomva()) {
                    basic.pause(20)
                }
                basic.clearScreen()
                return -1
            }
            basic.pause(20)
        }
        while (!input.logoIsPressed()) {
            if (homeNyomva()) {
                while (homeNyomva()) {
                    basic.pause(20)
                }
                basic.clearScreen()
                return -1
            }
            if (input.buttonIsPressed(Button.B) && !input.buttonIsPressed(Button.A)) {
                app = (app + 1) % array.length
                array[app].showImage(0)
                music.playTone(523, 30)
                while (input.buttonIsPressed(Button.B)) {
                    basic.pause(20)
                }
            } else if (input.buttonIsPressed(Button.A) && !input.buttonIsPressed(Button.B)) {
                app = (app + array.length - 1) % array.length
                array[app].showImage(0)
                music.playTone(440, 30)
                while (input.buttonIsPressed(Button.A)) {
                    basic.pause(20)
                }
            }
            basic.pause(20)
        }
        while (input.logoIsPressed()) {
            if (homeNyomva()) {
                while (homeNyomva()) {
                    basic.pause(20)
                }
                basic.clearScreen()
                return -1
            }
            basic.pause(20)
        }
        music.playTone(659, 60)
        return app
    }

    //% block="képernyőzár PIN %pin"
    export function zar(pin: string): void {
        if (!pin || pin.length != 4) {
            pin = "BBBB"
        }
        for (let i = 0; i < 4; i++) {
            if (pin.charAt(i) != "A" && pin.charAt(i) != "B") {
                pin = "BBBB"
                break
            }
        }
        let lakat = images.createImage(`
            . . # . .
            . . # . .
            # # # # #
            . . # . .
            . . # . .
        `)
        let bevittPin = ""
        let probalkozas = 0
        basic.clearScreen()
        lakat.showImage(0)
        while (true) {
            let a = input.buttonIsPressed(Button.A)
            let b = input.buttonIsPressed(Button.B)
            if (a && !b) {
                bevittPin += "A"
                music.playTone(330, 40)
            } else if (b && !a) {
                bevittPin += "B"
                music.playTone(392, 40)
            }
            if ((a && !b) || (b && !a)) {
                /*for (let x = 0; x < 5; x++) {
                    led.plot(x, sor)
                }*/
                switch(bevittPin.length) {
                    case 1:
                        led.plot(0, 0)
                        led.plot(0, 1)
                        led.plot(1, 0)
                        led.plot(1, 1)
                        break
                    case 2:
                        led.plot(3, 0)
                        led.plot(4, 0)
                        led.plot(3, 1)
                        led.plot(4, 1)
                        break
                    case 3:
                        led.plot(1, 3)
                        led.plot(0, 3)
                        led.plot(1, 4)
                        led.plot(0, 4)
                        break
                    case 4:
                        led.plot(3, 3)
                        led.plot(3, 4)
                        led.plot(4, 3)
                        led.plot(4, 4)
                        break
                }
                while (input.buttonIsPressed(Button.A) || input.buttonIsPressed(Button.B)) {
                    basic.pause(20)
                }
                if (bevittPin.length == 4) {
                    basic.pause(200)
                    if (bevittPin == pin) {
                        basic.clearScreen()
                        return
                    }
                    probalkozas += 1
                    bevittPin = ""
                    if (probalkozas >= 3) {
                        basic.showIcon(IconNames.Angry)
                        basic.pause(15000)
                        probalkozas = 0
                    }
                    lakat.showImage(0)
                }
            } else if (a && b) {
                while (input.buttonIsPressed(Button.A) || input.buttonIsPressed(Button.B)) {
                    basic.pause(20)
                }
            }
            basic.pause(20)
        }
    }

    //% block="minden LED világít"
    export function osszesLedAllapota(): boolean {
        for (let x = 0; x < 5; x++) {
            for (let y = 0; y < 5; y++) {
                if (!led.point(x, y)) {
                    return false
                }
            }
        }
        return true
    }

    //% block="Home gomb (P2) megnyomva"
    export function homeNyomva(): boolean {
        return input.pinIsPressed(TouchPin.P2)
    }
}
