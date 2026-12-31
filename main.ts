function taroltSzam(ertek: string, alap: number, minimum: number, maximum: number): number {
    let szam = parseFloat(ertek)
    if (isNaN(szam)) {
        return alap
    }
    szam = Math.floor(szam)
    return Math.max(minimum, Math.min(maximum, szam))
}

function ervenyesPin(pin: string): boolean {
    if (!pin || pin.length != 4) {
        return false
    }
    for (let i = 0; i < 4; i++) {
        if (pin.charAt(i) != "A" && pin.charAt(i) != "B") {
            return false
        }
    }
    return true
}

function taroltErtek(kulcs: string, alap: string): string {
    let ertek = flashstorage.get(kulcs)
    if (!ertek || ertek.length == 0) {
        return alap
    }
    return ertek
}

function rendszerAdat(): string {
    return "" + rendszerHanger + "|" + rendszerFenyero + "|" + elsoInditas + "|" + pinKod + "|" + jp + "|" + gp + "|" + (cheatAktiv ? 1 : 0)
}

function rendszerMentese(): void {
    flashstorage.put("SYS", rendszerAdat())
}

function rendszerBetoltese(): void {
    let adat = taroltErtek("SYS", "")
    if (adat.length == 0) {
        rendszerHanger = taroltSzam(taroltErtek("HANG", "127"), 127, 0, 255)
        rendszerFenyero = taroltSzam(taroltErtek("KEP", "255"), 255, 10, 255)
        elsoInditas = taroltSzam(taroltErtek("TURN", "0"), 0, 0, 1)
        pinKod = taroltErtek("PIN", "BBBB").trim()
        if (!ervenyesPin(pinKod)) {
            pinKod = "BBBB"
        }
        jp = taroltSzam(taroltErtek("KPO.jp", "0"), 0, 0, 999999)
        gp = taroltSzam(taroltErtek("KPO.gp", "0"), 0, 0, 999999)
        cheatAktiv = taroltErtek("KPO.cheat", "false") == "true"
        let taroloMeret = flashstorage.size()
        if (!isNaN(taroloMeret)) {
            flashstorage.remove("HANG")
            flashstorage.remove("KEP")
            flashstorage.remove("TURN")
            flashstorage.remove("PIN")
            flashstorage.remove("KPO.jp")
            flashstorage.remove("KPO.gp")
            flashstorage.remove("KPO.cheat")
        }
        rendszerMentese()
    } else {
        let mezok = adat.split("|")
        if (mezok.length == 7) {
            rendszerHanger = taroltSzam(mezok[0], 127, 0, 255)
            rendszerFenyero = taroltSzam(mezok[1], 255, 10, 255)
            elsoInditas = taroltSzam(mezok[2], 0, 0, 1)
            pinKod = ervenyesPin(mezok[3]) ? mezok[3] : "BBBB"
            jp = taroltSzam(mezok[4], 0, 0, 999999)
            gp = taroltSzam(mezok[5], 0, 0, 999999)
            cheatAktiv = mezok[6] == "1"
        } else {
            rendszerHanger = 127
            rendszerFenyero = 255
            elsoInditas = 0
            pinKod = "BBBB"
            jp = 0
            gp = 0
            cheatAktiv = false
        }
        if (rendszerAdat() != adat) {
            rendszerMentese()
        }
    }
}

function gombokElengedese(): void {
    while (input.buttonIsPressed(Button.A) || input.buttonIsPressed(Button.B)) {
        basic.pause(20)
    }
}

function logoElengedese(): void {
    while (input.logoIsPressed()) {
        basic.pause(20)
    }
}

function homeElengedese(): void {
    while (tehos.homeNyomva()) {
        basic.pause(20)
    }
}

function pinBevitel(): string {
    let bevitt = ""
    basic.showLeds(`
        . . # . .
        . . # . .
        # # # # #
        . . # . .
        . . # . .
    `)
    while (bevitt.length < 4) {
        if (tehos.homeNyomva()) {
            homeElengedese()
            basic.clearScreen()
            return ""
        }
        let a = input.buttonIsPressed(Button.A)
        let b = input.buttonIsPressed(Button.B)
        if (a && !b) {
            bevitt += "A"
        } else if (b && !a) {
            bevitt += "B"
        }
        if ((a && !b) || (b && !a)) {
            music.playTone(a ? 330 : 392, 40)
            let sor = bevitt.length - 1
            for (let x = 0; x < 5; x++) {
                led.plot(x, sor)
            }
            gombokElengedese()
        } else if (a && b) {
            gombokElengedese()
        }
        basic.pause(20)
    }
    return bevitt
}

