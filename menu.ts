//% weight=100 color=#318019 block="TehOS Rendszer" icon="\uf0ca"
namespace tehos {

    //% block="menü ikonokkal %array"
    export function menu(array: Image[]): number {
        let app = 0
        array[0].showImage(0)
        // Megvárjuk, ha esetleg előzőleg nyomva maradt a logó
        while (input.logoIsPressed()) { basic.pause(20) }

        while (!input.logoIsPressed()) {
            if (input.buttonIsPressed(Button.B)) {
                app = (app + 1) % array.length
                array[app].showImage(0)
                music.playTone(523, 30) // Rövid visszajelző hang
                while (input.buttonIsPressed(Button.B)) { basic.pause(20) }
            } else if (input.buttonIsPressed(Button.A)) {
                app = (app - 1 + array.length) % array.length
                array[app].showImage(0)
                music.playTone(440, 30)
                while (input.buttonIsPressed(Button.A)) { basic.pause(20) }
            }
            basic.pause(20)
        }
        // Megvárjuk a logó elengedését indulás előtt
        while (input.logoIsPressed()) { basic.pause(20) }
        music.playTone(659, 60)
        return app
    }

    //% block="képernyőzár PIN %pin"
    export function zar(pin: string) {
        let lakat = images.createImage(`
            . . # . .
            . . # . .
            # # # # #
            . . # . .
            . . # . .
        `)
        lakat.showImage(0)
        let bevittPin = ""
        let probalkozas = 0

        while (true) {
            if (input.buttonIsPressed(Button.A) || input.buttonIsPressed(Button.B)) {
                if (input.buttonIsPressed(Button.A)) {
                    bevittPin += "A"
                    music.playTone(330, 40)
                } else {
                    bevittPin += "B"
                    music.playTone(392, 40)
                }

                // Vizuális visszajelzés (sávok feltöltése)
                let sor = bevittPin.length - 1
                for (let x = 0; x < 5; x++) {
                    led.plot(x, sor)
                }

                // Megvárjuk a gomb elengedését
                while (input.buttonIsPressed(Button.A) || input.buttonIsPressed(Button.B)) {
                    basic.pause(20)
                }

                if (bevittPin.length == 4) {
                    basic.pause(200)
                    if (bevittPin == pin) {
                        music.playSoundEffect(music.builtinSoundEffect(soundExpression.happy), SoundExpressionPlayMode.InBackground)
                        basic.clearScreen()
                        break
                    } else {
                        probalkozas++
                        bevittPin = ""
                        music.playSoundEffect(music.builtinSoundEffect(soundExpression.sad), SoundExpressionPlayMode.InBackground)
                        if (probalkozas >= 3) {
                            basic.showIcon(IconNames.Angry)
                            basic.pause(15000) // 15 mp büntetés
                            probalkozas = 0
                        }
                        lakat.showImage(0)
                    }
                }
            }
            basic.pause(20)
        }
    }

    //% block="minden LED világít"
    export function osszesLedAllapota(): boolean {
        for (let i = 0; i <= 4; i++) {
            for (let j = 0; j <= 4; j++) {
                if (!led.point(i, j)) return false
            }
        }
        return true
    }

    //% block="Home gomb (P2) megnyomva"
    export function homeNyomva(): boolean {
        return input.pinIsPressed(TouchPin.P2)
    }
}
