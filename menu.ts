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
                let sor = bevittPin.length - 1
                for (let x = 0; x < 5; x++) {
                    led.plot(x, sor)
                }
                while (input.buttonIsPressed(Button.A) || input.buttonIsPressed(Button.B)) {
                    basic.pause(20)
                }
                if (bevittPin.length == 4) {
                    basic.pause(200)
                    if (bevittPin == pin) {
                        music.playSoundEffect(music.builtinSoundEffect(soundExpression.happy), SoundExpressionPlayMode.InBackground)
                        basic.clearScreen()
                        return
                    }
                    probalkozas += 1
                    bevittPin = ""
                    music.playSoundEffect(music.builtinSoundEffect(soundExpression.sad), SoundExpressionPlayMode.InBackground)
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
