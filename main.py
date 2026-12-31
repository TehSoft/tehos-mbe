def menü(array: List[Image]):
    global app, ideiglenes
    array[0].show_image(0)
    while not (input.logo_is_pressed()):
        if input.button_is_pressed(Button.B):
            app += 1
            if app == len(array):
                app = 0
        elif input.button_is_pressed(Button.A):
            app += -1
            if app == -1:
                app = len(array) - 1
        if app != ideiglenes:
            ideiglenes = app
            array[app].show_image(0)
    return app
def Settings():
    global _set, app
    while True:
        if input.button_is_pressed(Button.A):
            basic.show_leds("""
                . . # . #
                . # # . .
                # # # . #
                . # # . .
                . . # . #
                """)
            basic.pause(2000)
            basic.clear_screen()
            _set = parse_float(flashstorage.get_or_default("HANG", "127"))
            while not (input.logo_is_pressed()):
                if input.button_is_pressed(Button.A) and 0 < _set:
                    _set += -1
                    music.set_volume(_set)
                    music.play(music.tone_playable(262, music.beat(BeatFraction.WHOLE)),
                        music.PlaybackMode.UNTIL_DONE)
                    flashstorage.put("HANG", convert_to_text(_set))
                elif input.button_is_pressed(Button.B) and 255 > _set:
                    _set += 1
                    music.set_volume(_set)
                    music.play(music.tone_playable(262, music.beat(BeatFraction.WHOLE)),
                        music.PlaybackMode.UNTIL_DONE)
                    flashstorage.put("HANG", convert_to_text(_set))
                elif input.is_gesture(Gesture.SHAKE):
                    basic.show_number(_set)
        elif input.button_is_pressed(Button.B):
            basic.show_leds("""
                . # . # .
                # . # . #
                . # . # .
                # . # . #
                . # . # .
                """)
            basic.pause(2000)
            basic.clear_screen()
            _set = parse_float(flashstorage.get_or_default("KEP", "255"))
            while not (input.logo_is_pressed()):
                if input.button_is_pressed(Button.A) and 0 < _set:
                    _set += -1
                    music.set_volume(_set)
                    basic.show_leds("""
                        # # # # #
                        # # # # #
                        # # # # #
                        # # # # #
                        # # # # #
                        """)
                    flashstorage.put("KEP", convert_to_text(_set))
                elif input.button_is_pressed(Button.B) and 255 > _set:
                    _set += 1
                    music.set_volume(_set)
                    basic.show_leds("""
                        # # # # #
                        # # # # #
                        # # # # #
                        # # # # #
                        # # # # #
                        """)
                    flashstorage.put("KEP", convert_to_text(_set))
                elif input.is_gesture(Gesture.SHAKE):
                    basic.show_number(_set)
        elif input.logo_is_pressed():
            while not (input.logo_is_pressed()):
                app = menü([images.create_image("""
                            . . # . .
                            . . # . .
                            # . # . #
                            # . . . #
                            # # # # #
                            """),
                        images.create_image("""
                            # # . # #
                            # . . . #
                            # . . . #
                            # . . . #
                            # # # # #
                            """)])
                if app == 0:
                    basic.clear_screen()
                    flashstorage.put("TURN", "0")
                    basic.show_leds("""
                        # # # # #
                        . . # . .
                        . . # . .
                        . . # . .
                        . . # . .
                        """)
                    basic.show_leds("""
                        . # # # .
                        # . . . #
                        # . . . #
                        # . . . #
                        . # # # .
                        """)
                    basic.show_leds("""
                        . # # # #
                        # . . . .
                        . # # # .
                        . . . . #
                        # # # # .
                        """)
                    basic.clear_screen()
                    break
                elif app == 1:
                    basic.clear_screen()
                    flashstorage.put("TURN", "0")
                    basic.show_leds("""
                        # # # # #
                        . . # . .
                        . . # . .
                        . . # . .
                        . . # . .
                        """)
                    basic.show_leds("""
                        . # # # .
                        # . . . #
                        # . . . #
                        # . . . #
                        . # # # .
                        """)
                    basic.show_leds("""
                        . # # # #
                        # . . . .
                        . # # # .
                        . . . . #
                        # # # # .
                        """)
                    control.reset()
        elif input.is_gesture(Gesture.FREE_FALL):
            pass
