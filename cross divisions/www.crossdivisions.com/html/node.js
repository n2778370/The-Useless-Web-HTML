(function(window) {
    class Node {
        constructor(id, config) {
            this.id = id;
            this.config = config;
            this.orientation = 0;//0=horizontal, 1=ver
            this.direction = 0;//0=LR/TB,1=RL/BT
            this.duration = 0;
            this.progress = 0;
            this.rect = new createjs.Rectangle();
        }

        tweenOnXY(x, y, parentOrientation) {
            if (this.rect.contains(x, y)) {
                //can and should we tween a child?
                if (this.child0) {
                    var o = this.orientation;
                    return this.child0.tweenOnXY(x, y, o) || this.child1.tweenOnXY(x, y, o);
                }
                //do nothing if already tweening
                if (this.duration) return false;
                //either open (currently no children) or close self
                this.direction = Math.random() < .5 ? 0 : 1;
                //
                var p = Math.random();
                if (parentOrientation == -1) {
                    this.orientation = p ? 0 : 1;
                } else {
                    this.orientation = p < this.config.perpendicularChance ? 1 - parentOrientation : parentOrientation;
                }
                this.progress = 0;
                this.duration = RandomUtil.between(this.config.tweenDurationMin, this.config.tweenDurationMax, true);
                //
                this.child0 = new Node(this.id + "0", this.config);
                this.child1 = new Node(this.id + "1", this.config);
                this.rect0 = new createjs.Rectangle();
                this.rect1 = new createjs.Rectangle();
                log("tweenOnXY", this.id, x, y, this.direction, this.duration, this.orientation, parentOrientation);
                return true;
            } else {
                return false;
            }
        }

        count() {
            if (this.child0) return 1 + this.child0.count() + this.child1.count();
            return 1;
        }
        depth() {
            if (this.child0) return 1 + Math.max(this.child0.depth(), this.child1.depth());
            return 1;
        }

        update(dt, gFills, gStrokes, colors, x, y, w, h) {
            //dt in frames
            this.rect.setValues(x, y, w, h);
            var r0 = this.rect0, r1 = this.rect1;
            if (this.duration) {
                var dp = dt / this.duration;
                this.progress += dp;
                this.progress = Math.min(this.progress, 1);
                if (this.progress == 1) {
                    //tween complete: destroy eclipsed child and 'become' other child
                    var child = this.direction == 1 ? this.child1 : this.child0;
                    //log("update, complete ", this.id,this.orientation,this.direction, child.id );
                    this.duration = 0;
                    this.copyFrom(child);
                }
            }
            //
            if (this.child0) {
                //calc child rects
                var p = this.config.tweenEase(this.progress);
                if (this.direction == 1) p = 1 - p;
                var p2 = 1 - p;
                if (this.orientation == 0) {
                    r0.setValues(x, y, w * p, h);
                    r1.setValues(x + w * p, y, w * p2, h);
                }
                else {
                    r0.setValues(x, y, w, h * p);
                    r1.setValues(x, y + h * p, w, h * p2);
                }
                this.child0.update(dt, gFills, gStrokes, colors, r0.x, r0.y, r0.width, r0.height);
                this.child1.update(dt, gFills, gStrokes, colors, r1.x, r1.y, r1.width, r1.height);
            } else {
                this.draw(gFills, gStrokes, colors);
            }
        }

        draw(gFills, gStrokes, colors) {
            var x0 = this.rect.x, y0 = this.rect.y, w = this.rect.width, h = this.rect.height, x1 = x0 + w, y1 = y0 + h, xc = x0 + .5 * w, yc = y0 + .5 * h;
            if (this.config.debugLines) {
                gFills.s("#000").r(x0, y0, w, h).mt(x0, y0).lt(x1, y1).mt(x0, y1).lt(x1, y0);
            }
            else {
                gStrokes.ls(colors, RATIOS, xc, yc, xc, y0).ss(2)
                    .mt(xc, yc).lt(x0, y0).lt(x1, y0).lt(xc, yc);//TOP
                gStrokes.ls(colors, RATIOS, xc, yc, x0, yc).ss(2)
                    .mt(xc, yc).lt(x0, y0).lt(x0, y1).lt(xc, yc);//LEFT
                gStrokes.ls(colors, RATIOS, xc, yc, xc, y1).ss(2)
                    .mt(xc, yc).lt(x1, y1).lt(x0, y1).lt(xc, yc);//BOTTOM
                gStrokes.ls(colors, RATIOS, xc, yc, x1, yc).ss(2)
                    .mt(xc, yc).lt(x1, y0).lt(x1, y1).lt(xc, yc);//RIGHT


                gFills.lf(colors, RATIOS, xc, yc, xc, y0)
                    .mt(xc, yc).lt(x0, y0).lt(x1, y0).lt(xc, yc);//TOP
                gFills.lf(colors, RATIOS, xc, yc, x0, yc)
                    .mt(xc, yc).lt(x0, y0).lt(x0, y1).lt(xc, yc);//LEFT
                gFills.lf(colors, RATIOS, xc, yc, xc, y1)
                    .mt(xc, yc).lt(x1, y1).lt(x0, y1).lt(xc, yc);//BOTTOM
                gFills.lf(colors, RATIOS, xc, yc, x1, yc)
                    .mt(xc, yc).lt(x1, y0).lt(x1, y1).lt(xc, yc);//RIGHT
            }
        }

        copyFrom(node) {
            this.orientation = node.orientation;
            this.direction = node.direction;
            this.duration = node.duration;
            this.progress = node.progress;
            this.rect = node.rect;
            this.child0 = node.child0;
            this.child1 = node.child1;
            this.rect0 = node.rect0;
            this.rect1 = node.rect1;
        }
    }

    const RATIOS = [0, 1];

    window.Node = Node;
}(window));