function Elemlampa () {
    fenyero = 255
    led.setBrightness(fenyero)
    while (!(tehos.homeNyomva())) {
        if (villogas) {
            basic.showLeds(`
                # # # # #
                # # # # #
                # # # # #
                # # # # #
                # # # # #
                `)
            basic.pause(100)
            basic.clearScreen()
            basic.pause(100)
        } else {
            basic.showLeds(`
                # # # # #
                # # # # #
                # # # # #
                # # # # #
                # # # # #
                `)
        }
        // Fényerő csökkentése (A gomb)
        if (input.buttonIsPressed(Button.A)) {
            fenyero = Math.max(25, fenyero - 50)
            led.setBrightness(fenyero)
            while (input.buttonIsPressed(Button.A)) {
                basic.pause(20)
            }
        }
        // Fényerő növelése (B gomb)
        if (input.buttonIsPressed(Button.B)) {
            fenyero = Math.min(255, fenyero + 50)
            led.setBrightness(fenyero)
            while (input.buttonIsPressed(Button.B)) {
                basic.pause(20)
            }
        }
        // Villogás ki/bekapcsolása (Logó)
        if (input.logoIsPressed()) {
            villogas = !(villogas)
            while (input.logoIsPressed()) {
                basic.pause(20)
            }
        }
        basic.pause(20)
    }
    // Megvárjuk a P2 elengedését a kilépés előtt
    while (tehos.homeNyomva()) {
        basic.pause(20)
    }
    music.playTone(330, 50)
}
function Settings () {
    while (!(tehos.homeNyomva())) {
        sszam = tehos.menu([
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
        // Ha a menüben P2-t nyomtál, lépjen ki a Settingsből
        if (tehos.homeNyomva()) {
            break;
        }
        if (sszam == 0) {
            // --- HANGERŐ ---
            _set = parseFloat(flashstorage.getOrDefault("HANG", "127"))
            basic.showNumber(Math.round(_set / 25.5))
            while (!(input.logoIsPressed()) && !(tehos.homeNyomva())) {
                if (input.buttonIsPressed(Button.A) && _set > 0) {
                    _set = Math.max(0, _set - 25)
                    music.setVolume(_set)
                    music.playTone(262, 100)
                    basic.showNumber(Math.round(_set / 25.5))
                    flashstorage.put("HANG", convertToText(_set))
                } else if (input.buttonIsPressed(Button.B) && _set < 255) {
                    _set = Math.min(255, _set + 25)
                    music.setVolume(_set)
                    music.playTone(262, 100)
                    basic.showNumber(Math.round(_set / 25.5))
                    flashstorage.put("HANG", convertToText(_set))
                }
                basic.pause(50)
            }
            while (input.logoIsPressed()) {
                basic.pause(20)
            }
        } else if (sszam == 1) {
            // --- FÉNYERŐ (Kijavítva!) ---
            _set = parseFloat(flashstorage.getOrDefault("KEP", "255"))
            basic.showLeds(`
                # # # # #
                # # # # #
                # # # # #
                # # # # #
                # # # # #
                `)
            while (!(input.logoIsPressed()) && !(tehos.homeNyomva())) {
                if (input.buttonIsPressed(Button.A) && _set > 10) {
                    _set = Math.max(10, _set - 25)
                    led.setBrightness(_set)
                    flashstorage.put("KEP", convertToText(_set))
                    basic.pause(150)
                } else if (input.buttonIsPressed(Button.B) && _set < 255) {
                    _set = Math.min(255, _set + 25)
                    led.setBrightness(_set)
                    flashstorage.put("KEP", convertToText(_set))
                    basic.pause(150)
                } else if (input.isGesture(Gesture.Shake)) {
                    basic.showNumber(_set)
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
            while (input.logoIsPressed()) {
                basic.pause(20)
            }
        } else if (sszam == 2) {
            // --- RENDSZER ÉS SZERVIZ MENÜ ---
            app = tehos.menu([images.createImage(`
                . . # . .
                . . # . .
                # . # . #
                # . . . #
                . # # # .
                `), images.createImage(`
                # # . # #
                # . . . #
                # . . . #
                # . . . #
                # # # # #
                `), images.createImage(`
                . . # . .
                . . # . .
                . . # . .
                . . . . .
                . . # . .
                `)])
            if (tehos.homeNyomva()) {
                break;
            }
            if (app == 0) {
                flashstorage.put("TURN", "0")
                basic.showString("OK")
            } else if (app == 1) {
                flashstorage.put("TURN", "0")
                basic.showString("RST")
                control.reset()
            } else if (app == 2) {
                basic.showLeds(`
                    . . # . .
                    . . # . .
                    . . # . .
                    . . . . .
                    . . # . .
                    `)
                while (!(tehos.homeNyomva())) {
                    if (input.isGesture(Gesture.FreeFall)) {
                        app = tehos.menu([images.createImage(`
                            # # . . #
                            # # . # .
                            . . # . .
                            # # . # .
                            # # . . #
                            `), images.createImage(`
                            . . # # #
                            . # # # #
                            # . # # #
                            # . . # .
                            . # # . .
                            `)])
                        if (app == 0) {
                            ideiglenes = tehos.menu([images.createImage(`
                                . . . . .
                                . . . . .
                                . . . . .
                                . . . . .
                                . . . . .
                                `), images.createImage(`
                                # # # # #
                                # # # # #
                                # # # # #
                                # # # # #
                                # # # # #
                                `)])
                            flashstorage.put("KPO.cheat", ideiglenes == 1 ? "true" : "false")
                            basic.showString("" + (ideiglenes == 1 ? "ON" : "OFF"))
                        } else if (app == 1) {
                            basic.showNumber(control.deviceSerialNumber())
                        }
                        break;
                    }
                    basic.pause(50)
                }
            }
        } else if (sszam == 3) {
            // --- PIN CSERE (Kijavított gombkezeléssel!) ---
            tehos.zar(flashstorage.getOrDefault("PIN", "BBBB").trim().substr(0, 4))
            pinset = ""
            basic.showLeds(`
                . . # . .
                . . # . .
                # # # # #
                . . # . .
                . . # . .
                `)
            for (let lepes = 0; lepes <= 3; lepes++) {
                while (!(input.buttonIsPressed(Button.A)) && !(input.buttonIsPressed(Button.B))) {
                    basic.pause(20)
                }
                if (input.buttonIsPressed(Button.A)) {
                    pinset = "" + pinset + "A"
                    music.playTone(330, 40)
                } else {
                    pinset = "" + pinset + "B"
                    music.playTone(392, 40)
                }
                for (let x = 0; x <= 4; x++) {
                    led.plot(x, lepes)
                }
                // Megvárjuk a gomb elengedését a következő karakter előtt!
                while (input.buttonIsPressed(Button.A) || input.buttonIsPressed(Button.B)) {
                    basic.pause(20)
                }
            }
            basic.pause(300)
            // Megerősítés
            tehos.zar(pinset)
            flashstorage.put("PIN", pinset)
            basic.showIcon(IconNames.Yes)
            basic.pause(500)
        }
    }
    while (tehos.homeNyomva()) {
        basic.pause(20)
    }
}
// 0: +, 1: -, 2: *, 3: /
// 0: szam1, 1: muvelet, 2: szam2, 3: eredmeny
function tehcalc () {
    ikonok = [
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
    basic.showString("CALC")
    basic.showNumber(szam1)
    while (!(tehos.homeNyomva())) {
        // --- 0. ÉS 2. ÁLLAPOT: SZÁM BEVITELE ---
        // --- 1. ÁLLAPOT: MŰVELET VÁLASZTÁSA ---
        if (allapot == 0 || allapot == 2) {
            let aktualis = (allapot == 0) ? szam1 : szam2
if (input.buttonIsPressed(Button.B)) {
                aktualis += 1
                music.playTone(523, 30)
                if (allapot == 0) {
                    szam1 = aktualis
                } else {
                    szam2 = aktualis
                }
                basic.showNumber(aktualis)
                // Tartva gyorsan léptet
                basic.pause(120)
            } else if (input.buttonIsPressed(Button.A)) {
                aktualis += 0 - 1
                music.playTone(440, 30)
                if (allapot == 0) {
                    szam1 = aktualis
                } else {
                    szam2 = aktualis
                }
                basic.showNumber(aktualis)
                basic.pause(120)
            } else if (input.isGesture(Gesture.Shake)) {
                aktualis = 0
                if (allapot == 0) {
                    szam1 = 0
                } else {
                    szam2 = 0
                }
                music.playTone(330, 60)
                basic.showNumber(0)
            } else if (input.logoIsPressed()) {
                music.playTone(659, 60)
                while (input.logoIsPressed()) {
                    basic.pause(20)
                }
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
                while (input.buttonIsPressed(Button.B)) {
                    basic.pause(20)
                }
            } else if (input.buttonIsPressed(Button.A)) {
                muvelet = (muvelet + 3) % 4
                ikonok[muvelet].showImage(0)
                music.playTone(440, 30)
                while (input.buttonIsPressed(Button.A)) {
                    basic.pause(20)
                }
            } else if (input.logoIsPressed()) {
                music.playTone(659, 60)
                while (input.logoIsPressed()) {
                    basic.pause(20)
                }
                allapot = 2
                basic.showNumber(szam2)
            }
        }
        // --- 2. ÁLLAPOT UTÁNI SZÁMÍTÁS ---
        if (allapot == 3) {
            basic.clearScreen()
            if (muvelet == 3 && szam2 == 0) {
                music.playSoundEffect(music.builtinSoundEffect(soundExpression.sad), SoundExpressionPlayMode.InBackground)
                basic.showString("ERR")
                eredmeny = 0
            } else {
                if (muvelet == 0) {
                    eredmeny = szam1 + szam2
                } else if (muvelet == 1) {
                    eredmeny = szam1 - szam2
                } else if (muvelet == 2) {
                    eredmeny = szam1 * szam2
                } else if (muvelet == 3) {
                    eredmeny = Math.round(szam1 / szam2 * 100) / 100
                }
                music.playTone(784, 80)
                basic.showString("=" + eredmeny)
            }
            // Várakozás: A/B = új számítás, Logó = eredmény továbbvitele (Ans)
            while (!(tehos.homeNyomva())) {
                if (input.buttonIsPressed(Button.A) || input.buttonIsPressed(Button.B)) {
                    szam1 = 0
                    szam2 = 0
                    muvelet = 0
                    allapot = 0
                    while (input.buttonIsPressed(Button.A) || input.buttonIsPressed(Button.B)) {
                        basic.pause(20)
                    }
                    basic.showNumber(0)
                    break;
                } else if (input.logoIsPressed()) {
                    szam1 = eredmeny
                    szam2 = 0
                    muvelet = 0
                    allapot = 1
                    while (input.logoIsPressed()) {
                        basic.pause(20)
                    }
                    ikonok[0].showImage(0)
                    break;
                }
                basic.pause(20)
            }
        }
        basic.pause(20)
    }
    while (tehos.homeNyomva()) {
        basic.pause(20)
    }
    music.playTone(330, 50)
}
function Iránytű () {
    while (!(tehos.homeNyomva())) {
        basic.pause(50)
        if (input.isGesture(Gesture.LogoUp)) {
            basic.showArrow(ArrowNames.South)
        } else if (input.isGesture(Gesture.LogoDown)) {
            basic.showArrow(ArrowNames.North)
        } else if (input.isGesture(Gesture.TiltRight)) {
            basic.showArrow(ArrowNames.East)
        } else if (input.isGesture(Gesture.TiltLeft)) {
            basic.showArrow(ArrowNames.West)
        }
    }
    while (tehos.homeNyomva()) {
        basic.pause(20)
    }
}
function kpo () {
    jp = parseFloat(flashstorage.getOrDefault("KPO.jp", "0"))
    gp = parseFloat(flashstorage.getOrDefault("KPO.gp", "0"))
    cheatAktiv = flashstorage.getOrDefault("KPO.cheat", "false") == "true"
    sszam = 0
    basic.showString("KPO")
    while (!(tehos.homeNyomva())) {
        basic.showString("P:")
        while (!(input.logoIsPressed()) && !(tehos.homeNyomva())) {
            if (input.buttonIsPressed(Button.A)) {
                basic.showString("J:" + jp + " G:" + gp)
            } else if (input.buttonIsPressed(Button.B)) {
                flashstorage.put("KPO.jp", "0")
                flashstorage.put("KPO.gp", "0")
                gp = 0
                jp = 0
                basic.showString("0-0")
            }
            basic.pause(20)
        }
        if (tehos.homeNyomva()) {
            break;
        }
        while (input.logoIsPressed()) {
            basic.pause(20)
        }
        basic.showString("J:")
        sszam = 0
        while (!(input.logoIsPressed()) && !(tehos.homeNyomva())) {
            if (input.buttonIsPressed(Button.B)) {
                sszam = (sszam + 1) % 3
                while (input.buttonIsPressed(Button.B)) {
                    basic.pause(20)
                }
            }
            if (input.buttonIsPressed(Button.A)) {
                let maxFegyver = cheatAktiv ? 6 : 3
sszam = (sszam + 1) % maxFegyver
                while (input.buttonIsPressed(Button.A)) {
                    basic.pause(20)
                }
            }
            if (sszam == 0) {
                basic.showLeds(`
                    . . # . .
                    . # # # .
                    # # # # #
                    . # # # .
                    . . # . .
                    `)
            } else if (sszam == 1) {
                basic.showLeds(`
                    # # # # #
                    # # # # #
                    # # # # #
                    # # # # #
                    # # # # #
                    `)
            } else if (sszam == 2) {
                basic.showLeds(`
                    # # . . #
                    # # . # .
                    . . # . .
                    # # . # .
                    # # . . #
                    `)
            } else if (sszam == 3) {
                basic.showLeds(`
                    . . . # #
                    . . # . .
                    . # # # .
                    # # # # #
                    . # # # .
                    `)
            } else if (sszam == 4) {
                basic.clearScreen()
            } else if (sszam == 5) {
                basic.showLeds(`
                    # # # # #
                    # . . . #
                    # . . . #
                    # . . . #
                    # # # # #
                    `)
            }
            basic.pause(20)
        }
        if (tehos.homeNyomva()) {
            break;
        }
        while (input.logoIsPressed()) {
            basic.pause(20)
        }
        basic.showString("G:")
        gep = randint(0, 2)
        if (gep == 0) {
            basic.showLeds(`
                . . # . .
                . # # # .
                # # # # #
                . # # # .
                . . # . .
                `)
        } else if (gep == 1) {
            basic.showLeds(`
                # # # # #
                # # # # #
                # # # # #
                # # # # #
                # # # # #
                `)
        } else if (gep == 2) {
            basic.showLeds(`
                # # . . #
                # # . # .
                . . # . .
                # # . # .
                # # . . #
                `)
        }
        basic.pause(1000)
        if (gep == sszam || sszam == 5) {
            basic.showString("D")
        } else if (sszam - 1 == gep || sszam == 0 && gep == 2 || sszam == 3) {
            basic.showString("J")
            jp += 1
        } else {
            basic.showString("G")
            gp += 1
        }
        flashstorage.put("KPO.jp", convertToText(jp))
        flashstorage.put("KPO.gp", convertToText(gp))
        basic.pause(500)
    }
    while (tehos.homeNyomva()) {
        basic.pause(20)
    }
}
let gep = 0
let gp = 0
let jp = 0
let eredmeny = 0
let muvelet = 0
let ikonok: Image[] = []
let pinset = ""
let app = 0
let _set = 0
let sszam = 0
let villogas = false
let fenyero = 0
let cheatAktiv = false
let ideiglenes = 0
// 0: szam1, 1: muvelet, 2: szam2, 3: eredmeny
let allapot = 0
let szam2 = 0
let szam1 = 0
// Kapacitív érintés bekapcsolása a P1 és P2 érintkezőkre
pins.touchSetMode(TouchTarget.P1, TouchTargetMode.Capacitive)
pins.touchSetMode(TouchTarget.P2, TouchTargetMode.Capacitive)
// Mentett fényerő és hangerő betöltése
led.setBrightness(parseFloat(flashstorage.getOrDefault("KEP", "255")))
music.setVolume(parseFloat(flashstorage.getOrDefault("HANG", "127")))
// Első indítás (üdvözlőképernyő)
if (parseFloat(flashstorage.getOrDefault("TURN", "0")) == 0) {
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
    flashstorage.put("TURN", "1")
    basic.pause(500)
}
// Képernyőzár indításkor
tehos.zar(flashstorage.getOrDefault("PIN", "BBBB").trim().substr(0, 4))
// --- RENDSZER FŐCIKLUS ---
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
    	
    } else if (app == 5) {
        tehos.zar(flashstorage.getOrDefault("PIN", "BBBB").trim().substr(0, 4))
    }
    // Alkalmazásból való kilépés után visszaállítjuk az eredeti fényerőt
    led.setBrightness(parseFloat(flashstorage.getOrDefault("KEP", "255")))
    basic.clearScreen()
})
