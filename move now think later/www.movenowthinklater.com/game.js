(function(window) {
    var Game = function(boardSize, canvas, cells) {
        this.boardSize = boardSize;//in cells
        this.canvas = canvas;
        this.cells = cells;//start positions of checkers for both colors
        this.turn = 0;
        this.mode = 0;
        //build initial grid representation
        this.grid = [];
        for (var y = 0; y < this.boardSize.height; y++) {
            for (var x = 0; x < this.boardSize.height; x++) this.setCell(x, y, null);
        }
        //
        this.addCheckers();
        this.amount = this.checkers[0].length;
        //
        this.offsets = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
        //calc black squares on first rows for both colors. NB: 0,0=white square
        this.firstRowSquares = [[], []];
        this.firstRows = [this.boardSize.height - 1, 0];
        for (var i = 0; i < this.firstRows.length; i++) {
            var r = this.firstRows[i];
            for (var x = 0; x < this.boardSize.width; x++) {
                if ((r + x) % 2 == 1) this.firstRowSquares[i].push(x);
            }
        }
    }

    var p = Game.prototype;
    p.turn;
    p.firstRows;//per color index of first row
    p.firstRowSquares;//per color all x coords of squares on first row
    p.jumper;
    p.jumped = [];
    p.amount;
    p.mode;//0:normal, 1:remove, 2:refill

    p.addCheckers = function() {
        this.checkers = [[], []];
        //add for both colors (0=white, 1=black)
        for (var n = 0; n < 2; n++) {
            for (var i = 0; i < this.cells[n].length; i++) {
                var p = this.cells[n][i];
                this.addChecker(n, p[0], p[1]);
            }
        }
    }
    p.addChecker = function(color, x, y) {
        var checker = new Checker(color);
        checker.setPosition(x, y);
        this.setCell(x, y, checker);
        this.canvas.addChild(checker);
        this.checkers[color].push(checker);
        return checker;
    }

    p.move = function() {
        if (this.mode == 0) this.moveNormal();
        else if (this.mode == 1) this.moveRemove();
        else if (this.mode == 2) this.moveRefill();
    }
    p.moveNormal = function() {
        //check if we are in the middle of a jump sequence
        if (this.jumper) {
            this.continueJump();
            return;
        }
        //
        if (this.checkAutoRefill()) return;
        //
        var cs = this.checkers[this.turn];
        //collect all possible forward and backward moves
        var forwards = [];
        var backwards = [];
        var jumps = [];
        var o = this.offsets;
        //check for jumps
        for (var i = 0; i < cs.length; i++) {
            var c = cs[i];//Checkers
            //possible moves
            for (var j = 0; j < o.length; j++) {
                //check if offset square is empty
                var gx = c.cellX + o[j][0];
                var gy = c.cellY + o[j][1];
                if (gx < 0 || gx >= this.boardSize.width || gy < 0 || gy >= this.boardSize.height) continue;
                var goal = this.getCell(c.cellX + o[j][0], c.cellY + o[j][1]);
                if (goal == null) {
                    //we can move to goal: add to forward/backward list
                    if ((this.turn == 0) == (j <= 1)) forwards.push([c, j]);
                    else backwards.push([c, j]);
                }
                else {
                    //not empty: check color. If opposite, check square behind
                    if (goal.color != c.color) {
                        var gx2 = c.cellX + 2 * o[j][0];
                        var gy2 = c.cellY + 2 * o[j][1];
                        if (gx2 < 0 || gx2 >= this.boardSize.width || gy2 < 0 || gy2 >= this.boardSize.height) continue;
                        if (this.getCell(gx2, gy2) == null) jumps.push([c, j]);
                    }
                }
            }
        }
        if (jumps.length) {
            this.doRandomMove(jumps, true);
        }
        else {
            //if (!forwards.length) this.onEnd();
            if (!forwards.length) {
                this.mode = 1;//remove
                this.onMove(this.mode);
            }
            //chance on forward move is weighed by amounts of fwd and bwd moves
            var p = !Config.backwardMoveEnabled ? 1 : forwards.length / (forwards.length + backwards.length);
            if (Math.random() < p && forwards.length) {
                //console.log("FWD");
                this.doRandomMove(forwards, false);
            }
            else if (backwards.length) {
                //console.log("BWD");
                this.doRandomMove(backwards, false);
            }
        }
    }
    p.continueJump = function() {
        //check if jumper can do a multiple
        var c = this.jumper;
        if (!c) return;
        var jumps = [];
        var o = this.offsets;
        for (var j = 0; j < o.length; j++) {
            //check if offset square is empty
            var gx = c.cellX + o[j][0];
            var gy = c.cellY + o[j][1];
            if (gx < 0 || gx >= this.boardSize.width || gy < 0 || gy >= this.boardSize.height) continue;
            var goal = this.getCell(c.cellX + o[j][0], c.cellY + o[j][1]);
            if (goal != null && this.jumped.indexOf(goal) == -1) {
                //not empty: check color. If opposite, check square behind
                if (goal.color != c.color) {
                    var gx2 = c.cellX + 2 * o[j][0];
                    var gy2 = c.cellY + 2 * o[j][1];
                    if (gx2 < 0 || gx2 >= this.boardSize.width || gy2 < 0 || gy2 >= this.boardSize.height) continue;
                    if (this.getCell(gx2, gy2) == null) jumps.push([c, j]);
                }
            }
        }
        if (jumps.length) {
            this.doRandomMove(jumps, true);
        }
        else {
            this.jumper = null;
            this.jumped = [];
            this.turn = 1 - this.turn;//switch color
        }
    }
    p.doRandomMove = function(pool, isJump) {
        var m = RandomUtil.pickRandom(pool);
        var c = m[0];//Checker
        var o = this.offsets[m[1]];//offset x,y
        var gx = c.cellX + o[0];
        var gy = c.cellY + o[1];
        this.playSound(this.turn);
        if (isJump) {
            //jump opposite piece and land 1 square further			
            var jumped = this.getCell(gx, gy);
            if (!Config.keepJumpedPieces) this.removeChecker(jumped);
            else this.jumped.push(jumped);
            this.setCell(c.cellX, c.cellY, null);
            this.setCell(c.cellX + 2 * o[0], c.cellY + 2 * o[1], c);
            this.jumper = c;//check for next jump
            if (this.onJump != null) this.onJump(c, jumped);//callback
        }
        else {
            this.setCell(c.cellX, c.cellY, null);
            this.setCell(gx, gy, c);
            this.jumper = null;
            this.turn = 1 - this.turn;//switch color
            this.onMove(this.mode);//callback
        }
    }

    p.moveRemove = function() {
        if (!this.removeRandom(this.turn)) {
            if (!this.removeRandom(1 - this.turn)) {
                this.cellsToRefill = [this.cells[0].concat([]), this.cells[1].concat([])];
                this.mode = 2;//start refilling
            }
        }
        this.turn = 1 - this.turn;
        this.onMove(this.mode);//callback
    }
    p.removeRandom = function(color) {
        var cs = this.checkers[color];
        if (!cs.length) return false;
        var c = RandomUtil.pickRandom(cs);
        //console.log("removeRandom",color,c, cs.length);
        this.removeChecker(c);
        this.playSound(color);
        return true;
    }

    p.moveRefill = function() {
        //add random checker as long as board is not filled
        var cells = this.cellsToRefill[this.turn];
        if (cells.length) {
            var n = Math.floor(Math.random() * cells.length);
            var p = cells[n];
            cells.splice(n, 1);
            this.addChecker(this.turn, p[0], p[1]);//callback
            this.playSound(this.turn);
        }
        else if (this.cellsToRefill[1 - this.turn].length == 0) {
            this.mode = 0;
        }
        this.turn = 1 - this.turn;
        this.onMove(this.mode);//callback
    }

    p.playSound = function(color) {
        SoundManager.play(Config.sounds[color]);
    }

    p.checkAutoRefill = function() {
        //return true if we have refilled
        if (!Config.autoRefill) return false;
        //check if we have to add new checkers to first row
        var cnt = this.checkers[this.turn].length;
        if (cnt >= this.amount) return false;
        //collect all empty squares on first row (black (1) uses top rows)
        var y = this.firstRows[this.turn];//idx of row
        var pool = [];
        var xs = this.firstRowSquares[this.turn];
        for (var i = 0; i < xs.length; i++) {
            var c = this.getCell(xs[i], y);
            //console.log(this.turn,xs[i],row,c);
            if (!c) pool.push(xs[i]);
            //TODO/WISH? if taken by opponent, check if can be jumped
        }
        if (pool.length == 0) return false;
        //chance of adding new checker depends on current amount of checkers and init amount
        var p = .5 * cnt / this.amount;
        if (Math.random() < p) return false;
        //pick random empty spot and add checker
        var x = RandomUtil.pickRandom(pool);
        var c = this.addChecker(this.turn, x, y);
        return true;
    }

    p.removeChecker = function(c) {
        this.setCell(c.cellX, c.cellY, null);
        var idx = this.checkers[c.color].indexOf(c);
        if (idx > -1) this.checkers[c.color].splice(idx, 1);
        c.destroy();
    }
    p.setCell = function(x, y, checker) {
        this.grid[this.getCellIndex(x, y)] = checker;//can be null!
        if (checker) checker.setPosition(x, y);
    }
    p.getCell = function(x, y) {
        return this.grid[this.getCellIndex(x, y)];//can be null!
    }
    p.getCellIndex = function(x, y) {
        return x * this.boardSize.height + y;
    }


    window.Game = Game;
}(window));