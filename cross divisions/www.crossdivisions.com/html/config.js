var Config = {};

//base:
Config.debug = false;
Config.framerate = 60;
Config.backgroundColor = '#fff';

//piece:
Config.colorSets = [
    ["#000", "#0f0"],
    ["#000", "#0ff"],
    ["#000", "#f00"],
    ["#000", "#00f"],
    ["#000", "#f0f"]
];

Config.tweenDurationMin = 800;//in frames
Config.tweenDurationMax = 1200;//in frames

Config.tweenEase = createjs.Ease.linear;//see http://www.createjs.com/demos/tweenjs/tween_sparktable

Config.intervalMin = 100;//in frames
Config.intervalMax = 160;//in frames

Config.perpendicularChance = 1;//chance that split is perpendicular to movement of parent, [0 .. 1]

Config.headStartOn = true;