function Elemlampa(): void {
    let fenyero = 255
    let villogas = false
    led.setBrightness(fenyero)
    while (!tehos.homeNyomva()) {
        basic.showLeds(`
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            # # # # #
        `)
        if (villogas) {
            basic.pause(100)
            basic.clearScreen()
            basic.pause(100)
        }
        if (input.buttonIsPressed(Button.A)) {
            fenyero = Math.max(10, fenyero - 25)
            led.setBrightness(fenyero)
            gombokElengedese()
        } else if (input.buttonIsPressed(Button.B)) {
            fenyero = Math.min(255, fenyero + 25)
            led.setBrightness(fenyero)
            gombokElengedese()
        } else if (input.logoIsPressed()) {
            villogas = !villogas
            logoElengedese()
        }
        basic.pause(20)
    }
    homeElengedese()
    music.playTone(330, 50)
}

function Settings(): void {
    while (!tehos.homeNyomva()) {
        let sszam = tehos.menu([
            images.createImage(`
                . . # . #
                . # # . .
                # # # . #
                . # # . .
                . . # . #
            `),
            images.createImage(`
                # . # . #
                . # . # .
                # . # . #
                . # . # .
                # . # . #
            `),
            images.createImage(`
                # # # # #
                # . # . #
                # . # . #
                # . . . #
                # # # # #
            `),
            images.createImage(`
                # # # # .
                # . . . #
                # # # # .
                # . . . .
                # . . . .
            `)
        ])
        if (sszam < 0 || tehos.homeNyomva()) {
            break
        }
        if (sszam == 0) {
            music.setVolume(rendszerHanger)
            basic.showNumber(Math.round(rendszerHanger / 25.5))
            while (!input.logoIsPressed() && !tehos.homeNyomva()) {
                if (input.buttonIsPressed(Button.A)) {
                    rendszerHanger = Math.max(0, rendszerHanger - 25)
                    music.setVolume(rendszerHanger)
                    rendszerMentese()
                    basic.showNumber(Math.round(rendszerHanger / 25.5))
                    music.playTone(262, 80)
                    gombokElengedese()
                } else if (input.buttonIsPressed(Button.B)) {
                    rendszerHanger = Math.min(255, rendszerHanger + 25)
                    music.setVolume(rendszerHanger)
                    rendszerMentese()
                    basic.showNumber(Math.round(rendszerHanger / 25.5))
                    music.playTone(262, 80)
                    gombokElengedese()
                }
                basic.pause(20)
            }
            logoElengedese()
        } else if (sszam == 1) {
            led.setBrightness(rendszerFenyero)
            basic.showLeds(`
                # # # # #
                # # # # #
                # # # # #
                # # # # #
                # # # # #
            `)
            while (!input.logoIsPressed() && !tehos.homeNyomva()) {
                if (input.buttonIsPressed(Button.A)) {
                    rendszerFenyero = Math.max(10, rendszerFenyero - 25)
                    led.setBrightness(rendszerFenyero)
                    rendszerMentese()
                    gombokElengedese()
                } else if (input.buttonIsPressed(Button.B)) {
                    rendszerFenyero = Math.min(255, rendszerFenyero + 25)
                    led.setBrightness(rendszerFenyero)
                    rendszerMentese()
                    gombokElengedese()
                } else if (input.isGesture(Gesture.Shake)) {
                    basic.showNumber(rendszerFenyero)
                    basic.showLeds(`
                        # # # # #
                        # # # # #
                        # # # # #
                        # # # # #
                        # # # # #
                    `)
                }
                basic.pause(20)
            }
            logoElengedese()
        } else if (sszam == 2) {
            let service = tehos.menu([
                images.createImage(`
                    . . # . .
                    . . # . .
                    # . # . #
                    # . . . #
                    . # # # .
                `),
                images.createImage(`
                    # # . # #
                    # . . . #
                    # . . . #
                    # . . . #
                    # # # # #
                `),
                images.createImage(`
                    . . # . .
                    . . # . .
                    . . # . .
                    . . . . .
                    . . # . .
                `)
            ])
            if (service < 0 || tehos.homeNyomva()) {
                break
            }
            if (service == 0) {
                elsoInditas = 0
                rendszerMentese()
                basic.showString("OK")
            } else if (service == 1) {
                elsoInditas = 0
                rendszerMentese()
                basic.showString("RST")
                control.reset()
            } else if (service == 2) {
                basic.showLeds(`
                    . . # . .
                    . . # . .
                    . . # . .
                    . . . . .
                    . . # . .
                `)
                let debugMenu = false
                while (!tehos.homeNyomva()) {
                    if (input.isGesture(Gesture.FreeFall)) {
                        debugMenu = true
                        break
                    }
                    basic.pause(50)
                }
                if (debugMenu && !tehos.homeNyomva()) {
                    let hidden = tehos.menu([
                        images.createImage(`
                            # # . . #
                            # # . # .
                            . . # . .
                            # # . # .
                            # # . . #
                        `),
                        images.createImage(`
                            . . # # #
                            . # # # #
                            # . # # #
                            # . . # .
                            . # # . .
                        `)
                    ])
                    if (hidden == 0) {
                        let toggle = tehos.menu([
                            images.createImage(`
                                . . . . .
                                . . . . .
                                . . . . .
                                . . . . .
                                . . . . .
                            `),
                            images.createImage(`
                                # # # # #
                                # # # # #
                                # # # # #
                                # # # # #
                                # # # # #
                            `)
                        ])
                        if (toggle >= 0) {
                            cheatAktiv = toggle == 1
                            rendszerMentese()
                            basic.showString(cheatAktiv ? "ON" : "OFF")
                        }
                    } else if (hidden == 1) {
                        basic.showNumber(control.deviceSerialNumber())
                    }
                }
            }
        } else if (sszam == 3) {
            tehos.zar(pinKod)
            basic.showString("UJ PIN")
            let ujPin = pinBevitel()
            if (ujPin.length == 4) {
                basic.showString("MEGER")
                let megerosites = pinBevitel()
                if (ujPin == megerosites) {
                    pinKod = ujPin
                    rendszerMentese()
                    basic.showIcon(IconNames.Yes)
                    basic.pause(500)
                } else if (megerosites.length == 4) {
                    basic.showIcon(IconNames.No)
                    basic.pause(700)
                }
            }
        }
    }
    homeElengedese()
}

