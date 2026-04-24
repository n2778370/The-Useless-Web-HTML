(function(window) {
    var CheckersGame = function(canvas) {
        this.initialize(canvas);
    }
    var p = CheckersGame.prototype;
    p.canvas;
    p.stage;
    p.gridSize;
    p.cellSize;
    p.checkers = [[], []];//[white][black]
    p.cells = [[], []];//[white][black], x,y pos of all cells for each color
    p.tickResize = 0;//tick of last resize event
    p.tickCount = 0;//elapsed ticks
    //
    p.tickNextMove = -1;
    p.tickNextJump = -1;
    p.game;
    p.paused = false;
    p.fast = false;
    //
    p.initialize = function(canvas) {
        this.canvas = canvas;
        this.stage = new Stage(canvas);
        //
        this.initSound();
        window.onkeyup = this.onKeyUp.bind(this);
    }
    p.onKeyUp = function(e) {
        var c = String.fromCharCode(e.which);
        if (c == "P") this.paused = !this.paused;
        else if (c == "S") SoundManager.toggleMute();
        else if (c == "M") this.game.move();
        else if (c == "F") this.fast = !this.fast;
        else if (c == "R") this.reset();
        else if (c == "K") Config.keepJumpedPieces = !Config.keepJumpedPieces;
        else if (c == "A") Config.autoRefill = !Config.autoRefill;
        else if (c == "B") Config.backwardMoveEnabled = !Config.backwardMoveEnabled;
    }
    p.setSize = function(w, h) {
        this.canvas.width = w;
        this.canvas.height = h;
        this.updateGridSize();
        this.reset();
        this.stage.update();
    }

    p.reset = function() {
        this.tickCount = 0;
        this.tickResize = 0;
        this.tickNextMove = 0;
        this.tickNextJump = 0;
        this.stage.removeAllChildren();
        //calc all start positions of checkers for both colors
        this.cells = [[], []];
        //
        Checker.cellWidth = this.cellSize.width;
        Checker.cellHeight = this.cellSize.height;
        //add for both colors (0=white, 1=black)
        for (var n = 0; n < 2; n++) {
            //keep 2 middle rows open
            for (var y = 0; y < Math.floor((this.gridSize.height - 2) / 2); y++) {
                var y2 = n == 1 ? y : this.gridSize.height - y - 1;
                for (var x = 1 - y2 % 2; x < this.gridSize.width; x += 2) {
                    this.cells[n].push([x, y2]);
                }
            }
        }
        this.addBackground();
        //init game + add callbacks
        var that = this;
        this.game = new Game(this.gridSize, this.stage, this.cells);
        this.game.onJump = function(checker, jumped) { that.onJump(checker, jumped); };
        this.game.onMove = function(checker) { that.onMove(checker); };
        this.game.onAdd = function(color, x, y) { return that.onAdd(color, x, y); };
        this.game.onEnd = function() { that.onEnd(); };
        //
        this.turn = 0;
        this.scheduleNextMove();
    }

    p.start = function() {
        Ticker.setFPS(25);
        Ticker.addListener(this);
    }

    p.tick = function() {
        if (this.paused) return;
        this.tickCount += this.fast ? 12 : 1;
        if (this.tickResize > 0 && this.tickCount - this.tickResize > 10) {
            this.onResizeDelayed();
            this.tickResize = 0;
        }
        if (this.tickNextJump > 0 && this.tickNextJump <= this.tickCount) {
            this.tickNextJump = 0;
            this.game.continueJump();
        }
        if (this.tickNextMove > 0 && this.tickNextMove <= this.tickCount) {
            this.tickNextMove = 0;
            this.game.move();
        }
    }

    p.onMove = function(mode) {
        this.stage.update();
        this.scheduleNextMove();
    }
    p.onJump = function(checker, jumped) {
        this.stage.update();
        this.scheduleNextJump();
        this.scheduleNextMove();//sched both so there is no extra delay when jump ends
    }
    p.onAdd = function(color, x, y) {
        //add new checker on pos x,y
        var c = this.addChecker(color, x, y);
        this.stage.update();
        this.scheduleNextMove();
        return c;
    }
    p.onEnd = function(checker) {
    }

    p.scheduleNextMove = function() {
        this.tickNextMove = this.tickCount + RandomUtil.getRandom(Config.moveIntervalMin, Config.moveIntervalMax);
    }
    p.scheduleNextJump = function() {
        this.tickNextJump = this.tickCount + RandomUtil.getRandom(Config.jumpIntervalMin, Config.jumpIntervalMax);
    }

    p.addBackground = function() {
        this.bg = new Board(this.gridSize.width, this.gridSize.height, this.cellSize.width, this.cellSize.height);
        this.stage.addChild(this.bg);

        if (!isNaN(this.gridSize.width) && !isNaN(this.gridSize.height)) this.bg.cache(0, 0, this.canvas.width, this.canvas.height);
    }

    p.updateGridSize = function() {
        var short = Config.gridShortSize;
        var s = { width: 0, height: 0 };
        var portrait = this.canvas.width < this.canvas.height;
        var dim0 = portrait ? "width" : "height";
        var dim1 = !portrait ? "width" : "height";
        //set short side to N cells and calc nr of cells on long side
        s[dim0] = short;
        var d = this.canvas[dim1] / (this.canvas[dim0] / short);
        if (d - Math.floor(d) >= .5) s[dim1] = Math.ceil(d);
        else s[dim1] = Math.floor(d);
        //
        p.gridSize = s;
        p.cellSize = { width: this.canvas.width / p.gridSize.width, height: this.canvas.height / p.gridSize.height };
    }

    
	/*********************************
	 *		    SOUND
	 ********************************/

	p.initSound = function() {
		SoundManager.init(Config.sounds, this.onSoundsLoaded.bind(this));
		this.soundStarted = false;
		this.handleClickToInitiateSound = this.handleClickToInitiateSound.bind(this);
		window.addEventListener("pointerdown", this.handleClickToInitiateSound);
	}
	p.onSoundsLoaded = function() {
		console.log("onSoundsLoaded");
	}
	p.handleClickToInitiateSound = function() {
		if (!this.soundStarted) {
			SoundManager.playIndex(0);
			SoundManager.stop();
			this.soundStarted = true;
		}
		window.removeEventListener("pointerdown", this.handleClickToInitiateSound);
	}

    window.CheckersGame = CheckersGame;
}(window));

