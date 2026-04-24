(function(window) {
	var Piece = function(canvas, config)
	{
		this.initialize(canvas, config);
	}
	var p = Piece.prototype = new BasePiece();
	//
	p.initialize = function(canvas, config)
	{
		BasePiece.prototype.initialize.call(this, canvas, config);
		this.initInteraction();
	}

	p.onKeyUp = function(e)
	{
		BasePiece.prototype.onKeyUp.call(this, e);
		if (!this.config.debug) return;
		var c = String.fromCharCode(e.which);
		if (c=="R") this.reset();
		else if (c=="C") this.config.ballCollisionsOn = !this.config.ballCollisionsOn;
		else if (c=="I") this.invertSpeeds();
		else if (c=="Z") this.config.ballOutlineOn = !this.config.ballOutlineOn;
		else if (c=="X") this.config.polygonOutlineOn = !this.config.polygonOutlineOn;
	}
	
	/*********************************
	 *		    INTERACTION
	 ********************************/
	
	p.initInteraction = function()
	{
		this.stage.addEventListener("stagemouseup", this.handleClick.bind(this));
	}
	p.handleClick = function(e)
	{
		if (this.config.resetOnClick) this.reset();
	}
	

	 
	/*********************************
	 *			    FLOW
	 ********************************/
	
	p.setSize = function(w,h,dpr)
	{
		this.dpr = dpr;
		w = this.width = Math.floor(w*dpr);
		h = this.height = Math.floor(h*dpr);
		log("setSize",this.width, this.height, this.dpr, this.tickLast);
		this.stage.x = w/2;
		this.stage.y = h/2;
		//apply scale factor for layout measurements based on aspect ratio
		var cfg = this.config;
		var f = Math.min(w,h) * ArrayUtil.lookup(cfg.scaleByAspectRatio, w/h, true);
		var r = this.ballRadius = cfg.ballRadius * f;
    this.pw = w - 2 * r;
    this.ph = h - 2 * r;
    this.peri = 2*this.pw+2*this.ph;
		if (!this.balls.length) this.reset();
	}

	p.start = function()
	{
		BasePiece.prototype.start.apply(this);
		log("start",this.width, this.height, this.dpr);
		this.shape = this.stage.addChild(new createjs.Shape());
		this.balls = [];
		this.poly = [];//xy array
	}
	
	p.reset = function()
	{
		var cfg = this.config, w = this.width, h = this.height, w2 = w/2, h2 = h/2;
		this.balls.length = 0;
		var cfg = this.config, n = cfg.ballCount;
		var speed;
		//initial spread of balls
    var rr = this.ballRadius * 2 / this.peri;
		var dp = 1/n, dist = rr * cfg.initialSpread;
    var p0 = Math.random();
    var progress = Math.random() * (dp-dist);
		var dirRnd = Math.random()<.5 ? -1 : 1;
		for (var i=0;i<n;i++)
		{
			if (cfg.speedMode==SpeedMode.INDIVIDUAL || i==0) speed = RandomUtil.between.apply(null, cfg.speedMinMax);
			switch (cfg.directionMode)
			{
				case DirMode.CCW:
					speed *= -1;
					break;
				case DirMode.EQUAL:
					speed *= dirRnd;
					break;
				case DirMode.INDIVIDUAL:
					if (Math.random()<.5) speed *= -1;
					break;
			}
			var ball = {progress:(p0+progress)%1, speed:speed, rect:new createjs.Rectangle()};
			this.balls.push(ball);
      progress += dist + Math.random() * ((i+2)*dp - progress - 2*dist);
		}
    //
    this.collisions = [];
    for (var i=0;i<n*n;i++)
    {
      this.collisions[i] = false;
    }
	}
	
  
	p.update = function()
	{
		if (!this.width) return false;
		this.updateBalls();
		this.updatePoly();
		//
		var g = this.shape.graphics.c();
		this.drawPoly(g);
		this.drawBalls(g);
		//
		return true;
	}	
	
  var Side = {T:0,L:1,B:2,R:3};
  
	p.updateBalls = function()
	{
		var w = this.width, h = this.height, r = this.ballRadius, n = this.balls.length;
		//calc path of balls
		var s = Math.min(w,h);
		var pw = this.pw, ph = this.ph, peri = this.peri;
    var pw2 = pw*.5, ph2 = ph*.5;
		var tw = pw/peri, th = ph/peri, t0 = tw, t1 = tw+th, t2 = tw+th+tw;
		//move balls
		for (var i=0;i<n;i++)
		{
			var ball = this.balls[i];
			//apply offset
			ball.progress += ball.speed;
			if (ball.progress<0) ball.progress ++;
			else if (ball.progress>1) ball.progress --;
			//calc pos of ball on perimeter
			var x,y;
			var p = ball.progress;//0: topleft
			if (p<t0) //top
			{
				x = -pw2 + p/tw * pw;
				y = -ph2;
        ball.side = Side.T;
			}
			else if (p<t1) //right
			{
				x = pw2;
				y = -ph2 + (p-t0)/th * ph;
        ball.side = Side.R;
			}
			else if (p<t2) //bottom
			{
				x = pw2 - (p-t1)/tw * pw;
				y = ph2;
        ball.side = Side.B;
			}
			else //left
			{
				x = -pw2;
				y = ph2 - (p-t2)/th * ph;
        ball.side = Side.L;
			}
			ball.x = x;
			ball.y = y;
			ball.rect.setValues(x-r,y-r,r*2,r*2);
		}
    //check collisions q&d 
    if (!this.config.ballCollisionsOn) return;
    var cs = this.collisions;    
		for (var i=0;i<n;i++)
    {
      var b0 = this.balls[i];
      for (var j=i+1;j<n;j++)
      {
        var b1 = this.balls[j];
        var idx = i*n+j;
        if (b0.rect.intersects(b1.rect))
        {
          //log(i,j,cs[idx]);
          if (!cs[idx])
          {
            //switch ball speeds (so also direction)
            var swap = true;
            var s0 = b0.speed, s1 = b1.speed;
            //Issue occurs when colliding balls move in same direction nearing a corner. 
            //Front ball is faster after swap, and starts going around the corner.
            //After a few frames balls will collide again (because the manhattan distance to escape collision is much larger than the real distance), with front ball moving slower after the 2nd speed swap, 
            //resulting in back ball sliding over front ball.
            //Solution: in a corner collision with same direction, and front ball slower, dont swap speed
            var sgn0 = MathUtil.sgn(s0), sgn1 = MathUtil.sgn(s1);
            if (b0.side!=b1.side && sgn0==sgn1)
            {
              var p0 = b0.progress, p1 = b1.progress;
              var p1_gt_p0 = Math.abs(p1-p0)>.5 ? p0 > p1 : p1 > p0;
              swap = ((p1_gt_p0 == (sgn0==1)) != (Math.abs(s1)>Math.abs(s0)));
            }
            if (swap)
            {
              b0.speed = s1;
              b1.speed = s0;
            }
            cs[idx] = true;
          }
        }
        else
        {
          cs[idx] = false;
        }
      }
    }
	}
	
	var TL = [-1,-1], TR = [1,-1], BR = [1,1], BL = [-1,1];
	var cornerFrom = {};
	cornerFrom[Side.T] = BR;
	cornerFrom[Side.B] = TL;
	cornerFrom[Side.L] = TR;
	cornerFrom[Side.R] = BL;	
	var cornerTo = {};
	cornerTo[Side.T] = BL;
	cornerTo[Side.B] = TR;
	cornerTo[Side.L] = BR;
	cornerTo[Side.R] = TL;
	
	p.updatePoly = function()
	{
		var bs = this.balls.slice(0), n = bs.length, r = this.ballRadius;
		bs.sort(function(b0,b1) { return b1.progress-b0.progress; });
		var xys = this.poly;
		xys.length = 0;
		for (var i=0;i<bs.length;i++)
		{
			var b0 = bs[i];
			var ct = cornerTo[b0.side];
			var cf = cornerFrom[b0.side];
			xys.push(b0.x+cf[0]*r, b0.y+cf[1]*r);
			xys.push(b0.x+ct[0]*r, b0.y+ct[1]*r);
		};
	}
	
	p.drawPoly = function(g)
	{
		var xys = this.poly, n = xys.length;
		g.f(this.config.polyColor);
		if (this.config.polygonOutlineOn) g.s(this.config.polyColor).ss(1);
		g.mt(xys[n-2],xys[n-1]);
		for (var i=0;i<n;i+=2)
		{
			g.lt(xys[i],xys[i+1]);
		}
		g.cp().ef().es();
	}
	
	p.drawBalls = function(g)
	{
		var r = this.ballRadius;
		g.f(this.config.ballColor);
		if (this.config.ballOutlineOn) g.s(this.config.ballColor).ss(1);
		for (var i=0;i<this.balls.length;i++)
		{
			var ball = this.balls[i];
			g.r(ball.x-r,ball.y-r,2*r,2*r).cp();
		}
	}
	
	//DEBUG:
	
	p.invertSpeeds = function()
	{
		this.balls.forEach(function(ball) { ball.speed *= -1; });
	}
	
	window.Piece = Piece;
	

}(window));