function tehcalc(): void {
    let ikonok: Image[] = [
        images.createImage(`
            . . # . .
            . . # . .
            # # # # #
            . . # . .
            . . # . .
        `),
        images.createImage(`
            . . . . .
            . . . . .
            # # # # #
            . . . . .
            . . . . .
        `),
        images.createImage(`
            # . . . #
            . # . # .
            . . # . .
            . # . # .
            # . . . #
        `),
        images.createImage(`
            . . # . .
            . . . . .
            # # # # #
            . . . . .
            . . # . .
        `)
    ]
    let szam1 = 0
    let szam2 = 0
    let muvelet = 0
    let allapot = 0
    let eredmeny = 0
    basic.showString("CALC")
    basic.showNumber(szam1)
    while (!tehos.homeNyomva()) {
        if (allapot == 0 || allapot == 2) {
            let aktualis = allapot == 0 ? szam1 : szam2
            if (input.buttonIsPressed(Button.B)) {
                aktualis = Math.min(9999, aktualis + 1)
                if (allapot == 0) {
                    szam1 = aktualis
                } else {
                    szam2 = aktualis
                }
                basic.showNumber(aktualis)
                music.playTone(523, 30)
                basic.pause(100)
            } else if (input.buttonIsPressed(Button.A)) {
                aktualis = Math.max(-9999, aktualis - 1)
                if (allapot == 0) {
                    szam1 = aktualis
                } else {
                    szam2 = aktualis
                }
                basic.showNumber(aktualis)
                music.playTone(440, 30)
                basic.pause(100)
            } else if (input.isGesture(Gesture.Shake)) {
                aktualis = 0
                if (allapot == 0) {
                    szam1 = 0
                } else {
                    szam2 = 0
                }
                basic.showNumber(0)
                music.playTone(330, 60)
                basic.pause(150)
            } else if (input.logoIsPressed()) {
                logoElengedese()
                allapot += 1
                if (allapot == 1) {
                    ikonok[muvelet].showImage(0)
                }
            }
        } else if (allapot == 1) {
            if (input.buttonIsPressed(Button.B)) {
                muvelet = (muvelet + 1) % 4
                ikonok[muvelet].showImage(0)
                music.playTone(523, 30)
                gombokElengedese()
            } else if (input.buttonIsPressed(Button.A)) {
                muvelet = (muvelet + 3) % 4
                ikonok[muvelet].showImage(0)
                music.playTone(440, 30)
                gombokElengedese()
            } else if (input.logoIsPressed()) {
                logoElengedese()
                allapot = 2
                basic.showNumber(szam2)
            }
        }
        if (allapot == 3) {
            let ervenyes = true
            if (muvelet == 3 && szam2 == 0) {
                ervenyes = false
                music.playSoundEffect(music.builtinSoundEffect(soundExpression.sad), SoundExpressionPlayMode.InBackground)
                basic.showString("ERR")
            } else {
                if (muvelet == 0) {
                    eredmeny = szam1 + szam2
                } else if (muvelet == 1) {
                    eredmeny = szam1 - szam2
                } else if (muvelet == 2) {
                    eredmeny = szam1 * szam2
                } else {
                    eredmeny = Math.round(szam1 / szam2 * 100) / 100
                }
                eredmeny = Math.max(-999999, Math.min(999999, eredmeny))
                music.playTone(784, 80)
                basic.showString("=" + eredmeny)
            }
            while (!tehos.homeNyomva()) {
                if (input.buttonIsPressed(Button.A) || input.buttonIsPressed(Button.B)) {
                    gombokElengedese()
                    szam1 = 0
                    szam2 = 0
                    muvelet = 0
                    allapot = 0
                    basic.showNumber(0)
                    break
                } else if (input.logoIsPressed()) {
                    logoElengedese()
                    if (ervenyes) {
                        szam1 = eredmeny
                        szam2 = 0
                        muvelet = 0
                        allapot = 1
                        ikonok[0].showImage(0)
                        break
                    }
                }
                basic.pause(20)
            }
        }
        basic.pause(20)
    }
    homeElengedese()
    music.playTone(330, 50)
}

