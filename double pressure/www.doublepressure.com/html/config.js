var Config = {};

//base:
Config.debug = false;
Config.framerate = 60;
Config.backgroundColor = '#808080';


//constants, dont change
var SpeedMode = {EQUAL:0,INDIVIDUAL:1};
var DirMode = {EQUAL:0, INDIVIDUAL:1, CW:2, CCW:3};


//piece:
Config.ballColor = "#B3B3B3";
Config.ballRadius = .11;//relative to shortest side. See also scaleByAspectRatio
Config.ballCount = 4;
Config.ballCollisionsOn = true;
Config.ballOutlineOn = false;

Config.initialSpread = 1.5;//higher is more initial distance between balls

Config.speedMinMax = [.000025, .00010];//offset per frame, relative to perimeter
Config.speedMode = SpeedMode.INDIVIDUAL;//ball speed: EQUAL, INDIVIDUAL

Config.directionMode = DirMode.INDIVIDUAL;//EQUAL, INDIVIDUAL, CW (all clockwise), CCW (all counterclockwise)

Config.polyColor = "#CCCCCC";
Config.polyOutlineOn = true;

Config.resetOnClick = true;

//NB: scale factor for ballRadius
Config.scaleByAspectRatio = [.5, 1, 1, .707, 2, 1];

//
Config.liveTweaks = {n:["ballCount",0],r:["ballRadius",0],s:["speedMode",0],d:["directionMode",0],c:["ballCollisionsOn",2]};