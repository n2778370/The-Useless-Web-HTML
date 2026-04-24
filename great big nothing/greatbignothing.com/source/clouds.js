// Great Big Nothing, 2013 // Tara Sinn // tara-sinn.com
// http://www.greatbignothing.com

var numclouds=25, dist=100, cloudimg="imgs/cloud.png", cloudwid=200, cloudhei=113, speed=0.55, spin=0.002;

var cloud=new Array(),moz=(document.getElementById&&!document.all)?1:0;
function newCloud(x){ cloud[x] = new Array(0, Math.random()*(2*Math.PI), Math.random()*(dist/4)); }
function cloudsT(){
	winWid=(moz)?window.innerWidth:document.body.clientWidth;
	winHei=(moz)?window.innerHeight:document.body.clientHeight;
	zero=(moz)?window.pageYOffset:document.body.scrollTop;
	for (n=0;n<numclouds;n++){
		if(cloud.length<numclouds){ newCloud(n); document.write('<IMG id="cloud'+n+'" src="'+cloudimg+'" style="position:absolute;">'); }
		cloud[n][0]+=speed; cloud[n][1]+=spin;
		yp=(winHei/2)+(cloud[n][0]*(Math.sin(cloud[n][1])*cloud[n][2]));
		xp=(winWid/2)+(cloud[n][0]*(Math.cos(cloud[n][1])*cloud[n][2]));
		if((cloud[n][0]>=dist)||(xp>=(winWid-cloudwid))||(yp>=(winHei-cloudhei))||(xp<=0)||(yp<=0)){ newCloud(n); }
		with ( eval("document.getElementById('cloud'+n).style") ){
			top=yp+zero;
			left=xp;
			height=parseInt((cloudhei/dist)*cloud[n][0])+"px";
			width=parseInt((cloudwid/dist)*cloud[n][0])+"px";
		}
	}
	moving = setTimeout('cloudsT()',30);
}
cloudsT();