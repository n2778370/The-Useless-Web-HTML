var Config = {};

Config.gridShortSize = 8;//how many rows/cols on shortest side of window. NB: boardsizes: US/UK 8x8, Int'l/standard 10x10

Config.moveIntervalMin = 3;//in frames, 25 fps
Config.moveIntervalMax = 8;
Config.jumpIntervalMin = 2;//in frames, 25 fps
Config.jumpIntervalMax = 3;

Config.pieceSize = .7;//as percentage (0..1) of square width
Config.pieceStrokeWidth = 2;

//DEPRECATED, DONT USE ANYMORE:
Config.keepJumpedPieces = false;//Can be toggled runtime with 'k'
Config.backwardMoveEnabled = false;//Can be toggled runtime with 'b'
Config.autoRefill = false;//Can be toggled runtime with 'a'

Config.sounds = [
    "sounds/checkers-sound-1",
    "sounds/checkers-sound-2"
];

/*
KEYBOARD SHORTCUTS:
r : reset board
p : toggle pause
m : move once (when paused)
f : toggle fast mode (when not paused)
k : toggle Config.keepJumpedPieces
a : toggle Config.autoRefill
*/