function Iránytű(): void {
    while (!tehos.homeNyomva()) {
        let irany = input.compassHeading()
        if (input.buttonIsPressed(Button.A) && input.buttonIsPressed(Button.B)) {
            gombokElengedese()
            input.calibrateCompass()
        } else if (input.buttonIsPressed(Button.A)) {
            basic.showNumber(irany)
            gombokElengedese()
        } else if (irany < 0 || irany > 359) {
            basic.showString("CAL")
        } else {
            let szektor = Math.floor((irany + 22.5) / 45) % 8
            if (szektor == 0) {
                basic.showArrow(ArrowNames.North)
            } else if (szektor == 1) {
                basic.showArrow(ArrowNames.NorthEast)
            } else if (szektor == 2) {
                basic.showArrow(ArrowNames.East)
            } else if (szektor == 3) {
                basic.showArrow(ArrowNames.SouthEast)
            } else if (szektor == 4) {
                basic.showArrow(ArrowNames.South)
            } else if (szektor == 5) {
                basic.showArrow(ArrowNames.SouthWest)
            } else if (szektor == 6) {
                basic.showArrow(ArrowNames.West)
            } else {
                basic.showArrow(ArrowNames.NorthWest)
            }
        }
        basic.pause(100)
    }
    homeElengedese()
}

