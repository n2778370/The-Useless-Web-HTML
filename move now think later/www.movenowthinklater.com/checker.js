(function(window) {
    var Checker = function(color) {
        this.color = color;//NB: white 0, black 1
        this.initialize();
    }
    var p = Checker.prototype = new Shape();
    //
    p.initialize = function() {
        Shape.prototype.initialize.call(this);
        var black = Graphics.getRGB(0, 0, 0);
        var white = Graphics.getRGB(255, 255, 255);
        //
        var radius = Math.min(Checker.cellWidth, Checker.cellHeight) * Config.pieceSize / 2;
        //
        var g = this.graphics;
        g.setStrokeStyle(Config.pieceStrokeWidth);
        g.beginStroke(white);
        g.beginFill(this.color ? black : white);
        g.drawCircle(0, 0, radius).endFill().endStroke();
        p.updatePosition();
    }
    p.destroy = function() {
        if (this.parent) this.parent.removeChild(this);
    }
    p.toString = function() {
        return "[Checker " + this.cellX + "," + this.cellY + "," + this.color + "]";
    }
    p.setPosition = function(x, y) {
        this.cellX = x;
        this.cellY = y;
        this.updatePosition();
    }
    p.updatePosition = function() {
        this.x = (this.cellX + .5) * Checker.cellWidth;
        this.y = (this.cellY + .5) * Checker.cellHeight;
    }
    window.Checker = Checker;
}(window));