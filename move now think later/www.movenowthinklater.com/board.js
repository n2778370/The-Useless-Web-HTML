(function(window) {
    var Board = function(gw, gh, cw, ch) {
        this.initialize(gw, gh, cw, ch);
    }
    var p = Board.prototype = new Shape();
    p.initialize = function(gw, gh, cw, ch) {
        var black = Graphics.getRGB(0, 0, 0);
        var white = Graphics.getRGB(255, 255, 255);
        var g = this.graphics;
        for (var x = 0; x < gw; x++) {
            for (var y = 0; y < gh; y++) {
                g.beginFill((x + y) % 2 == 0 ? white : black);
                g.drawRect(x * cw, y * ch, cw, ch).endFill();
            }
        }
    }
    window.Board = Board;
}(window));