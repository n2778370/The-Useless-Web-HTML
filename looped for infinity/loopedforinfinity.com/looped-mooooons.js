(function (lib, img, cjs, ss, an) {

var p; // shortcut to reference prototypes
lib.webFontTxtInst = {}; 
var loadedTypekitCount = 0;
var loadedGoogleCount = 0;
var gFontsUpdateCacheList = [];
var tFontsUpdateCacheList = [];
lib.ssMetadata = [
		{name:"looped_mooooons_atlas_", frames: [[917,282,46,48],[917,332,40,41],[400,402,398,398],[0,383,398,398],[800,604,112,112],[941,0,15,268],[917,0,22,280],[515,0,400,400],[800,402,200,200],[0,783,300,158],[0,0,513,381],[1002,0,20,485],[302,783,90,90]]}
];



lib.updateListCache = function (cacheList) {		
	for(var i = 0; i < cacheList.length; i++) {		
		if(cacheList[i].cacheCanvas)		
			cacheList[i].updateCache();		
	}		
};		

lib.addElementsToCache = function (textInst, cacheList) {		
	var cur = textInst;		
	while(cur != exportRoot) {		
		if(cacheList.indexOf(cur) != -1)		
			break;		
		cur = cur.parent;		
	}		
	if(cur != exportRoot) {		
		var cur2 = textInst;		
		var index = cacheList.indexOf(cur);		
		while(cur2 != cur) {		
			cacheList.splice(index, 0, cur2);		
			cur2 = cur2.parent;		
			index++;		
		}		
	}		
	else {		
		cur = textInst;		
		while(cur != exportRoot) {		
			cacheList.push(cur);		
			cur = cur.parent;		
		}		
	}		
};		

lib.gfontAvailable = function(family, totalGoogleCount) {		
	lib.properties.webfonts[family] = true;		
	var txtInst = lib.webFontTxtInst && lib.webFontTxtInst[family] || [];		
	for(var f = 0; f < txtInst.length; ++f)		
		lib.addElementsToCache(txtInst[f], gFontsUpdateCacheList);		

	loadedGoogleCount++;		
	if(loadedGoogleCount == totalGoogleCount) {		
		lib.updateListCache(gFontsUpdateCacheList);		
	}		
};		

lib.tfontAvailable = function(family, totalTypekitCount) {		
	lib.properties.webfonts[family] = true;		
	var txtInst = lib.webFontTxtInst && lib.webFontTxtInst[family] || [];		
	for(var f = 0; f < txtInst.length; ++f)		
		lib.addElementsToCache(txtInst[f], tFontsUpdateCacheList);		

	loadedTypekitCount++;		
	if(loadedTypekitCount == totalTypekitCount) {		
		lib.updateListCache(tFontsUpdateCacheList);		
	}		
};
// symbols:



(lib.diamond4 = function() {
	this.spriteSheet = ss["looped_mooooons_atlas_"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.diamondconfett = function() {
	this.spriteSheet = ss["looped_mooooons_atlas_"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.sky3 = function() {
	this.spriteSheet = ss["looped_mooooons_atlas_"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.sky3pngcopy = function() {
	this.spriteSheet = ss["looped_mooooons_atlas_"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.terxture19 = function() {
	this.spriteSheet = ss["looped_mooooons_atlas_"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.texture1 = function() {
	this.spriteSheet = ss["looped_mooooons_atlas_"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.texture13 = function() {
	this.spriteSheet = ss["looped_mooooons_atlas_"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.texture17 = function() {
	this.spriteSheet = ss["looped_mooooons_atlas_"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.texture21 = function() {
	this.spriteSheet = ss["looped_mooooons_atlas_"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.texture6 = function() {
	this.spriteSheet = ss["looped_mooooons_atlas_"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.texturefan = function() {
	this.spriteSheet = ss["looped_mooooons_atlas_"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.texturegradient = function() {
	this.spriteSheet = ss["looped_mooooons_atlas_"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.textureround = function() {
	this.spriteSheet = ss["looped_mooooons_atlas_"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();
// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.Tween3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.texture13();
	this.instance.parent = this;
	this.instance.setTransform(-49.3,-13.2,0.364,0.364,0,-79.5,100.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-50.8,-13.2,101.6,26.4);


(lib.Symbol15 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.terxture19();
	this.instance.parent = this;
	this.instance.setTransform(-12,-12,0.214,0.214);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-12,-12,24,24);


(lib.Symbol13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.texture21();
	this.instance.parent = this;
	this.instance.setTransform(-11.3,-11.3,0.113,0.113);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-11.3,-11.3,22.7,22.7);


(lib.Symbol8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.terxture19();
	this.instance.parent = this;
	this.instance.setTransform(-15.4,-15.4,0.276,0.276);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-15.4,-15.4,30.9,30.9);


(lib.Symbol5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.texture6();
	this.instance.parent = this;
	this.instance.setTransform(-17.3,-9.1,0.115,0.115);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-17.3,-9.1,34.6,18.2);


(lib.snow = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","rgba(255,255,255,0)"],[0,0.502],0,0,0,0,0,16.1).s().p("AhoBpQgsgtACg8QgCg7AsgtQArgrA9AAQA7AAAsArQArAtACA7QgCA8grAtQgsAqg7AAQg9AAgrgqg");
	this.shape.setTransform(0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.snow, new cjs.Rectangle(-14.6,-14.6,29.5,29.5), null);


(lib.rTween27 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.texture1();
	this.instance.parent = this;
	this.instance.setTransform(8.6,-107.7,0.586,0.586,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-0.2,-107.7,8.8,157);


(lib.rTween25 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(203,203,203,0.671)","#F2F2F2"],[0,1],-29.2,0,29.3,0).s().p("AkiBKQgNiTBfhxQBfhyCTgNQCTgMBwBdInLIjQhvhfgNiSg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-29.2,-31.5,58.5,63.1);


(lib.rTween23 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AkXkYIASgLQAjgVAlgMQA2gRA5AAQAsABAtAMQANADAMAFQA6ATAtAjQAcAWAXAbQAXAaASAfQAQAcALAdQAnBngfBwQgmCRiCBLIgSAKg");
	mask.setTransform(14.5,0);

	// Layer 2
	this.instance = new lib.sky3pngcopy();
	this.instance.parent = this;
	this.instance.setTransform(-67,-56.5,0.288,0.288);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-13.5,-34.2,56,68.4);


(lib.rTween21 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.diamondconfett();
	this.instance.parent = this;
	this.instance.setTransform(-6.9,-14.6,0.291,0.291);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-6.9,-14.6,11.6,11.9);


(lib.rTween17 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.texture13();
	this.instance.parent = this;
	this.instance.setTransform(16.1,-46.7,0.267,0.267,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(10.2,-46.7,5.9,74.7);


(lib.rTween15 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.textureround();
	this.instance.parent = this;
	this.instance.setTransform(32.6,49.7,0.662,0.662);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(32.6,49.7,59.6,59.6);


(lib.rTween13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.diamondconfett();
	this.instance.parent = this;
	this.instance.setTransform(18,-17.2,0.64,0.64);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(18,-17.2,25.6,26.3);


(lib.rTween5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.diamond4();
	this.instance.parent = this;
	this.instance.setTransform(-18.7,1.3,0.385,0.385);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-18.7,1.3,17.8,18.5);


(lib.rTween3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#FFFFFF","#333333"],[0,1],-10.2,9,10.1,9).s().p("AhkHJICHuVIBCAAIipOZg");
	this.shape.setTransform(6.3,-8.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-3.7,-55,20.2,92.3);


(lib.rTween1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.diamond4();
	this.instance.parent = this;
	this.instance.setTransform(1,10.9,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(1,10.9,23,24);


(lib.rSymbol3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.texturegradient();
	this.instance.parent = this;
	this.instance.setTransform(111.6,-67.2,0.422,0.422,0,48.5,-131.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-47.2,-73.5,158.9,142);


(lib.rrcmyk_striped_cube = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.instance = new lib.sky3();
	this.instance.parent = this;
	this.instance.setTransform(26.3,-37.6,0.145,0.145);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(26.3,-37.6,57.9,57.9);


(lib.rcmyk_stripes = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.texturefan();
	this.instance.parent = this;
	this.instance.setTransform(-120.1,25.5,0.179,0.179);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-120.1,25.5,91.7,68.1);


(lib.Symbol16 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.Symbol15("synched",0);
	this.instance.parent = this;
	this.instance.setTransform(33.4,-29,1,1,0,0,0,33.4,-29);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:360},49).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-12,-12,24,24);


(lib.Symbol14 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.Symbol13("synched",0);
	this.instance.parent = this;
	this.instance.setTransform(-86.2,-46.8,1,1,0,0,0,-27.6,-100.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:360},59).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-70,42.1,22.7,22.7);


(lib.Symbol12 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.Tween3("synched",0);
	this.instance.parent = this;
	this.instance.setTransform(65.3,21.1,1,1,0,0,0,65.3,21.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:360},39).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-50.8,-13.2,101.6,26.4);


(lib.Symbol9 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.Symbol8("synched",0);
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:360},54).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-15.4,-15.4,30.9,30.9);


(lib.Symbol7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.Symbol5("synched",0);
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:360},24).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-17.3,-9.1,34.6,18.2);


(lib.Symbol6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.Symbol7();
	this.instance.parent = this;
	this.instance.setTransform(-240,-19.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-164.8,y:0},52).to({x:-240,y:-19.7},47).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-257.3,-28.8,34.6,18.2);


(lib.rSymbol19 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rTween27("synched",0);
	this.instance.parent = this;
	this.instance.setTransform(10,50.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:360},69).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(9.8,-56.8,8.8,157);


(lib.rSymbol18 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rTween25("synched",0);
	this.instance.parent = this;
	this.instance.setTransform(29.3,31.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:360},89).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,58.5,63.1);


(lib.rSymbol17 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rTween23("synched",0);
	this.instance.parent = this;
	this.instance.setTransform(56.8,51.7,1,1,0,0,0,14.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:720},36).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(28.8,17.5,56,68.4);


(lib.rSymbol16 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rTween21("synched",0);
	this.instance.parent = this;
	this.instance.setTransform(65.9,55.3,1,1,0,0,0,-55.6,41.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:360},89).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(114.6,-1.3,11.6,11.9);


(lib.rSymbol14 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rTween17("synched",0);
	this.instance.parent = this;
	this.instance.setTransform(44.9,5.6,1,1,0,0,0,12,-9.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:360},69).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(43.1,-31.7,5.9,74.7);


(lib.rSymbol13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rcmyk_stripes("synched",0);
	this.instance.parent = this;
	this.instance.setTransform(180.6,115.1,2.601,2.601,-45,0,0,-74.2,59.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:315},82).to({scaleX:2.6,scaleY:2.6,rotation:489.6,x:363,y:34.9},32).to({rotation:549.6,x:363.1,y:34.8},13).to({scaleX:2.6,scaleY:2.6,rotation:675,x:180.6,y:115.1},46).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(33.5,-31.8,293.9,293.9);


(lib.rSymbol12 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rTween15("synched",0);
	this.instance.parent = this;
	this.instance.setTransform(-54.7,41.1,1,1,0,0,0,-74.5,19.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:360},99).to({rotation:720},60).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(52.4,71,59.6,59.6);


(lib.rSymbol11 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rTween13("synched",0);
	this.instance.parent = this;
	this.instance.setTransform(43.1,8.5,1,1,0,0,0,30.8,-4.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:537,x:-323.2,y:32.9},57).to({startPosition:0},1).to({rotation:360,x:43.1,y:8.5},58).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(30.3,-4.6,25.6,26.3);


(lib.rSymbol7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rTween5("synched",0);
	this.instance.parent = this;
	this.instance.setTransform(2.5,23.3,1,1,0,0,0,-9.8,10.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:360,x:-110.5,y:150.7},45).to({rotation:720,x:2.5,y:23.3},47).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-6.4,14,17.8,18.5);


(lib.rSymbol6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rTween3("synched",0);
	this.instance.parent = this;
	this.instance.setTransform(12.3,12.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:360,x:-22.9,y:-56.6},81).to({rotation:720,x:12.3,y:12.7},78).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(8.5,-42.3,20.2,92.3);


(lib.rSymbol5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rTween1("synched",0);
	this.instance.parent = this;
	this.instance.setTransform(25.2,23.9,1,1,135,0,0,12.5,22.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:495,x:199.9,y:63.8},47).to({rotation:855},53).to({rotation:1575,x:25.2,y:23.9},54).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(8.7,7.2,33.2,33.2);


(lib.rSymbol4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rSymbol3("synched",0);
	this.instance.parent = this;
	this.instance.setTransform(32.1,-2.5,1,1,0,0,0,32.1,-2.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:360},74).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-47.2,-73.5,158.9,142);


(lib.rSymbol2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rrcmyk_striped_cube("synched",0);
	this.instance.parent = this;
	this.instance.setTransform(191.5,40.3,1.603,1.603,0,0,0,55.2,-8.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:360},69).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(145.2,-6,92.9,92.9);


(lib.rfbase3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 10
	this.instance = new lib.rSymbol4();
	this.instance.parent = this;
	this.instance.setTransform(-73.6,-185.3,1,1,15,0,0,32.1,-2.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer 5
	this.instance_1 = new lib.texture17();
	this.instance_1.parent = this;
	this.instance_1.setTransform(-340.6,-120.8,0.221,0.221);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Layer 4
	this.instance_2 = new lib.Symbol6();
	this.instance_2.parent = this;
	this.instance_2.setTransform(-5.3,131.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Layer 7
	this.instance_3 = new lib.Symbol16();
	this.instance_3.parent = this;
	this.instance_3.setTransform(-290.6,30);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Layer 6
	this.instance_4 = new lib.Symbol12();
	this.instance_4.parent = this;
	this.instance_4.setTransform(-344.4,74.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

}).prototype = getMCSymbolPrototype(lib.rfbase3, new cjs.Rectangle(-395.2,-274.5,416.8,395.6), null);


(lib.rfbase2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 11
	this.instance = new lib.rSymbol13();
	this.instance.parent = this;
	this.instance.setTransform(-307.8,173.6,0.651,0.651,0,0,0,83.8,26);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer 14
	this.instance_1 = new lib.rSymbol17();
	this.instance_1.parent = this;
	this.instance_1.setTransform(-238,-211.2,1,1,0,0,0,56.8,51.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Layer 2
	this.instance_2 = new lib.rSymbol5();
	this.instance_2.parent = this;
	this.instance_2.setTransform(-249.4,13.5,1,1,0,0,0,25.3,23.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = getMCSymbolPrototype(lib.rfbase2, new cjs.Rectangle(-340.6,-267.7,191.5,595.1), null);


(lib.Symbol19 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rSymbol6();
	this.instance.parent = this;
	this.instance.setTransform(47.4,21.6,1,1,105,0,0,27.1,-47.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:465},79).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-47.2,-21.5,94.4,43.4);


(lib.Symbol18 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rSymbol2();
	this.instance.parent = this;
	this.instance.setTransform(0.2,0.1,0.83,0.83,105,0,0,191.6,40.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.83,scaleY:0.83,x:-179.3,y:-255.2},69).to({scaleX:0.83,scaleY:0.83,x:0.2,y:0.1},70).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-47.2,-47.1,94.4,94.4);


(lib.Symbol17 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rSymbol18();
	this.instance.parent = this;
	this.instance.setTransform(0,0,1,1,0,0,0,29.2,31.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-240.1,y:-175.4},39).wait(50).to({x:0,y:0},60).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-29.2,-31.5,58.5,63.1);


(lib.Symbol10 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.Symbol9();
	this.instance.parent = this;
	this.instance.setTransform(56,151.8,1,1,0,0,0,0,-0.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regY:-0.5,scaleX:1,scaleY:1,rotation:527.5,x:27.5,y:61.4},40).to({regY:-0.6,scaleX:1,scaleY:1,rotation:360,x:56,y:151.8},46).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(40.6,137,30.9,30.9);


(lib.rfinout3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rfbase3();
	this.instance.parent = this;
	this.instance.setTransform(-128.3,-305.4,1,1,0,0,0,-66.2,-185.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.rfinout3, new cjs.Rectangle(-457.4,-394.6,416.8,395.6), null);


(lib.rfinout2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rfbase2();
	this.instance.parent = this;
	this.instance.setTransform(-278.9,-100.1,1,1,0,0,0,-216.8,20);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.rfinout2, new cjs.Rectangle(-402.7,-387.8,191.5,595.1), null);


(lib.rfbase = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 3
	this.instance = new lib.Symbol17();
	this.instance.parent = this;
	this.instance.setTransform(7.1,319.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer 2
	this.instance_1 = new lib.Symbol14();
	this.instance_1.parent = this;
	this.instance_1.setTransform(-241.2,440);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Layer 6
	this.instance_2 = new lib.Symbol10();
	this.instance_2.parent = this;
	this.instance_2.setTransform(-320.4,248.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Layer 12
	this.instance_3 = new lib.Symbol18();
	this.instance_3.parent = this;
	this.instance_3.setTransform(-28.5,551.9);

	this.instance_4 = new lib.rSymbol16();
	this.instance_4.parent = this;
	this.instance_4.setTransform(-424.9,404.8,1,1,0,0,0,18.1,25.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3}]}).wait(1));

	// Layer 11
	this.instance_5 = new lib.rSymbol12();
	this.instance_5.parent = this;
	this.instance_5.setTransform(-204.4,4.3,0.601,0.601,-90,0,0,82.2,100.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Layer 9
	this.instance_6 = new lib.rSymbol19();
	this.instance_6.parent = this;
	this.instance_6.setTransform(-241.5,183.8,1,1,0,0,0,10,50.9);

	this.instance_7 = new lib.rSymbol14();
	this.instance_7.parent = this;
	this.instance_7.setTransform(-300.1,-33.2,1,1,45,0,0,49,5.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6}]}).wait(1));

	// Layer 13
	this.instance_8 = new lib.rSymbol7();
	this.instance_8.parent = this;
	this.instance_8.setTransform(85.3,82.6,1,1,0,0,0,12.2,12.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Layer 10
	this.instance_9 = new lib.Symbol19();
	this.instance_9.parent = this;
	this.instance_9.setTransform(-358.3,97.7);

	this.instance_10 = new lib.rSymbol11();
	this.instance_10.parent = this;
	this.instance_10.setTransform(-85.5,73.6,0.775,0.775,0,0,0,43.1,8.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.rfbase, new cjs.Rectangle(-405.5,-63.8,489.9,662.9), null);


(lib.rfscale3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rfinout3();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-360},149).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-457.4,-394.6,416.8,395.6);


(lib.rfscale2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rfinout2();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:362.3},149).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-402.7,-387.8,191.5,595.1);


(lib.rfinout = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rfbase();
	this.instance.parent = this;
	this.instance.setTransform(71.8,-58.9,1,1,-94.1,0,0,-140,300.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.rfinout, new cjs.Rectangle(-282,-268.7,641.5,489), null);


(lib.rfarray3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rfscale3();
	this.instance.parent = this;
	this.instance.setTransform(0,0,1,1,-40);

	this.instance_1 = new lib.rfscale3();
	this.instance_1.parent = this;
	this.instance_1.setTransform(0,0,1,1,-80);

	this.instance_2 = new lib.rfscale3();
	this.instance_2.parent = this;
	this.instance_2.setTransform(0,0,1,1,-120);

	this.instance_3 = new lib.rfscale3();
	this.instance_3.parent = this;
	this.instance_3.setTransform(0,0,1,1,-160);

	this.instance_4 = new lib.rfscale3();
	this.instance_4.parent = this;
	this.instance_4.setTransform(0,0,1,1,160);

	this.instance_5 = new lib.rfscale3();
	this.instance_5.parent = this;
	this.instance_5.setTransform(0,0,1,1,120);

	this.instance_6 = new lib.rfscale3();
	this.instance_6.parent = this;
	this.instance_6.setTransform(0,0,1,1,80);

	this.instance_7 = new lib.rfscale3();
	this.instance_7.parent = this;
	this.instance_7.setTransform(0,0,1,1,40);

	this.instance_8 = new lib.rfscale3();
	this.instance_8.parent = this;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.rfarray3, new cjs.Rectangle(-463.3,-460.7,924.2,929.9), null);


(lib.rfarray2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rfscale2();
	this.instance.parent = this;
	this.instance.setTransform(0,0,1,1,-40);

	this.instance_1 = new lib.rfscale2();
	this.instance_1.parent = this;
	this.instance_1.setTransform(0,0,1,1,-80);

	this.instance_2 = new lib.rfscale2();
	this.instance_2.parent = this;
	this.instance_2.setTransform(0,0,1,1,-120);

	this.instance_3 = new lib.rfscale2();
	this.instance_3.parent = this;
	this.instance_3.setTransform(0,0,1,1,-160);

	this.instance_4 = new lib.rfscale2();
	this.instance_4.parent = this;
	this.instance_4.setTransform(0,0,1,1,160);

	this.instance_5 = new lib.rfscale2();
	this.instance_5.parent = this;
	this.instance_5.setTransform(0,0,1,1,120);

	this.instance_6 = new lib.rfscale2();
	this.instance_6.parent = this;
	this.instance_6.setTransform(0,0,1,1,80);

	this.instance_7 = new lib.rfscale2();
	this.instance_7.parent = this;
	this.instance_7.setTransform(0,0,1,1,40);

	this.instance_8 = new lib.rfscale2();
	this.instance_8.parent = this;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.rfarray2, new cjs.Rectangle(-541.5,-542.3,1068.1,1066.6), null);


(lib.rfscale = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rfinout();
	this.instance.parent = this;
	this.instance.setTransform(0.9,-2.3,1,1,0,0,0,-124,239.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:360},269).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-157.2,-510.4,641.5,489.2);


(lib.rfarray = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rfscale();
	this.instance.parent = this;
	this.instance.setTransform(-2.5,-2.5,1,1,-40);

	this.instance_1 = new lib.rfscale();
	this.instance_1.parent = this;
	this.instance_1.setTransform(-2.5,-2.5,1,1,-80);

	this.instance_2 = new lib.rfscale();
	this.instance_2.parent = this;
	this.instance_2.setTransform(-2.5,-2.5,1,1,-120);

	this.instance_3 = new lib.rfscale();
	this.instance_3.parent = this;
	this.instance_3.setTransform(-2.5,-2.5,1,1,-160);

	this.instance_4 = new lib.rfscale();
	this.instance_4.parent = this;
	this.instance_4.setTransform(-2.5,-2.5,1,1,-160);

	this.instance_5 = new lib.rfscale();
	this.instance_5.parent = this;
	this.instance_5.setTransform(-2.5,-2.5,1,1,160);

	this.instance_6 = new lib.rfscale();
	this.instance_6.parent = this;
	this.instance_6.setTransform(-2.5,-2.5,1,1,120);

	this.instance_7 = new lib.rfscale();
	this.instance_7.parent = this;
	this.instance_7.setTransform(-2.5,-2.5,1,1,80);

	this.instance_8 = new lib.rfscale();
	this.instance_8.parent = this;
	this.instance_8.setTransform(-2.5,-2.5,1,1,40);

	this.instance_9 = new lib.rfscale();
	this.instance_9.parent = this;
	this.instance_9.setTransform(-2.5,-2.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.rfarray, new cjs.Rectangle(-643,-666.3,1307.3,1313.2), null);


(lib.rfsetoftwo_arrays = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rfarray();
	this.instance.parent = this;
	this.instance.setTransform(0,0,0.951,0.951);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer 2
	this.instance_1 = new lib.rfarray2();
	this.instance_1.parent = this;
	this.instance_1.setTransform(-3.9,-0.2,0.911,0.911,0,0,0,-22.3,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.rfsetoftwo_arrays, new cjs.Rectangle(-611.5,-633.6,1243.3,1248.9), null);


// stage content:
(lib.loopedmooooons = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

// timeline functions:
	this.frame_0 = function() {
		/* Click to Go to Web Page
		Clicking on the specified symbol instance loads the URL in a new browser window.
		
		Instructions:
		1. Replace http://www.adobe.com with the desired URL address.
		   Keep the quotation marks ("").
		*/
		
		this.gotonext.addEventListener("click", fl_ClickToGoToWebPage_2);
		
		function fl_ClickToGoToWebPage_2() {
			window.open("https://loopedforinfinity.com/4.html");
		}
	}
// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// Layer 1
	this.instance = new lib.rfsetoftwo_arrays();
	this.instance.parent = this;
	this.instance.setTransform(340.9,247,0.892,0.892);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer 2
	this.instance_1 = new lib.rfarray3();
	this.instance_1.parent = this;
	this.instance_1.setTransform(359.8,246.5,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(145.5,-77.2,1108.7,1113.7);
// library properties:
lib.properties = {
	width: 700,
	height: 482,
	fps: 18,
	color: "#000000",
	opacity: 1.00,
	webfonts: {},
	manifest: [
		{src:"images/looped_mooooons_atlas_.png", id:"looped_mooooons_atlas_"}
	],
	preloads: []
};




})(lib = lib||{}, images = images||{}, createjs = createjs||{}, ss = ss||{}, AdobeAn = AdobeAn||{});
var lib, images, createjs, ss, AdobeAn;