function kpo(): void {
    let jelek: Image[] = [
        images.createImage(`
            . . # . .
            . # # # .
            # # # # #
            . # # # .
            . . # . .
        `),
        images.createImage(`
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            # # # # #
        `),
        images.createImage(`
            # # . . #
            # # . # .
            . . # . .
            # # . # .
            # # . . #
        `),
        images.createImage(`
            . . . # #
            . . # . .
            . # # # .
            # # # # #
            . # # # .
        `),
        images.createImage(`
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            . . . . .
        `),
        images.createImage(`
            # # # # #
            # . . . #
            # . . . #
            # . . . #
            # # # # #
        `)
    ]
    basic.showString("KPO")
    while (!tehos.homeNyomva()) {
        basic.showString("P:")
        while (!input.logoIsPressed() && !tehos.homeNyomva()) {
            if (input.buttonIsPressed(Button.A)) {
                basic.showString("J:" + jp + " G:" + gp)
                gombokElengedese()
                basic.showString("P:")
            } else if (input.buttonIsPressed(Button.B)) {
                jp = 0
                gp = 0
                rendszerMentese()
                basic.showString("0-0")
                gombokElengedese()
                basic.showString("P:")
            }
            basic.pause(20)
        }
        if (tehos.homeNyomva()) {
            break
        }
        logoElengedese()
        let maxOpcio = cheatAktiv ? 6 : 3
        let valasztas = 0
        jelek[valasztas].showImage(0)
        while (!input.logoIsPressed() && !tehos.homeNyomva()) {
            if (input.buttonIsPressed(Button.B)) {
                valasztas = (valasztas + 1) % maxOpcio
                jelek[valasztas].showImage(0)
                music.playTone(523, 30)
                gombokElengedese()
            } else if (input.buttonIsPressed(Button.A)) {
                valasztas = (valasztas + maxOpcio - 1) % maxOpcio
                jelek[valasztas].showImage(0)
                music.playTone(440, 30)
                gombokElengedese()
            }
            basic.pause(20)
        }
        if (tehos.homeNyomva()) {
            break
        }
        logoElengedese()
        basic.showString("G:")
        let gep = randint(0, 2)
        jelek[gep].showImage(0)
        basic.pause(700)
        if ((cheatAktiv && valasztas == 5) || valasztas == gep) {
            basic.showString("D")
        } else if ((cheatAktiv && valasztas == 3) || (valasztas < 3 && (valasztas + 2) % 3 == gep)) {
            jp = Math.min(999999, jp + 1)
            rendszerMentese()
            music.playTone(784, 100)
            basic.showString("J")
        } else {
            gp = Math.min(999999, gp + 1)
            rendszerMentese()
            music.playTone(262, 100)
            basic.showString("G")
        }
        basic.pause(500)
    }
    homeElengedese()
}

let rendszerHanger = 127
let rendszerFenyero = 255
let elsoInditas = 0
let pinKod = "BBBB"
let jp = 0
let gp = 0
let cheatAktiv = false
let app = 0

pins.touchSetMode(TouchTarget.P1, TouchTargetMode.Capacitive)
pins.touchSetMode(TouchTarget.P2, TouchTargetMode.Capacitive)
rendszerBetoltese()
led.setBrightness(rendszerFenyero)
music.setVolume(rendszerHanger)

if (elsoInditas == 0) {
    basic.showLeds(`
        # # # # #
        . . # . .
        . # # # .
        . . # . .
        . . # . .
    `)
    basic.pause(1000)
    music.play(music.stringPlayable("E D G F B A C5 B ", 500), music.PlaybackMode.InBackground)
    basic.clearScreen()
    basic.showString("TehOS MBE")
    basic.clearScreen()
    elsoInditas = 1
    rendszerMentese()
    basic.pause(500)
}

tehos.zar(pinKod)

basic.forever(function () {
    app = tehos.menu([
        images.createImage(`
            . # . # .
            # # # # #
            . # # # .
            # # # # #
            . # . # .
        `),
        images.createImage(`
            # # . . #
            # # . # .
            . . # . .
            # # . # .
            # # . . #
        `),
        images.createImage(`
            . . # # #
            . . . # #
            . . # . #
            . # . . .
            # . . . .
        `),
        images.createImage(`
            # . # . #
            # . # . #
            . . . . .
            # # # # #
            . # # # .
        `),
        images.createImage(`
            # # # # #
            # . . . #
            # # # # #
            # . # . #
            # # # # #
        `),
        images.createImage(`
            . # # # .
            . # . # .
            # # # # #
            # # . # #
            # # # # #
        `)
    ])
    basic.clearScreen()
    if (app == 0) {
        Settings()
    } else if (app == 1) {
        kpo()
    } else if (app == 2) {
        Iránytű()
    } else if (app == 3) {
        Elemlampa()
    } else if (app == 4) {
        tehcalc()
    } else if (app == 5) {
        tehos.zar(pinKod)
    }
    led.setBrightness(rendszerFenyero)
    music.setVolume(rendszerHanger)
    basic.clearScreen()
})