def Iránytű():
    while True:
        basic.pause(100)
        if input.is_gesture(Gesture.LOGO_UP):
            basic.show_arrow(ArrowNames.SOUTH)
        elif input.is_gesture(Gesture.LOGO_DOWN):
            basic.show_arrow(ArrowNames.NORTH)
        elif input.is_gesture(Gesture.TILT_RIGHT):
            basic.show_arrow(ArrowNames.EAST)
        elif input.is_gesture(Gesture.TILT_LEFT):
            basic.show_arrow(ArrowNames.WEST)
def kpo():
    global jp, gp, sszam, gep
    jp = parse_float(flashstorage.get_or_default("KPO.jp", "0"))
    gp = parse_float(flashstorage.get_or_default("KPO.gp", "0"))
    sszam = 0
    basic.show_string("KPO")
    basic.clear_screen()
    basic.show_string("P:")
    while True:
        while not (input.logo_is_pressed()):
            if input.button_is_pressed(Button.A):
                basic.show_string("Jp-Gp:")
                basic.show_number(jp - gp)
                basic.pause(100)
                basic.show_string("Gp:")
                basic.show_number(gp)
                basic.pause(100)
                basic.show_string("Jp:")
                basic.show_number(jp)
            elif input.button_is_pressed(Button.B):
                flashstorage.put("KPO.jp", "0")
                flashstorage.put("KPO.gp", "0")
                gp = 0
                jp = 0
        basic.pause(1000)
        basic.show_string("J:")
        basic.show_leds("""
            . . # . .
            . # # # .
            # # # # #
            . # # # .
            . . # . .
            """)
        while not (input.logo_is_pressed()):
            if input.button_is_pressed(Button.B):
                basic.pause(100)
                sszam += 1
                if sszam >= 3:
                    sszam = 0
            if input.button_is_pressed(Button.A):
                basic.pause(100)
                sszam += 1
                if sszam >= 6:
                    sszam = 0
            if sszam == 0:
                basic.show_leds("""
                    . . # . .
                    . # # # .
                    # # # # #
                    . # # # .
                    . . # . .
                    """)
            elif sszam == 1:
                basic.show_leds("""
                    # # # # #
                    # # # # #
                    # # # # #
                    # # # # #
                    # # # # #
                    """)
            elif sszam == 2:
                basic.show_leds("""
                    # # . . #
                    # # . # .
                    . . # . .
                    # # . # .
                    # # . . #
                    """)
            elif sszam == 3:
                basic.show_leds("""
                    . . . # #
                    . . # . .
                    . # # # .
                    # # # # #
                    . # # # .
                    """)
            elif sszam == 4:
                basic.show_leds("""
                    . . . . .
                    . . . . .
                    . . . . .
                    . . . . .
                    . . . . .
                    """)
            elif sszam == 5:
                basic.show_leds("""
                    # # # # #
                    # . . . #
                    # . . . #
                    # . . . #
                    # # # # #
                    """)
        basic.pause(100)
        basic.show_string("G:")
        basic.pause(1000)
        gep = randint(0, 2)
        if gep == 0:
            basic.show_leds("""
                . . # . .
                . # # # .
                # # # # #
                . # # # .
                . . # . .
                """)
        elif gep == 1:
            basic.show_leds("""
                # # # # #
                # # # # #
                # # # # #
                # # # # #
                # # # # #
                """)
        elif gep == 2:
            basic.show_leds("""
                # # . . #
                # # . # .
                . . # . .
                # # . # .
                # # . . #
                """)
        basic.pause(1000)
        if gep == sszam:
            basic.show_string(" ny: D")
            basic.pause(100)
        elif sszam - 1 == gep or sszam == 1 and gep == 3:
            basic.show_string(" ny: J")
            basic.pause(100)
            jp += 1
        elif sszam == 3:
            basic.show_string(" ny: J")
            basic.pause(100)
            jp += 1
        elif sszam == 4:
            basic.show_string(" ny: G")
            basic.pause(100)
            gp += 1
        elif sszam == 5:
            basic.show_string(" ny: D")
            basic.pause(100)
        else:
            basic.show_string(" ny: G")
            basic.pause(100)
            gp += 1
        flashstorage.put("KPO.jp", convert_to_text(jp))
        flashstorage.put("KPO.gp", convert_to_text(gp))
        basic.pause(1000)
