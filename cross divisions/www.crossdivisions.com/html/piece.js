(function(window) {

    class Piece extends BasePiece {

        constructor(canvas, config) {
            super(canvas, config);
            this.initialize(canvas, config);
            this.initInteraction();
            this.shapeLines = this.stage.addChild(new createjs.Shape);
            this.shapeFills = this.stage.addChild(new createjs.Shape);
            this.resetCount = 0;
        }


        initInteraction() {
            this.stage.enableMouseOver(0);
            this.stage.addEventListener("stagemouseup", this.handleMouseUp.bind(this));
        }
        handleMouseUp() {
            this.colorSet = RandomUtil.pick(this.config.colorSets, [this.colorSet]);
        }

        onKeyUp(e) {
            super.onKeyUp(e);
            if (!this.config.debug) return;
            var c = String.fromCharCode(e.which);
            if (c == "R") this.reset();
            else if (c == "D") this.config.debugLines = !this.config.debugLines;
        }

        setSize(w, h, dpr) {
            w = this.width = Math.floor(w * dpr);
            h = this.height = Math.floor(h * dpr);
            log("setSize", w, h, dpr);
            this.rect = new createjs.Rectangle(0, 0, w, h);
            if (this.resetCount == 0) this.reset();
        }

        reset() {
            this.resetCount++;
            this.colorSet = RandomUtil.pick(this.config.colorSets);
            this.tree = new Node("R", this.config);
            this.scheduleNextTween();
            //headstart:
            if (this.config.headStartOn) {
                for (var i = 0; i < 500; i++) {
                    this.tickCount++;
                    this.update(true);
                }
            }
        }

        scheduleNextTween() {
            this.nextTweenAt = this.tickCount + RandomUtil.between(this.config.intervalMin, this.config.intervalMax);
        }

        doTween() {
            this.tweenOnXY(Math.random() * this.width, Math.random() * this.height);
            this.scheduleNextTween();
        }

        tweenOnXY(x, y) {
            this.tree.tweenOnXY(Math.floor(x), Math.floor(y), -1);
            log("n: " + this.tree.count() + ", d: " + this.tree.depth());
        }

        update(skipDraw) {
            if (this.tickCount > this.nextTweenAt) {
                this.doTween();
            }
            this.tree.update(1, this.shapeFills.graphics.clear(), this.shapeLines.graphics.clear(), this.colorSet, 0, 0, this.width, this.height);
            return !skipDraw;
        }
    }


    window.Piece = Piece;

}(window));

