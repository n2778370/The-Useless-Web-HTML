var Config = {kitten:{}, rainbow:{}, sound:{}, path:{}};

Config.debug = false;

Config.framerate = 60;
Config.backgroundColor = '#f2fffc';

Config.scale = .25;//determines size of visuals relative to viewport

Config.kitten.size = {width:474, height:474};//should correspond to actual image size
Config.kitten.registrationPoint = {x:237, y:327};//determines where rainbow comes out of doughnut
Config.kitten.images = [
    "images/1-Doughnut-Kitten-by-Tania-Hennessy.png",
    "images/2-Doughnut-Kitten-by-Tania-Hennessy.png",
    "images/3-Doughnut-Kitten-by-Tania-Hennessy.png",
    "images/4-Doughnut-Kitten-by-Tania-Hennessy.png",
    "images/5-Doughnut-Kitten-by-Tania-Hennessy.png",
    "images/6-Doughnut-Kitten-by-Tania-Hennessy.png",
    "images/7-Doughnut-Kitten-by-Tania-Hennessy.png",
    "images/8-Doughnut-Kitten-by-Tania-Hennessy.png",
    "images/9-Doughnut-Kitten-by-Tania-Hennessy.png",
    "images/10-Doughnut-Kitten-by-Tania-Hennessy.png",
    "images/11-Doughnut-Kitten-by-Tania-Hennessy.png",
    "images/12-Doughnut-Kitten-by-Tania-Hennessy.png"
];
Config.kitten.imagesToPreload = 2;//how many images to preload before starting animation
Config.kitten.clickMargin = 0;//margin around image which makes it easier to click. 0 for no margin. Can be negative as well.

Config.path.speed = .22;
Config.path.startRange = [.25, .75];//determines where on the sides the path can start
Config.path.endRangeOpposite = [0, 1];//determines where the path can end when going to the opposite side
Config.path.endRangeOther = [.25, 1];//determines where the path can end when going to a transverse (?) side
Config.path.timeBetween = 0;//msecs, time between disappearance and reappearance
Config.path.ease = createjs.Ease.linear;//see https://www.createjs.com/demos/tweenjs/tween_sparktable for possible values

Config.rainbow.width = 2.3/7;//total width of rainbow, relative to kitten width
Config.rainbow.colors = ["#ffcce3", "#ffe1cc", "#ffffc7", "#d4fcdb", "#cfe4ff", "#ddccff"];

Config.sound.pool = ["sounds/Doughnut_Kitten_by_Tania_Hennessy"];//1 or more sound files