gep = 0
sszam = 0
gp = 0
jp = 0
ideiglenes = 0
app = 0
_set = 0
pins.touch_set_mode(TouchTarget.P1, TouchTargetMode.CAPACITIVE)
pins.touch_set_mode(TouchTarget.P2, TouchTargetMode.CAPACITIVE)
led.set_brightness(parse_float(flashstorage.get_or_default("KEP", "255")))
music.set_volume(parse_float(flashstorage.get_or_default("HANG", "127")))
if parse_float(flashstorage.get_or_default("TURN", "0")) == 0:
    music.play(music.string_playable("E D G F B A C5 B ", 500),
        music.PlaybackMode.IN_BACKGROUND)
    basic.show_icon(IconNames.COW)
    basic.pause(500)
    basic.clear_screen()
    basic.show_string("TehenOS")
    basic.clear_screen()
    flashstorage.put("TURN", "1")
basic.show_string("PIN:")
basic.show_leds("""
    . . # . .
    . . # . .
    # # # # #
    . . # . .
    . . # . .
    """)
PIN = " "
_set = 0
while True:
    if input.button_is_pressed(Button.A) or input.button_is_pressed(Button.B):
        if input.button_is_pressed(Button.A):
            PIN = "" + PIN + "A"
        elif input.button_is_pressed(Button.B):
            PIN = "" + PIN + "B"
        if len(PIN) == 2:
            basic.show_leds("""
                # # # . .
                # # # . .
                # # # # #
                . . # . .
                . . # . .
                """)
        elif len(PIN) == 3:
            basic.show_leds("""
                # # # # #
                # # # # #
                # # # # #
                . . # . .
                . . # . .
                """)
        elif len(PIN) == 4:
            basic.show_leds("""
                # # # # #
                # # # # #
                # # # # #
                # # # . .
                # # # . .
                """)
        elif len(PIN) == 5:
            basic.show_leds("""
                # # # # #
                # # # # #
                # # # # #
                # # # # #
                # # # # #
                """)
            if PIN == " " + flashstorage.get_or_default("PIN", "BBBB"):
                break
            else:
                music.play(music.create_sound_expression(WaveShape.SQUARE,
                        3900,
                        5000,
                        0,
                        255,
                        5000,
                        SoundExpressionEffect.TREMOLO,
                        InterpolationCurve.CURVE),
                    music.PlaybackMode.IN_BACKGROUND)
                PIN = " "
                _set += 1
                if 2 < _set:
                    basic.show_leds("""
                        # # . # #
                        # # . # #
                        . . . . .
                        . # # # .
                        # . . . #
                        """)
                    _set = 0
                    music.play(music.string_playable("C5 B C5 B C5 B C5 B ", 40),
                        music.PlaybackMode.IN_BACKGROUND)
                    basic.pause(30000)
                basic.show_leds("""
                    . . # . .
                    . . # . .
                    # # # # #
                    . . # . .
                    . . # . .
                    """)
app = menü([images.create_image("""
            . # . # .
            # # # # #
            . # # # .
            # # # # #
            . # . # .
            """),
        images.create_image("""
            # # . . #
            # # . # .
            . . # . .
            # # . # .
            # # . . #
            """),
        images.create_image("""
            . . # # #
            . . . # #
            . . # . #
            . # . . .
            # . . . .
            """),
        images.create_image("""
            # . # . #
            # . # . #
            . . . . .
            # # # # #
            . # # # .
            """),
        images.create_image("""
            . # # # #
            . # . . #
            . # . . #
            # # . # #
            # # . # #
            """)])
basic.clear_screen()
if app == 0:
    Settings()
elif app == 1:
    kpo()
elif app == 2:
    Iránytű()
elif app == 3:
    led.set_brightness(255)
    basic.show_leds("""
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        """)
else:
    basic.clear_screen()