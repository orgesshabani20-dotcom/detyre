input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Yes)
})
input.onButtonPressed(Button.AB, function () {
    basic.showIcon(IconNames.Square)
    basic.showIcon(IconNames.Target)
    basic.showIcon(IconNames.Diamond)
    basic.showIcon(IconNames.SmallDiamond)
    music.play(music.stringPlayable("E D F C B G F D ", 120), music.PlaybackMode.LoopingInBackground)
})
basic.showLeds(`
    # # # # #
    # . # . #
    # # # # #
    # . . . #
    # # # # #
    `)
basic.forever(function () {
    basic.showLeds(`
        # # # # #
        # . # . #
        # # # # #
        # . . . #
        # # # # #
        `)
})
