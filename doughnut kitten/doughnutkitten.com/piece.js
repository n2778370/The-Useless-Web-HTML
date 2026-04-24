(function(window) {

	var Piece = function(canvases, config) {
		this.initialize(canvases[1], config);
		this.stageCache = new createjs.Stage(canvases[0]);
		this.stageCache.autoClear = false;
	}

	var p = Piece.prototype = new BasePiece();
	//
	p.initialize = function(canvas, config) {
		BasePiece.prototype.initialize.call(this, canvas, config);
	}

	p.onKeyUp = function(e) {
		BasePiece.prototype.onKeyUp.call(this, e);
		if (!this.config.debug) return;
		var c = String.fromCharCode(e.which);
		if (c == "R") this.reset();
		if (c == "K") this.swapKitten();
	}



	/*********************************
	 *			    FLOW
	 ********************************/

	p.setSize = function(w, h, dpr) {
		this.dpr = dpr;
		w = this.width = Math.floor(w * dpr);
		h = this.height = Math.floor(h * dpr);
		//		
		this.stage.x = w / 2;
		this.stage.y = h / 2;
		const os = this.config.kitten.size, ow = os.width, oh = ow;
		const s = this.stage.scaleX = this.stage.scaleY = this.config.scale * (w / h > ow / oh ? h / oh : w / ow);
		this.width /= s;
		this.height /= s;
		//
		this.stageCache.setTransform(this.stage.x, this.stage.y, s, s);
		//
		const m = 30, r = this.config.kitten.registrationPoint;
		this.bounds = new createjs.Rectangle(-this.width / 2 - (ow - r.x) - m, -this.height / 2 - (oh - r.y) - m, this.width + ow + 2 * m, this.height + oh + 2 * m);
		//
		const cm = this.config.kitten.clickMargin;
		this.clickBounds = new createjs.Rectangle(-r.x - cm, -r.y - cm, ow + 2 * cm, oh + 2 * cm);
		//
		log("setSize", this.width, this.height, this.dpr);
		if (this.images != null && this.images.length) {
			this.reset();
		} else {
			this.resetPending = true;
		}
	}

	p.start = function() {
		BasePiece.prototype.start.apply(this);
		createjs.Ticker.timingMode = createjs.Ticker.RAF;//RAF results in least hiccups/stuttering
		const cfg = this.config.kitten;
		this.initSound();
		this.loadImages(cfg.images, cfg.imagesToPreload, function() {
			if (this.resetPending) {
				this.resetPending = false;
				this.reset();
			}
		}.bind(this));
		//
		this.stage.addEventListener("stagemousedown", this.handleClick.bind(this));
	}

	p.reset = function() {
		this.stage.removeAllChildren();
		this.stageCache.clear();
		this.stageCache.removeAllChildren();
		createjs.Tween.removeAllTweens();
		//
		this.kitten = this.stage.addChild(new createjs.Container());
		const img = this.kitten.bitmap = this.kitten.addChild(new createjs.Bitmap(RandomUtil.pick(this.images)));
		const r = this.config.kitten.registrationPoint;
		img.x = -r.x;
		img.y = -r.y;
		//
		this.tweenKitten();
	}

	p.swapKitten = function() {
		this.playSound(this.config.sound.pool);
		const except = this.images.length > 1 ? [this.kitten.bitmap.image] : null;
		this.kitten.bitmap.image = RandomUtil.pick(this.images, except);
	}

	p.tweenKitten = function() {
		let sx, sy, ex, ey, p;
		const b = this.bounds, cfg = this.config.path;
		const sp = RandomUtil.range(cfg.startRange);
		const ss = Math.random() < .5;
		const es = Math.floor(Math.random() * 3);
		//
		if (Math.random() < .5) { //hor
			sy = b.y + sp * b.height;
			sx = ss ? b.x : b.x + b.width;
			switch (es) {
				case 0: //to opposite
					ey = b.y + RandomUtil.range(cfg.endRangeOpposite) * b.height;
					ex = !ss ? b.x : b.x + b.width;
					break;
				case 1: //to top
				case 2: //to bottom
					ey = b.y + (es == 1 ? 0 : b.height);
					p = RandomUtil.range(cfg.endRangeOther);
					if (!ss) p = 1 - p;
					ex = b.x + p * b.width;
					break;
			}
		} else { //ver
			sx = b.x + sp * b.width;
			sy = ss ? b.y : b.y + b.height;
			switch (es) {
				case 0: //to opposite
					ex = b.x + RandomUtil.range(cfg.endRangeOpposite) * b.width;
					ey = !ss ? b.y : b.y + b.height;
					break;
				case 1: //to left
				case 2: //to right
					ex = b.x + (es == 1 ? 0 : b.width);
					p = RandomUtil.range(cfg.endRangeOther);
					if (!ss) p = 1 - p;
					ey = b.y + p * b.height;
					break;
			}
		}
		const dx = ex - sx, dy = ey - sy, d = Math.sqrt(dx * dx + dy * dy);
		const duration = d / cfg.speed;
		this.kitten.x = sx;
		this.kitten.y = sy;
		createjs.Tween.get(this.kitten)
			.to({ x: ex, y: ey }, duration, cfg.ease)
			.wait(cfg.timeBetween)
			.call(this.onTweenKittenComplete.bind(this));
		//
		this.kitten.rainbow = this.kitten.addChildAt(new createjs.Shape(), 0);
		const cfgr = this.config.rainbow, cs = cfgr.colors, n = cs.length;
		const tw = this.config.kitten.size.width * cfgr.width, bw = tw / n;
		const r0 = -(n - 1) / 2 * bw, a = Math.atan2(dy, dx) + Math.PI / 2;
		const cosa = Math.cos(a), sina = Math.sin(a);
		const g = this.kitten.rainbow.graphics.c();
		for (let i = 0; i < n; i++) {
			const r = r0 + i * bw, ox = cosa * r, oy = sina * r;
			g.s(cs[i]).ss(bw).mt(-dx * 1.2 + ox, -dy * 1.2 + oy).lt(ox, oy);
		}
	}

	p.onTweenKittenComplete = function() {
		//transfer rainbow to other stage
		const rainbow = this.stageCache.addChild(this.kitten.rainbow);
		rainbow.x += this.kitten.x;
		rainbow.y += this.kitten.y;
		this.stageCache.update();
		this.stageCache.removeAllChildren();
		//and do new tween
		this.tweenKitten();
	}

	p.handleClick = function(e) {
		const p = this.kitten.globalToLocal(e.stageX, e.stageY);
		if (this.clickBounds.contains(p.x, p.y)) {
			this.swapKitten();
		}
	}

	/*********************************
	 *		    SOUND
	 ********************************/

	p.initSound = function() {
		SoundManager.init(this.config.sound.pool, function() { log("sounds loaded"); });
		this.handleClickToInitiateSound = this.handleClickToInitiateSound.bind(this);
		this.stage.addEventListener("stagemousedown", this.handleClickToInitiateSound, true);
	}
	p.handleClickToInitiateSound = function() {
		log("handleClickToInitiateSound", SoundManager.loaded.length);
		if (SoundManager.loaded.length) {
			this.stage.removeEventListener("stagemousedown", this.handleClickToInitiateSound, true);
			SoundManager.play(SoundManager.loaded[0]);
			SoundManager.stop();
		}
	}
	p.playSound = function(pool, volume = 1, pan = 0) {
		return SoundManager.play(RandomUtil.pick(pool), { volume: volume, pan: pan });
	}

	//

	p.loadImages = function(images, imagesToPreload, callback) {
		this.images = [];
		const n = images.length;
		const onload = function(e) {
			this.images.push(e.target);
			if (this.images.length == imagesToPreload) {
				log(`${n} images loaded`);
				if (callback != null) {
					callback();
				}
			}
		}.bind(this);
		ArrayUtil.shuffle(images.slice(0)).forEach(src => {
			const img = new Image();
			img.onload = onload;
			img.src = src;
		});
	}

	window.Piece = Piece;


}(window));

