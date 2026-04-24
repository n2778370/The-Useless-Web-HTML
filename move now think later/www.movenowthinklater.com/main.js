var checkers;
var canvasId = 'myCanvas';

function init() {
    
    window.onresize = function() {
        var w = window.innerWidth, h = window.innerHeight, s = window.devicePixelRatio;
        const ws = Math.ceil(w * s), hs = Math.ceil(h * s);
        var canvas = document.getElementById(canvasId);
        canvas.getContext('2d').scale(s, s);
        canvas.width = ws;
        canvas.height = hs;
        canvas.style.width = w + "px";
        canvas.style.height = h + "px";
        if (checkers) checkers.setSize(ws, hs);
    }

    checkers = new CheckersGame(document.getElementById(canvasId));
    onresize();
    checkers.start();
}
