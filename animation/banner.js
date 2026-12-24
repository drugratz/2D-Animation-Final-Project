(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"banner_atlas_1", frames: [[0,0,800,300],[802,0,800,300],[0,302,800,300],[802,302,800,300],[0,604,800,300],[802,604,800,300],[0,906,800,300],[802,906,800,300],[0,1208,800,300]]}
];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.BACKGROUND = function() {
	this.initialize(ss["banner_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.BURGER1pngcopy = function() {
	this.initialize(ss["banner_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.CTA1pngcopy = function() {
	this.initialize(ss["banner_atlas_1"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.LTB1 = function() {
	this.initialize(ss["banner_atlas_1"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.Page11 = function() {
	this.initialize(ss["banner_atlas_1"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.smoke1 = function() {
	this.initialize(ss["banner_atlas_1"]);
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.UntitledDesign1 = function() {
	this.initialize(ss["banner_atlas_1"]);
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.UntitledDesign5 = function() {
	this.initialize(ss["banner_atlas_1"]);
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.UntitledDesign6 = function() {
	this.initialize(ss["banner_atlas_1"]);
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.Tween4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.LTB1();
	this.instance.setTransform(-400,-150);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-400,-150,800,300);


(lib.Tween1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.CTA1pngcopy();
	this.instance.setTransform(-400,-150);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-400,-150,800,300);


(lib.Symbol2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.UntitledDesign5();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,800,300);


(lib.Symbol1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.UntitledDesign6();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,800,300);


(lib.ORDERR_BTN = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().rs(["#FFFFFF","#000000"],[0,1],0,0,0,0,0,58.6).ss(1,1,1).p("Anlk9IPLAAIAAJ7IvLAAg");
	this.shape.setTransform(48.625,31.75);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E8431F").s().p("AnlE+IAAp7IPLAAIAAJ7g");
	this.shape_1.setTransform(48.625,31.75);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_1},{t:this.shape}]},3).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1,-1,99.3,65.5);


(lib.LTB = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.LTB1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,800,300);


(lib.GREATNESS = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Page11();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,800,300);


(lib.BURGER = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.BURGER1pngcopy();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,800,300);


// stage content:
(lib.Maak_Burger = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [60];
	// timeline functions:
	this.frame_60 = function() {
		this.stop();
		
		this.orderBtn.addEventListener("click", handleWebClick);
		
		function handleWebClick() {
		  window.open("https://www.facebook.com/maakburgerr", "_blank");
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(60).call(this.frame_60).wait(1));

	// HIT_BUTTON
	this.orderBtn = new lib.ORDERR_BTN();
	this.orderBtn.name = "orderBtn";
	this.orderBtn.setTransform(61.95,268.3,1,1,0,0,0,48.6,31.8);
	this.orderBtn._off = true;
	new cjs.ButtonHelper(this.orderBtn, 0, 1, 2, false, new lib.ORDERR_BTN(), 3);

	this.timeline.addTween(cjs.Tween.get(this.orderBtn).wait(49).to({_off:false},0).wait(12));

	// BITE_INTO
	this.instance = new lib.Symbol2("synched",0);
	this.instance.setTransform(-137,150,1,1,0,0,0,400,150);
	this.instance.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:400,alpha:1},34,cjs.Ease.backInOut).wait(26).to({startPosition:0},0).wait(1));

	// A_BEEFY
	this.instance_1 = new lib.Symbol1("synched",0);
	this.instance_1.setTransform(400,150,1,1,0,0,0,400,150);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(4).to({x:1020.25,alpha:0},0).wait(1).to({x:1030.65,alpha:0.2633},0).wait(1).to({x:1040,alpha:0.4988},0).wait(1).to({x:1048.1,alpha:0.703},0).wait(1).to({x:1054.8,alpha:0.8718},0).wait(1).to({x:1059.9,alpha:1},0).wait(1).to({x:1064},0).wait(1).to({x:1065.35},0).wait(1).to({x:1063.4},0).wait(1).to({x:1057.45},0).wait(1).to({x:1046.55},0).wait(1).to({x:1029.6},0).wait(1).to({x:1004.85},0).wait(1).to({x:969.95},0).wait(1).to({x:921.9},0).wait(1).to({x:857.3},0).wait(1).to({x:775.5},0).wait(1).to({x:684.05},0).wait(1).to({x:597.95},0).wait(1).to({x:527.25},0).wait(1).to({x:472.8},0).wait(1).to({x:431.9},0).wait(1).to({x:401.6},0).wait(1).to({x:379.45},0).wait(1).to({x:363.7},0).wait(1).to({x:353.15},0).wait(1).to({x:346.75},0).wait(1).to({x:343.85},0).wait(1).to({x:343.95},0).wait(1).to({x:346.55},0).wait(1).to({x:351.35},0).wait(1).to({x:358.05},0).wait(1).to({x:366.45},0).wait(1).to({x:376.35},0).wait(1).to({x:387.55},0).wait(1).to({x:400},0).wait(21).to({startPosition:0},0).wait(1));

	// GREATNESS
	this.instance_2 = new lib.GREATNESS("synched",0);
	this.instance_2.setTransform(399.85,150.05,1.6801,2.157,0,0,0,399.9,150);
	this.instance_2.alpha = 0;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(19).to({_off:false},0).to({regY:150.1,scaleX:0.6801,scaleY:0.9051,x:400.05,y:150.1,alpha:1},25,cjs.Ease.backIn).to({regY:150,scaleX:1.1041,scaleY:1.1487,x:399.9,y:150.05},16,cjs.Ease.backOut).wait(1));

	// LTB
	this.instance_3 = new lib.LTB("synched",0);
	this.instance_3.setTransform(627.4,150,1,1,0,0,0,400,150);
	this.instance_3.alpha = 0;
	this.instance_3._off = true;

	this.instance_4 = new lib.Tween4("synched",0);
	this.instance_4.setTransform(400,150);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_3}]},19).to({state:[{t:this.instance_4}]},15).to({state:[{t:this.instance_4}]},26).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(19).to({_off:false},0).to({_off:true,regX:0,regY:0,x:400,alpha:1},15,cjs.Ease.backOut).wait(27));

	// SMOKE (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_8 = new cjs.Graphics().p("Eg+fgR4MB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_9 = new cjs.Graphics().p("Eg+fgSYMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_10 = new cjs.Graphics().p("Eg+fgS4MB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_11 = new cjs.Graphics().p("Eg+fgTZMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_12 = new cjs.Graphics().p("Eg+fgT5MB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_13 = new cjs.Graphics().p("Eg+fgUZMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_14 = new cjs.Graphics().p("Eg+fgU6MB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_15 = new cjs.Graphics().p("Eg+fgVaMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_16 = new cjs.Graphics().p("Eg+fgV6MB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_17 = new cjs.Graphics().p("Eg+fgWaMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_18 = new cjs.Graphics().p("Eg+fgW7MB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_19 = new cjs.Graphics().p("Eg+fgXbMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_20 = new cjs.Graphics().p("Eg+fgXXMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_21 = new cjs.Graphics().p("Eg+fgXUMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_22 = new cjs.Graphics().p("Eg+fgXQMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_23 = new cjs.Graphics().p("Eg+fgXMMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_24 = new cjs.Graphics().p("Eg+fgXJMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_25 = new cjs.Graphics().p("Eg+fgXFMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_26 = new cjs.Graphics().p("Eg+fgXBMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_27 = new cjs.Graphics().p("Eg+fgW+MB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_28 = new cjs.Graphics().p("Eg+fgW6MB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_29 = new cjs.Graphics().p("Eg+fgW2MB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_30 = new cjs.Graphics().p("Eg+fgWzMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_31 = new cjs.Graphics().p("Eg+fgWvMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_32 = new cjs.Graphics().p("Eg+fgWrMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_33 = new cjs.Graphics().p("Eg+fgWoMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_34 = new cjs.Graphics().p("Eg+fgWkMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_35 = new cjs.Graphics().p("Eg+fgWgMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_36 = new cjs.Graphics().p("Eg+fgWdMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_37 = new cjs.Graphics().p("Eg+fgWZMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_38 = new cjs.Graphics().p("Eg+fgWcMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_39 = new cjs.Graphics().p("Eg+fgWfMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_40 = new cjs.Graphics().p("Eg+fgWiMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_41 = new cjs.Graphics().p("Eg+fgWkMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_42 = new cjs.Graphics().p("Eg+fgWnMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_43 = new cjs.Graphics().p("Eg+fgWqMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_44 = new cjs.Graphics().p("Eg+fgWtMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_45 = new cjs.Graphics().p("Eg+fgWwMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_46 = new cjs.Graphics().p("Eg+fgWzMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_47 = new cjs.Graphics().p("Eg+fgW2MB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_48 = new cjs.Graphics().p("Eg+fgW5MB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_49 = new cjs.Graphics().p("Eg+fgW7MB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_50 = new cjs.Graphics().p("Eg+fgW+MB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_51 = new cjs.Graphics().p("Eg+fgXBMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_52 = new cjs.Graphics().p("Eg+fgXEMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_53 = new cjs.Graphics().p("Eg+fgXHMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_54 = new cjs.Graphics().p("Eg+fgXKMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_55 = new cjs.Graphics().p("Eg+fgXNMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_56 = new cjs.Graphics().p("Eg+fgXQMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_57 = new cjs.Graphics().p("Eg+fgXSMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_58 = new cjs.Graphics().p("Eg+fgXVMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_59 = new cjs.Graphics().p("Eg+fgXYMB8/AAAMAAAAu3Mh8/AAAg");
	var mask_graphics_60 = new cjs.Graphics().p("Eg+fgXbMB8/AAAMAAAAu3Mh8/AAAg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:null,x:0,y:0}).wait(8).to({graphics:mask_graphics_8,x:400,y:185.525}).wait(1).to({graphics:mask_graphics_9,x:400,y:182.2955}).wait(1).to({graphics:mask_graphics_10,x:400,y:179.0659}).wait(1).to({graphics:mask_graphics_11,x:400,y:175.8364}).wait(1).to({graphics:mask_graphics_12,x:400,y:172.6068}).wait(1).to({graphics:mask_graphics_13,x:400,y:169.3773}).wait(1).to({graphics:mask_graphics_14,x:400,y:166.1477}).wait(1).to({graphics:mask_graphics_15,x:400,y:162.9182}).wait(1).to({graphics:mask_graphics_16,x:400,y:159.6886}).wait(1).to({graphics:mask_graphics_17,x:400,y:156.4591}).wait(1).to({graphics:mask_graphics_18,x:400,y:153.2295}).wait(1).to({graphics:mask_graphics_19,x:400,y:150}).wait(1).to({graphics:mask_graphics_20,x:400,y:150.3667}).wait(1).to({graphics:mask_graphics_21,x:400,y:150.7333}).wait(1).to({graphics:mask_graphics_22,x:400,y:151.1}).wait(1).to({graphics:mask_graphics_23,x:400,y:151.4667}).wait(1).to({graphics:mask_graphics_24,x:400,y:151.8333}).wait(1).to({graphics:mask_graphics_25,x:400,y:152.2}).wait(1).to({graphics:mask_graphics_26,x:400,y:152.5667}).wait(1).to({graphics:mask_graphics_27,x:400,y:152.9333}).wait(1).to({graphics:mask_graphics_28,x:400,y:153.3}).wait(1).to({graphics:mask_graphics_29,x:400,y:153.6667}).wait(1).to({graphics:mask_graphics_30,x:400,y:154.0333}).wait(1).to({graphics:mask_graphics_31,x:400,y:154.4}).wait(1).to({graphics:mask_graphics_32,x:400,y:154.7667}).wait(1).to({graphics:mask_graphics_33,x:400,y:155.1333}).wait(1).to({graphics:mask_graphics_34,x:400,y:155.5}).wait(1).to({graphics:mask_graphics_35,x:400,y:155.8667}).wait(1).to({graphics:mask_graphics_36,x:400,y:156.2333}).wait(1).to({graphics:mask_graphics_37,x:400,y:156.6}).wait(1).to({graphics:mask_graphics_38,x:400,y:156.313}).wait(1).to({graphics:mask_graphics_39,x:400,y:156.0261}).wait(1).to({graphics:mask_graphics_40,x:400,y:155.7391}).wait(1).to({graphics:mask_graphics_41,x:400,y:155.4522}).wait(1).to({graphics:mask_graphics_42,x:400,y:155.1652}).wait(1).to({graphics:mask_graphics_43,x:400,y:154.8783}).wait(1).to({graphics:mask_graphics_44,x:400,y:154.5913}).wait(1).to({graphics:mask_graphics_45,x:400,y:154.3043}).wait(1).to({graphics:mask_graphics_46,x:400,y:154.0174}).wait(1).to({graphics:mask_graphics_47,x:400,y:153.7304}).wait(1).to({graphics:mask_graphics_48,x:400,y:153.4435}).wait(1).to({graphics:mask_graphics_49,x:400,y:153.1565}).wait(1).to({graphics:mask_graphics_50,x:400,y:152.8696}).wait(1).to({graphics:mask_graphics_51,x:400,y:152.5826}).wait(1).to({graphics:mask_graphics_52,x:400,y:152.2957}).wait(1).to({graphics:mask_graphics_53,x:400,y:152.0087}).wait(1).to({graphics:mask_graphics_54,x:400,y:151.7217}).wait(1).to({graphics:mask_graphics_55,x:400,y:151.4348}).wait(1).to({graphics:mask_graphics_56,x:400,y:151.1478}).wait(1).to({graphics:mask_graphics_57,x:400,y:150.8609}).wait(1).to({graphics:mask_graphics_58,x:400,y:150.5739}).wait(1).to({graphics:mask_graphics_59,x:400,y:150.287}).wait(1).to({graphics:mask_graphics_60,x:400,y:150}).wait(1));

	// BURGER
	this.instance_5 = new lib.BURGER("synched",0);
	this.instance_5.setTransform(400,390.6,1,1,0,0,0,400,150);
	this.instance_5.alpha = 0;

	this.instance_6 = new lib.BURGER1pngcopy();

	var maskedShapeInstanceList = [this.instance_5,this.instance_6];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5}]}).to({state:[{t:this.instance_5}]},19).to({state:[{t:this.instance_6}]},41).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({y:150,alpha:1},19,cjs.Ease.backOut).to({_off:true},41).wait(1));

	// CTA
	this.instance_7 = new lib.Tween1("synched",0);
	this.instance_7.setTransform(223.35,150);
	this.instance_7.alpha = 0;
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(49).to({_off:false},0).to({x:400,alpha:1},11,cjs.Ease.backInOut).wait(1));

	// LOGO
	this.instance_8 = new lib.UntitledDesign1();

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(61));

	// BURST
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#7A1410").s().p("AkZE0Qh2h/AAi1QAAizB2iAQB0h/ClgBQCmABB1B/QB1CAAACzQAAC1h1B/Qh1B/imAAQilAAh0h/g");
	this.shape.setTransform(670,191.55);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().rs(["rgba(13,13,13,0.051)","rgba(0,0,0,0.051)"],[0,1],-4.5,-16.6,0,-4.5,-16.6,127.3).ss(0.1,1,1).p("AmwAHQgEhaAehRQAPgoAYgpQAagsAggmQAcghAfgYQAhgZAmgRQAlgSAwgKQAtgLAvgBQBigCBRAqQArAWApAiQAWATAWAXQAOAPANAPQAfAmAVAqQASAkAKApQALAlAFAsQAEAgABAgQAAAKAAALQABBigoBZQggBFg1A6QgLAMgMALQhAA+hNAYQgiAMgoAEQgjADgjAAQgJAAgJgBQgsgDgrgIQgsgJgkgQQgkgPgfgXQgegVgbgdQgCgCgDgDQgegigWglQgVgkgOgpQgOgsgIgrQgIgvgCgwg");
	this.shape_1.setTransform(669.7277,190.5712);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#801611").s().p("AABHTIgSgBQgsgDgrgIQgsgJgkgQQgkgPgfgXQgegVgbgdIgFgFQgegigWglQgVgkgOgpQgOgsgIgrQgIgvgCgwQgEhaAehRQAPgoAYgpQAagsAggmQAcghAfgYQAhgZAmgRQAlgSAwgKQAtgLAvgBQBigCBRAqQArAWApAiQAWATAWAXIAbAeQAfAmAVAqQASAkAKApQALAlAFAsQAEAgABAgIAAAVQABBigoBZQggBFg1A6IgXAXQhAA+hNAYQgiAMgoAEQgfADgeAAIgJAAg");
	this.shape_2.setTransform(669.7277,190.5712);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().rs(["rgba(26,26,26,0.102)","rgba(0,0,0,0.102)"],[0,1],-4.3,-15.6,0,-4.3,-15.6,127.3).ss(0.1,1,1).p("AnRAOQgHhfAhhaQAQgpAbgvQAcgwAggoQAdglAigaQAjgaAqgSQAlgRA4gMQAygLAxgDQBngGBaAwQAtAYAtAlQAXAUAYAZQAPAPAPARQAjAoAWAtQATAnALAtQALAnAFAwQAEAjACAiQABALABALQAEBngtBkQgjBLg4A9QgMAOgNAMQhGBDhTAWQgkALgsADQgnACgkgBQgKgBgKgBQgvgDgvgIQgwgGgngQQgogNghgWQghgVgdgfQgDgDgDgDQgggkgXgqQgVgmgOgtQgOgxgIgtQgJgzgEgzg");
	this.shape_3.setTransform(669.4767,189.5836);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#851912").s().p("AACHzIgUgCQgvgDgvgIQgwgGgngQQgogNghgWQghgVgdgfIgGgGQgggkgXgqQgVgmgOgtQgOgxgIgtQgJgzgEgzQgHhfAhhaQAQgpAbgvQAcgwAggoQAdglAigaQAjgaAqgSQAlgRA4gMQAygLAxgDQBngGBaAwQAtAYAtAlQAXAUAYAZIAeAgQAjAoAWAtQATAnALAtQALAnAFAwQAEAjACAiIACAWQAEBngtBkQgjBLg4A9IgZAaQhGBDhTAWQgkALgsADIgzABIgYAAg");
	this.shape_4.setTransform(669.4767,189.5836);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f().rs(["rgba(38,38,38,0.149)","rgba(0,0,0,0.149)"],[0,1],-4,-14.6,0,-4,-14.6,127.3).ss(0.2,1,1).p("AnyAUQgLhkAlhiQAQgqAeg0QAeg2AggqQAegpAmgcQAkgbAvgTQAlgRA/gNQA3gLAzgFQBsgKBjA3QAvAZAxApQAYAUAcAbQAQARAQARQAmArAZAwQATApAMAxQAKAoAGA2QAFAmADAkQABAMABAMQAJBrgzBuQglBSg8BBQgNAOgOANQhLBIhaAVQgmAKgwABQgrAAglgBQgLgBgKgBQgygEg0gGQg1gFgogPQgsgLgkgWQgkgVggghQgDgEgDgDQgigmgYgtQgVgpgOgyQgPg2gIgvQgJg3gGg2g");
	this.shape_5.setTransform(669.2347,188.6037);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#8A1B12").s().p("AADISIgVgCQgygEg0gGQg1gFgogPQgsgLgkgWQgkgVggghIgGgHQgigmgYgtQgVgpgOgyQgPg2gIgvQgJg3gGg2IAAAAQgLhkAlhiQAQgqAeg0QAeg2AggqQAegpAmgcQAkgbAvgTQAlgRA/gNQA3gLAzgFQBsgKBjA3QAvAZAxApQAYAUAcAbIAgAiQAmArAZAwQATApAMAxQAKAoAGA2QAFAmADAkIACAYQAJBrgzBuQglBSg8BBIgbAbQhLBIhaAVQgmAKgwABIgVAAIg7gBg");
	this.shape_6.setTransform(669.2347,188.6037);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f().rs(["rgba(51,51,51,0.2)","rgba(0,0,0,0.2)"],[0,1],-3.8,-13.7,0,-3.8,-13.7,127.3).ss(0.2,1,1).p("AoTAaQgPhpAqhqQAQgrAhg6QAgg6AggtQAfgsAogeQAngdAzgTQAlgRBHgOQA7gNA1gGQBygNBrA8QAyAbA1AtQAZAVAeAdQASARARATQAqAtAaAzQAVArAMA1QAKAqAGA6QAFAqAFAmQABANACAMQAMBwg4B4QgoBYg/BFQgOAPgPAOQhQBNhhATQgoAJg0AAQgvgBgmgCQgNgBgKgBQg0gFg4gFQg7gEgpgMQgxgKgmgWQgogVghgjQgDgEgEgDQglgpgYgxQgWgrgOg2QgOg8gIgwQgKg8gIg4g");
	this.shape_7.setTransform(668.9826,187.6523);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#901D13").s().p("ABZI0QgvgBgmgCIgXgCIhsgKQg7gEgpgMQgxgKgmgWQgogVghgjIgHgHQglgpgYgxQgWgrgOg2QgOg8gIgwIgSh0IAAgBQgPhpAqhqQAQgrAhg6QAgg6AggtQAfgsAogeQAngdAzgTQAlgRBHgOQA7gNA1gGQBygNBrA8QAyAbA1AtQAZAVAeAdIAjAkQAqAtAaAzQAVArAMA1QAKAqAGA6IAKBQIADAZQAMBwg4B4QgoBYg/BFIgdAdQhQBNhhATQgmAJgxAAIgFAAg");
	this.shape_8.setTransform(668.9826,187.6523);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f().rs(["rgba(64,64,64,0.251)","rgba(0,0,0,0.251)"],[0,1],-3.5,-12.8,0,-3.5,-12.8,127.3).ss(0.3,1,1).p("Ao0AgQgShuAthzQARgsAjg/QAjg/AggvQAggwArggQApgeA3gUQAlgQBPgQQA/gNA3gIQB3gRB0BCQA0AdA6AwQAaAWAgAfQATASATAUQAuAvAbA3QAWAtAMA5QALArAGBAQAGAsAFAoQACAOACANQAQB0g8CDQgsBehCBJQgPAQgQAPQhWBShnARQgqAJg5gCQgygDgngDQgOgBgKgBQg3gGg9gDQhAgCgrgLQg0gJgpgWQgrgUgjgmQgEgDgEgEQgngrgZg1QgWgtgOg7QgOhBgJgyQgKhBgKg6g");
	this.shape_9.setTransform(668.7478,186.7607);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#962014").s().p("ABeJVIhZgGIgYgCQg3gGg9gDQhAgCgrgLQg0gJgpgWQgrgUgjgmIgIgHQgngrgZg1QgWgtgOg7QgOhBgJgyIgUh7IAAgBQgShuAthzQARgsAjg/QAjg/AggvQAggwArggQApgeA3gUQAlgQBPgQQA/gNA3gIQB3gRB0BCQA0AdA6AwQAaAWAgAfIAmAmQAuAvAbA3QAWAtAMA5QALArAGBAIALBUIAEAbQAQB0g8CDQgsBehCBJQgPAQgQAPQhWBShnARQgiAHgsAAIgVAAg");
	this.shape_10.setTransform(668.7478,186.7607);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f().rs(["rgba(77,77,77,0.302)","rgba(0,0,0,0.302)"],[0,1],-3.3,-11.9,0,-3.3,-11.9,127.3).ss(0.3,1,1).p("ApVAmQgWh0Axh6QARguAnhFQAlhDAggyQAgg0AughQArggA8gUQAlgQBWgRQBFgOA4gJQB9gVB8BIQA3AeA9A0QAcAXAjAhQAUATAVAVQAxAxAcA6QAYAwAMA8QAKAtAHBFQAGAvAHArQACAOACANQAVB6hCCNQgvBkhFBNQgQARgQAQQhcBXhuAPQgsAIg9gEQg2gEgpgDQgOgCgLgBQg5gGhCgCQhFgBgsgKQg5gHgrgVQgugVgmgnQgEgEgEgEQgpgugag4QgXgwgOhAQgOhGgIgzQgLhFgMg+g");
	this.shape_11.setTransform(668.4889,185.8695);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#9B2215").s().p("ABkJ1IhfgHIgZgDQg5gGhCgCQhFgBgsgKQg5gHgrgVQgugVgmgnIgIgIQgpgugag4QgXgwgOhAQgOhGgIgzQgLhFgMg+QgWh0Axh6QARguAnhFQAlhDAggyQAgg0AughQArggA8gUQAlgQBWgRQBFgOA4gJQB9gVB8BIQA3AeA9A0QAcAXAjAhIApAoQAxAxAcA6QAYAwAMA8QAKAtAHBFIANBaIAEAbQAVB6hCCNQgvBkhFBNIggAhQhcBXhuAPQgeAGgkAAIgngCg");
	this.shape_12.setTransform(668.4889,185.8695);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f().rs(["rgba(89,89,89,0.349)","rgba(0,0,0,0.349)"],[0,1],-3,-11,0,-3,-11,127.3).ss(0.4,1,1).p("Ap2AsQgah5A1iDQASguAphLQAohIAgg0QAhg4AxgjQAtghBBgVQAkgPBegTQBJgPA6gKQCCgZCFBOQA5AgBCA3QAdAYAlAjQAVAUAXAWQA1AzAeA9QAYAyANBBQAKAvAHBJQAHAyAHAtQADAPADAOQAYB+hHCYQgxBqhJBQQgRATgRAQQhiBdh0ANQguAHhBgFQg6gFgqgEQgPgCgMgCQg8gHhFgBQhKACgvgJQg9gFgtgWQgxgUgogqQgEgEgFgEQgrgwgbg8QgXgygOhFQgOhLgJg2QgLhJgOhAg");
	this.shape_13.setTransform(668.2381,184.9676);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#A12415").s().p("ABqKWIhkgJIgbgEQg8gHhFgBQhKACgvgJQg9gFgtgWQgxgUgogqIgJgIQgrgwgbg8QgXgygOhFQgOhLgJg2QgLhJgOhAQgah5A1iDQASguAphLQAohIAgg0QAhg4AxgjQAtghBBgVQAkgPBegTQBJgPA6gKQCCgZCFBOQA5AgBCA3QAdAYAlAjIAsAqQA1AzAeA9QAYAyANBBQAKAvAHBJQAHAyAHAtIAGAdQAYB+hHCYQgxBqhJBQQgRATgRAQQhiBdh0ANQgaAEggAAQgZAAgcgCg");
	this.shape_14.setTransform(668.2381,184.9676);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f().rs(["rgba(102,102,102,0.4)","rgba(0,0,0,0.4)"],[0,1],-2.8,-10.1,0,-2.8,-10.1,127.3).ss(0.4,1,1).p("AqXAxQgeh+A4iLQATgvAshRQAqhNAgg2QAig7A0gmQAvgiBFgWQAlgPBlgUQBOgPA8gMQCHgdCOBUQA7AiBGA7QAeAZAoAkQAWAVAYAXQA5A2AfBAQAaA1ANBEQAKAwAIBPQAHA1AIAvQAEAQADAOQAcCDhMCiQg1BwhMBVQgRATgTARQhmBih8AMQgwAGhFgHQg9gHgrgEQgRgDgMgBQg+gIhKABQhQADgwgIQhBgEgwgVQg0gUgqgsQgFgEgEgFQgugygbhAQgYg0gOhJQgOhRgJg3QgMhOgPhCg");
	this.shape_15.setTransform(668.0067,184.1112);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#A62716").s().p("ABvK2IhogLIgdgEQg+gIhKABQhQADgwgIQhBgEgwgVQg0gUgqgsIgJgJQgugygbhAQgYg0gOhJQgOhRgJg3QgMhOgPhCIAAgBQgeh+A4iLQATgvAshRQAqhNAgg2QAig7A0gmQAvgiBFgWQAlgPBlgUICKgbQCHgdCOBUQA7AiBGA7QAeAZAoAkIAuAsQA5A2AfBAQAaA1ANBEQAKAwAIBPQAHA1AIAvIAHAeQAcCDhMCiQg1BwhMBVQgRATgTARQhmBih8AMQgVADgZAAQggAAgngEg");
	this.shape_16.setTransform(668.0067,184.1112);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f().rs(["rgba(115,115,115,0.451)","rgba(0,0,0,0.451)"],[0,1],-2.6,-9.2,0,-2.6,-9.2,127.3).ss(0.5,1,1).p("Aq4A3QgiiDA8iUQAUgwAvhWQAshSAgg4QAjhAA3gnQAxgjBJgXQAlgOBtgWQBSgQA+gNQCNghCWBaQA+AkBKA+QAfAaArAmQAXAWAZAYQA8A4AiBEQAaA2AOBJQAKAyAIBTQAHA5AKAwQAEARADAPQAgCHhRCtQg3B2hQBYQgSAVgUASQhsBniCAKQgyAFhJgIQhBgIgsgGQgSgCgMgCQhCgIhOABQhUAFgygGQhGgCgygVQg3gVgtgtQgEgFgFgFQgwg1gchDQgYg3gOhNQgOhXgJg4QgNhSgRhFg");
	this.shape_17.setTransform(667.7659,183.2365);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#AB2917").s().p("AB1LXIhtgOIgegEQhCgIhOABQhUAFgygGQhGgCgygVQg3gVgtgtIgJgKQgwg1gchDQgYg3gOhNIgXiPQgNhSgRhFIAAgBQgiiDA8iUQAUgwAvhWIBMiKQAjhAA3gnQAxgjBJgXQAlgOBtgWICQgdQCNghCWBaQA+AkBKA+QAfAaArAmIAwAuQA8A4AiBEQAaA2AOBJQAKAyAIBTQAHA5AKAwIAHAgQAgCHhRCtQg3B2hQBYQgSAVgUASQhsBniCAKQgSACgWAAQglAAgugFg");
	this.shape_18.setTransform(667.7659,183.2365);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f().rs(["rgba(128,128,128,0.502)","rgba(0,0,0,0.502)"],[0,1],-2.3,-8.4,0,-2.3,-8.4,127.3).ss(0.5,1,1).p("ArZA9QgmiJBBicQATgxAyhbQAvhXAgg7QAjhDA6gpQA0glBOgXQAkgOB1gXQBWgRBAgPQCTgkCfBgQA/AlBPBBQAgAcAtAoQAZAWAbAZQA/A7AjBHQAcA5ANBMQAKAzAJBZQAIA7ALAzQAEARAEARQAjCLhWC3Qg6B9hTBcQgTAVgUATQhyBtiJAIQgzAEhOgKQhFgKgtgFQgTgDgNgCQhEgJhSADQhaAGgzgFQhKAAg1gVQg6gVgvgvQgFgFgFgFQgyg4gdhHQgYg5gPhSQgOhcgJg6QgNhWgThIg");
	this.shape_19.setTransform(667.5392,182.3898);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#B12C18").s().p("AB7L3IhygPIgggFQhEgJhSADQhaAGgzgFQhKAAg1gVQg6gVgvgvIgKgKQgyg4gdhHQgYg5gPhSIgXiWQgNhWgThIIAAAAQgmiJBBicQATgxAyhbIBPiSQAjhDA6gpQA0glBOgXQAkgOB1gXQBWgRBAgPQCTgkCfBgQA/AlBPBBIBNBEIA0AvQA/A7AjBHQAcA5ANBMQAKAzAJBZQAIA7ALAzIAIAiQAjCLhWC3Qg6B9hTBcQgTAVgUATQhyBtiJAIIghABQgqAAg2gHg");
	this.shape_20.setTransform(667.5392,182.3898);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f().rs(["rgba(140,140,140,0.549)","rgba(0,0,0,0.549)"],[0,1],-2.1,-7.5,0,-2.1,-7.5,127.3).ss(0.6,1,1).p("Ar6BCQgqiOBFikQAUgyA0hhQAyhcAgg9QAkhHA9grQA1gmBTgYQAkgNB8gYQBbgTBCgPQCYgpCoBmQBCAnBSBFQAiAcAvAqQAaAXAdAbQBDA8AkBKQAdA8AOBQQAKA1AJBdQAIA/AMA1QAEASAFARQAoCQhbDCQg+CChWBgQgUAWgVAUQh4ByiPAGQg1AEhSgMQhJgLgvgGQgTgEgNgCQhHgJhXAEQhfAIg1gDQhOAAg3gUQg9gVgygyQgFgEgFgGQg1g6gehKQgYg8gOhWQgOhigJg8QgOhagVhKg");
	this.shape_21.setTransform(667.2996,181.5357);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#B72E18").s().p("ACBMXIh4gRIgggGQhHgJhXAEQhfAIg1gDQhOAAg4gUQg8gVgygyIgKgKQg1g6gehKQgYg8gOhWIgXieQgOhagVhKIAAgBQgqiOBFikQAUgyA0hhIBSiZQAjhHA+grQA1gmBTgYQAkgNB8gYQBbgTBCgPQCYgpCoBmQBCAnBSBFIBRBGIA3AyQBDA8AkBKQAdA8AOBQQAJA1AKBdQAIA/AMA1IAJAjQAoCQhbDCQg+CChWBgQgUAWgWAUQh3ByiPAGIgcABQgtAAg+gJg");
	this.shape_22.setTransform(667.2996,181.5357);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f().rs(["rgba(153,153,153,0.6)","rgba(0,0,0,0.6)"],[0,1],-1.9,-6.7,0,-1.9,-6.7,127.3).ss(0.6,1,1).p("AsbBIQguiUBIisQAVgzA3hnQA1hhAgg/QAkhLBAgsQA4gnBWgaQAlgMCDgaQBggTBEgRQCdgtCwBsQBFApBWBIQAjAeAyAsQAbAYAeAbQBHA/AmBNQAeA+AOBUQAKA3AJBiQAJBCANA2QAFATAFASQArCVhgDMQhACIhaBkQgVAYgWAVQh9B3iWAEQg3ADhWgOQhNgMgvgHQgVgEgNgCQhKgKhbAFQhkAKg3gCQhSACg6gUQhAgVg0g0QgFgFgFgFQg3g9gfhOQgZg+gOhbQgOhngJg9QgOhfgXhNg");
	this.shape_23.setTransform(667.0592,180.678);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#BC3019").s().p("ACGM3Ih8gTIgigGQhKgKhbAFQhkAKg3gCQhSACg6gUQhAgVg0g0IgKgKQg3g9gfhOQgZg+gOhbQgOhngJg9QgOhfgXhNIAAAAQguiUBIisQAVgzA3hnQA1hhAgg/QAkhLBAgsQA4gnBWgaQAlgMCDgaQBggTBEgRQCdgtCwBsQBFApBWBIIBVBKIA5AzQBHA/AmBNQAeA+AOBUQAKA3AJBiQAJBCANA2IAKAlQArCVhgDMQhACIhaBkQgVAYgWAVQh9B3iWAEIgVAAQgxAAhHgLg");
	this.shape_24.setTransform(667.0592,180.678);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f().rs(["rgba(166,166,166,0.651)","rgba(0,0,0,0.651)"],[0,1],-1.6,-5.9,0,-1.6,-5.9,127.3).ss(0.7,1,1).p("As8BMQgxiYBLi1QAWg0A6hsQA2hmAghBQAmhPBDguQA5gpBbgaQAlgMCLgbQBkgTBGgTQCjgxC5ByQBGArBbBMQAkAeA1AuQAcAYAfAdQBLBBAnBRQAfBAAPBYQAKA4AJBnQAJBFAPA5QAFAUAGASQAvCZhmDXQhDCOhdBoQgWAYgXAWQiCB8idADQg5AChagPQhRgOgwgIQgWgEgOgCQhMgLhgAHQhpALg4gBQhXAEg8gTQhDgVg2g2QgGgGgFgFQg6g/gfhSQgZhAgOhgQgOhsgKg/QgOhkgZhPg");
	this.shape_25.setTransform(666.8295,179.8627);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#C1331A").s().p("ACMNXIiBgWIgkgGQhMgLhgAHQhpALg4gBQhXAEg8gTQhDgVg2g2IgLgLQg6g/gfhSQgZhAgOhgQgOhsgKg/QgOhkgZhPIAAgBQgxiYBLi1QAWg0A6hsQA2hmAghBQAmhPBDguQA5gpBbgaQAlgMCLgbQBkgTBGgTQCjgxC5ByQBGArBbBMIBZBMIA7A1QBLBBAnBRQAfBAAPBYQAKA4AJBnQAJBFAPA5QAFAUAGASQAvCZhmDXQhDCOhdBoQgWAYgXAWQiCB8idADIgNABQg2AAhQgOg");
	this.shape_26.setTransform(666.8295,179.8627);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f().rs(["rgba(178,178,178,0.698)","rgba(0,0,0,0.698)"],[0,1],-1.4,-5,0,-1.4,-5,127.3).ss(0.7,1,1).p("AtdBSQg1ieBPi9QAWg1A9hyQA5hqAghEQAmhSBGgxQA8gpBggbQAkgMCTgcQBogVBIgUQCog0DCB4QBJAsBfBPQAlAfA3AwQAdAaAhAdQBPBEApBUQAfBCAQBcQAJA6AKBsQAKBIAPA6QAGAVAGATQAzCehqDhQhGCVhhBrQgXAagYAWQiHCCikABQg7ABhegRQhVgPgxgJQgYgEgNgCQhPgMhkAIQhvANg6ABQhaAFg/gTQhHgVg4g4QgFgGgGgGQg8hBgghWQgZhCgPhkQgOhygJhBQgPhogbhRg");
	this.shape_27.setTransform(666.5798,179.0167);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#C7351A").s().p("ACSN3IiGgYIglgGQhPgMhkAIQhvANg6ABQhaAFg/gTQhHgVg4g4IgLgMQg8hBgghWQgZhCgPhkQgOhygJhBQgPhogbhRIAAgBQg1ieBPi9QAWg1A9hyQA5hqAghEQAmhSBGgxQA8gpBggbQAkgMCTgcQBogVBIgUQCog0DCB4QBJAsBfBPIBcBPIA+A3QBPBEApBUQAfBCAQBcQAJA6AKBsQAKBIAPA6QAGAVAGATQAzCehqDhQhGCVhhBrQgXAagYAWQiHCCikABIgGAAQg6AAhZgQg");
	this.shape_28.setTransform(666.5798,179.0167);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f().rs(["rgba(191,191,191,0.749)","rgba(0,0,0,0.749)"],[0,1],-1.2,-4.2,0,-1.2,-4.2,127.3).ss(0.8,1,1).p("At/BXQg4ijBTjFQAXg2A/h4QA8hvAghGQAnhWBIgyQA+grBkgcQAlgLCageQBtgVBKgWQCtg4DKB+QBMAuBjBTQAmAgA6AyQAeAaAjAfQBSBGAqBWQAhBFAQBgQAKA7AKBxQAKBMAQA8QAGAWAHATQA3CjhvDrQhKCbhjBwQgYAagZAYQiNCGiqgBQg9ABhjgTQhYgRgzgIQgYgFgOgCQhSgNhpAKQhzAOg8ACQheAHhBgTQhKgVg6g6QgGgGgGgGQg/hEghhZQgZhFgPhpQgNh3gKhDQgQhsgdhUg");
	this.shape_29.setTransform(666.3532,178.1891);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#CD371B").s().p("ACXOXQhYgRgzgIIgmgHQhSgNhpAKQhzAOg8ACQheAHhBgTQhKgVg6g6IgMgMQg/hEghhZQgZhFgPhpQgNh3gKhDQgQhsgdhUIAAgBQg4ijBTjFQAXg2A/h4QA8hvAghGQAnhWBIgyQA+grBkgcQAlgLCageQBtgVBKgWQCtg4DKB+QBMAuBjBTIBgBSIBBA5QBSBGAqBWQAhBFAQBgQAKA7AKBxQAKBMAQA8QAGAWAHATQA3CjhvDrQhKCbhjBwQgYAagZAYQiNCGiqgBIgDAAQg9AAhggSg");
	this.shape_30.setTransform(666.3532,178.1891);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f().rs(["rgba(204,204,204,0.8)","rgba(0,0,0,0.8)"],[0,1],-0.9,-3.4,0,-0.9,-3.4,127.3).ss(0.8,1,1).p("AugBcQg8ipBXjMQAXg4BDh9QA+h0AghIQAnhaBMg0QBAgtBogcQAlgLCigfQBxgWBMgXQCzg8DTCEQBNAwBoBWQAnAhA9A0QAfAbAkAgQBWBIAsBaQAiBHAPBkQAKA8ALB3QAKBOASA/QAGAWAHAUQA7Coh0D1QhMChhnB0QgZAbgaAYQiTCMiwgDQg/AAhngUQhcgTg0gJQgZgFgPgCQhUgNhtALQh5AQg9ADQhjAIhDgTQhNgUg9g9QgGgGgGgGQhBhGgiheQgahHgOhtQgOh8gKhFQgQhwgfhXg");
	this.shape_31.setTransform(666.101,177.3656);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#D23A1C").s().p("AFDPLQg/AAhngUQhcgTg0gJIgogHQhUgNhtALQh5AQg9ADQhjAIhDgTQhNgUg9g9IgMgMQhBhGgiheQgahHgOhtQgOh8gKhFQgQhwgfhXIAAgBQg8ipBXjMQAXg4BDh9QA+h0AghIQAnhaBMg0QBAgtBogcQAlgLCigfQBxgWBMgXQCzg8DTCEQBNAwBoBWIBkBVIBDA7QBWBIAsBaQAiBHAPBkQAKA8ALB3QAKBOASA/IANAqQA7Coh0D1QhMChhnB0QgZAbgaAYQiPCJitAAIgHAAg");
	this.shape_32.setTransform(666.101,177.3656);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f().rs(["rgba(217,217,217,0.851)","rgba(0,0,0,0.851)"],[0,1],-0.7,-2.5,0,-0.7,-2.5,127.3).ss(0.9,1,1).p("AvBBiQhAivBbjUQAYg5BFiDQBBh4AghLQAoheBOg2QBDgtBsgdQAlgLCpggQB3gXBNgZQC4g/DcCJQBQAyBrBZQApAjA/A1QAhAcAlAhQBaBLAtBdQAjBJAQBoQAKA+ALB7QALBRATBBQAGAXAIAVQA+Cth5D/QhPCnhrB4QgZAcgbAZQiYCSi4gFQhAgBhrgWQhggUg1gKQgbgFgPgCQhWgOhyAMQh+ARg+AFQhoAKhFgTQhRgUg+g/QgHgGgGgHQhDhIgjhhQgahKgPhyQgNiBgKhGQgRh1ghhag");
	this.shape_33.setTransform(665.856,176.5303);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#D83C1D").s().p("AFOPuQhAgBhrgWIiVgeIgqgHQhWgOhyAMQh+ARg+AFQhoAKhFgTQhRgUg+g/IgNgNQhDhIgjhhQgahKgPhyQgNiBgKhGQgRh1ghhaIAAAAQhAivBbjUQAYg5BFiDQBBh4AghLQAoheBOg2QBDgtBsgdQAlgLCpggQB3gXBNgZQC4g/DcCJQBQAyBrBZIBoBYIBGA9QBaBLAtBdQAjBJAQBoQAKA+ALB7QALBRATBBQAGAXAIAVQA+Cth5D/QhPCnhrB4QgZAcgbAZQiTCNiwAAIgNAAg");
	this.shape_34.setTransform(665.856,176.5303);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f().rs(["rgba(229,229,229,0.898)","rgba(0,0,0,0.898)"],[0,1],-0.4,-1.7,0,-0.4,-1.7,127.3).ss(0.9,1,1).p("AviBmQhEizBfjdQAYg5BJiJQBCh9AghNQAphiBSg4QBEgvBygdQAkgLCxghQB7gYBPgaQC+hDDkCPQBSA0BwBdQAqAjBBA3QAiAdAnAiQBdBNAvBgQAkBLARBsQAJBAAMCAQALBVAUBDQAHAYAIAVQBDCxh/EKQhSCthuB8QgaAdgcAaQidCWi/gGQhCgChvgYQhkgVg2gKQgcgFgPgDQhZgPh2AOQiEAThAAGQhrALhIgSQhUgVhBhAQgGgHgHgHQhFhLgkhkQgahMgPh3QgOiHgKhIQgRh5gjhcg");
	this.shape_35.setTransform(665.6273,175.7318);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#DD3E1D").s().p("AFaQQQhCgChvgYIiagfIgrgIQhZgPh2AOQiEAThAAGQhrALhIgSQhUgVhBhAIgNgOQhFhLgkhkQgahMgPh3QgOiHgKhIQgRh5gjhcIAAgBQhEizBfjdQAYg5BJiJQBCh9AghNQAphiBSg4QBEgvBygdQAkgLCxghQB7gYBPgaQC+hDDkCPQBSA0BwBdIBrBaIBJA/QBdBNAvBgQAkBLARBsQAJBAAMCAQALBVAUBDQAHAYAIAVQBDCxh/EKQhSCthuB8QgaAdgcAaQiXCQi2AAIgPAAg");
	this.shape_36.setTransform(665.6273,175.7318);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f().rs(["rgba(242,242,242,0.949)","rgba(0,0,0,0.949)"],[0,1],-0.2,-0.9,0,-0.2,-0.9,127.3).ss(1,1,1).p("AwDBrQhHi4BijmQAZg6BLiOQBFiCAghQQAqhlBVg6QBGgwB2geQAkgKC5gjQB/gYBSgcQDChHDtCVQBVA2B0BgQArAkBEA5QAjAeApAjQBgBPAwBjQAmBOARBwQAJBCAMCFQAMBXAVBFQAHAZAJAWQBGC1iEEVQhVCzhxB/QgbAegcAcQikCbjFgIQhEgDh0gZQhngWg4gLQgcgGgQgDQhcgPh6AOQiIAVhCAHQhwANhKgSQhXgUhDhDQgHgHgHgHQhIhNgkhpQgbhOgOh7QgOiMgKhKQgSh9glhfg");
	this.shape_37.setTransform(665.3873,174.9015);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#E2411E").s().p("AFmQyQhEgDh0gZQhngWg4gLIgsgJQhcgPh6AOQiIAVhCAHQhwANhKgSQhXgUhDhDIgOgOQhIhNgkhpQgbhOgOh7QgOiMgKhKQgSh9glhfIAAgBQhHi4BijmQAZg6BLiOQBFiCAghQQAqhlBVg6QBGgwB2geQAkgKC5gjQB/gYBSgcQDChHDtCVQBVA2B0BgIBvBdIBMBBQBgBPAwBjQAmBOARBwQAJBCAMCFQAMBXAVBFQAHAZAJAWQBGC1iEEVQhVCzhxB/QgbAegcAcQicCUi6AAIgTgBg");
	this.shape_38.setTransform(665.3873,174.9015);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f().rs(["#FFFFFF","#000000"],[0,1],0,0,0,0,0,127.3).ss(1,1,1).p("AQrBvQBKC6iIEfQhtDliZCSQipChjMgKQhGgDh4gbQikglgtgIQhfgQh/AQQiNAXhEAIQh0APhMgSQhjgXhLhRQhKhQglhsQgbhQgPiAQgNiSgLhLQgSiCgnhiQhLi+BmjtQAag8BOiTQBHiHAghSQAphoBZg9QBJgxB6gfQAkgKDAgkQCRgcBXggQC4hFD1CbQBXA3B4BkQBDA3B/BsQBkBRAyBnQAmBQARB0QAKBDAMCKQAQB6AjBYg");
	this.shape_39.setTransform(665.1495,173.9439);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#E8431F").s().p("AFyRWQhHgDh3gbQikglgtgIQhfgQh/AQQiNAXhEAIQh0APhMgSQhjgXhLhRQhKhQglhsQgbhQgPiAQgNiSgLhLQgSiCgnhiQhLi+BmjtQAag8BOiTQBHiHAghSQAphoBZg9QBJgxB6gfQAkgKDAgkQCRgcBXggQC4hFD1CbQBXA3B4BkIDCCjQBkBRAyBnQAmBQARB0QAKBDAMCKQAQB6AjBYQBKC6iIEfQhtDliZCSQigCYi9AAIgYgBg");
	this.shape_40.setTransform(665.1495,173.9439);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape}]},19).to({state:[{t:this.shape_2},{t:this.shape_1}]},1).to({state:[{t:this.shape_4},{t:this.shape_3}]},1).to({state:[{t:this.shape_6},{t:this.shape_5}]},1).to({state:[{t:this.shape_8},{t:this.shape_7}]},1).to({state:[{t:this.shape_10},{t:this.shape_9}]},1).to({state:[{t:this.shape_12},{t:this.shape_11}]},1).to({state:[{t:this.shape_14},{t:this.shape_13}]},1).to({state:[{t:this.shape_16},{t:this.shape_15}]},1).to({state:[{t:this.shape_18},{t:this.shape_17}]},1).to({state:[{t:this.shape_20},{t:this.shape_19}]},1).to({state:[{t:this.shape_22},{t:this.shape_21}]},1).to({state:[{t:this.shape_24},{t:this.shape_23}]},1).to({state:[{t:this.shape_26},{t:this.shape_25}]},1).to({state:[{t:this.shape_28},{t:this.shape_27}]},1).to({state:[{t:this.shape_30},{t:this.shape_29}]},1).to({state:[{t:this.shape_32},{t:this.shape_31}]},1).to({state:[{t:this.shape_34},{t:this.shape_33}]},1).to({state:[{t:this.shape_36},{t:this.shape_35}]},1).to({state:[{t:this.shape_38},{t:this.shape_37}]},1).to({state:[{t:this.shape_40},{t:this.shape_39}]},1).to({state:[]},21).wait(1));

	// BACKGROUND
	this.instance_9 = new lib.BACKGROUND();

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(61));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(-190.6,-42,1656,582.6);
// library properties:
lib.properties = {
	id: '35A908F4142C314B98C8141327B412A0',
	width: 800,
	height: 300,
	fps: 30,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/banner_atlas_1.png", id:"banner_atlas_1"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['35A908F4142C314B98C8141327B412A0'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;
