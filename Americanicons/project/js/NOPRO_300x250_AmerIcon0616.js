var NOPRO_300x250_AmerIcon0616 = Project_Base.extend({
	  ///////////////////////////////////////////////////////////////////////////////////////
	  ///////////////////////////////////////////////////////////////////////////////////////
	  //private var
	  ///////////////////////////////////////////////////////////////////////////////////////
	  ///////////////////////////////////////////////////////////////////////////////////////
	  //---------------------------------------------------------
	  //Number
	  //---------------------------------------------------------
	  width:undefined,
	  height:undefined,
	  firstLoad:true,
	  //---------------------------------------------------------
	  //---------------------------------------------------------
	  //Boolean
	  //---------------------------------------------------------
	  callStart:true,
	  //---------------------------------------------------------
	  //String
	  //---------------------------------------------------------
	  traceID:undefined,
	  ///////////////////////////////////////////////////////////////////////////////////////
	  ///////////////////////////////////////////////////////////////////////////////////////
	  //Constructor
	  ///////////////////////////////////////////////////////////////////////////////////////
	  ///////////////////////////////////////////////////////////////////////////////////////
	  init:function(obj, init_preStart) {
		  this._super(obj, false);
	  },
	  //------------------------------------------------------------------------------------- 
	  div_CFG:function() {
		  this._super();
	  },
	  //------------------------------------------------------------------------------------- 
	  visibility_CFG:function() {	
		//--------------------------------------
		$elm = this.$div.find(".Macys_svg.black");
		TweenLite.set($elm, {opacity:1});
	  },
	  ///////////////////////////////////////////////////////////////////////////////////////
	  ///////////////////////////////////////////////////////////////////////////////////////
	  //Methods
	  ///////////////////////////////////////////////////////////////////////////////////////
	  ///////////////////////////////////////////////////////////////////////////////////////
	  step_0:function() {

		//--------------------------------------
		//Init var
		//--------------------------------------
		var delay = 0;
    	var state = 0;
		var dur = dur;
		var $elm;
		//--------------------------------------		
		delay += 0;	
		$elm = this.$div.find(".logo_star");
		TweenLite.set($elm, {opacity:1, scale:.44 });
		TweenLite.from($elm, 1.5, {delay:delay, opacity:0, scale:1.5, rotation:100, ease:Expo.easeOut});		
		//--------------------------------------
		delay += .1;	
		$elm = this.$div.find(".text_0");
	    TweenLite.set($elm, {opacity:1});
		TweenLite.from($elm, 1.5, {delay:delay, opacity:0, ease:Quad.easeInOut});			
		//--------------------------------------	
		$elm = this.$div.find(".text_1");
	    TweenLite.set($elm, {opacity:1});
		TweenLite.from($elm, 1.5, {delay:delay, opacity:0, ease:Quad.easeInOut});		
		//--------------------------------------
		delay += .2;		
		$elm = this.$div.find(".text_2");
	    TweenLite.set($elm, {opacity:1});
		TweenLite.from($elm, 1, {delay:delay, opacity:0, ease:Quad.easeInOut});
		//--------------------------------------
		var canvas = document.getElementById('canvas');
		var winMin = Math.min(window.innerWidth,window.innerHeight);
		canvas.width = 300;
		canvas.height = 250;
		
		var ctx = canvas.getContext('2d');
		//ctx.scale(1.5,1.5);
		circlePath = "M37.1,192.5c39-11.2,61.6-51.9,50.4-91c-11.2-39-51.9-61.6-91-50.4c-39,11.2-61.6,51.9-50.4,91S-2,203.7,37.1,192.5"
		circlePathas = "M127.4,151.9c26-7.4,41-34.5,33.5-60.5c-7.4-26-34.5-41-60.5-33.5c-26,7.4-41,34.5-33.5,60.5S101.4,159.3,127.4,151.9"
		circlePathaBlue = "M160.8,204.7c22.8-6.5,36-30.4,29.5-53.2c-6.5-22.8-30.4-36-53.2-29.5c-22.8,6.5-36,30.4-29.5,53.2S138,211.2,160.8,204.7"
		circlePathaOrange = "M82.8,208.1c25.5-7.3,40.3-33.9,33-59.5c-7.3-25.5-33.9-40.3-59.5-33c-25.5,7.3-40.3,33.9-33,59.5S57.3,215.4,82.8,208.1"
		circlePathaPink = "M33.8,228.5c13-3.7,20.6-17.4,16.9-30.4c-3.7-13-17.4-20.6-30.4-16.9c-13,3.7-20.6,17.4-16.9,30.4C7.1,224.7,20.7,232.3,33.8,228.5"
		circlePathaPinkGra = "M97.8,237.9c21.9-6.3,34.6-29.2,28.3-51.1c-6.3-21.9-29.2-34.6-51.1-28.3c-21.9,6.3-34.6,29.2-28.3,51.1S75.9,244.2,97.8,237.9"
		
		var circle1 = {x:0, y:0,
		cvs:document.createElement('canvas')
		}
		
		circle1.cvs.width = 300;
		circle1.cvs.height = 250;

		circle1.ctx = circle1.cvs.getContext('2d');
		circle1.ctx.fillStyle = '#E01A2B'; 			// red
		circle1.ctx.fill(new Path2D(circlePath));
		
		var circle2 = {x:-8,	y:5,
		cvs:document.createElement('canvas')
		}
		circle2.cvs.width = 300;
		circle2.cvs.height = 250;
		circle2.ctx = circle2.cvs.getContext('2d');
		circle2.ctx.fillStyle = '#FFF100';			// yellow
		circle2.ctx.fill(new Path2D(circlePathas));
		
		var circle3 = {x:-3,	y:-5,
		cvs:document.createElement('canvas')
		}
		circle3.cvs.width = 300;
		circle3.cvs.height = 250;
		circle3.ctx = circle3.cvs.getContext('2d');
		circle3.ctx.fillStyle = '#0076B5';			// blue
		circle3.ctx.fill(new Path2D(circlePathaBlue));
		
		var circle4 = {x:5,	y:5,
		cvs:document.createElement('canvas')
		}
		circle4.cvs.width = 300;
		circle4.cvs.height = 250;
		circle4.ctx = circle4.cvs.getContext('2d');
		circle4.ctx.fillStyle = '#EE8129';			// orange
		circle4.ctx.fill(new Path2D(circlePathaOrange));
		
		var circle5 = {x:0,	y:0,
		cvs:document.createElement('canvas')
		}
		circle5.cvs.width = 300;
		circle5.cvs.height = 250;
		circle5.ctx = circle5.cvs.getContext('2d');
		circle5.ctx.fillStyle = '#EB008B';			// ping
		circle5.ctx.fill(new Path2D(circlePathaPink));
		
		var circle6 = {x:0,	y:0,
		cvs:document.createElement('canvas')
		}
		circle6.cvs.width = 300;
		circle6.cvs.height = 250;
		circle6.ctx = circle6.cvs.getContext('2d');
		circle6.ctx.fillStyle = '#EB008B';			// pingGradiant
		circle6.ctx.fill(new Path2D(circlePathaPinkGra));
		
		var img = {x:0, y:0,
		cvs:document.createElement('canvas'),
		}
		
		//var img=document.getElementById("img_0");
 		/*img = new Image();
 		img.src = "project/images/img_0.jpg";
  		img.globalAlpha = 1;*/

		ctx.globalCompositeOperation = 'multiply';
		
		function drawcircles() {
		ctx.clearRect(0,0,300,250);
		ctx.drawImage(circle1.cvs,circle1.x,circle1.y,circle1.cvs.width,circle1.cvs.height);
		ctx.drawImage(circle2.cvs,circle2.x,circle2.y,circle2.cvs.width,circle2.cvs.height);
		ctx.drawImage(circle3.cvs,circle3.x,circle3.y,circle3.cvs.width,circle3.cvs.height);
		ctx.drawImage(circle4.cvs,circle4.x,circle4.y,circle4.cvs.width,circle4.cvs.height);
		ctx.drawImage(circle5.cvs,circle5.x,circle5.y,circle5.cvs.width,circle5.cvs.height);
		ctx.drawImage(circle6.cvs,circle6.x,circle6.y,circle6.cvs.width,circle6.cvs.height);
		//ctx.drawImage(img,0,0);
		ctx.globalAlpha = img.globalAlpha;	
		}
		TweenLite.ticker.addEventListener("tick", drawcircles);
		
		$elm = this.$div.find("#canvas");
		TweenLite.set($elm, {opacity:1,scale:1});
		TweenLite.from(circle1,2,{delay:delay, y:"+=50", x:"-100", ease:Expo.easeOut});
		TweenLite.from(circle2,2,{delay:delay+.2, y:"+=190", x:"100", ease:Expo.easeOut});
		TweenLite.from(circle3,2,{delay:delay+.3, y:"+=280", x:"80", ease:Expo.easeOut});
		TweenLite.from(circle4,2,{delay:delay+.4, y:"+=280", x:"80", ease:Expo.easeOut});
		TweenLite.from(circle5,2,{delay:delay+.5, y:"+=180", x:"80", ease:Expo.easeOut});
		TweenLite.from(circle6,2,{delay:delay+.1, y:"+=100", x:"80", ease:Expo.easeOut});
		//TweenLite.from(img,1,{ globalAlpha:0, ease:Expo.easeOut});
		
		//alert(circlePath);
		//--------------------------------------
		$elm = this.$div.find("#canvas");
		TweenLite.set($elm, {});
		TweenLite.to($elm, 4, {delay:delay, scale:1, ease:Quad.easeInOut});			
		//--------------------------------------
		delay += 0;
		$elm = this.$div.find(".item_0");
		TweenLite.set($elm, {opacity:1});
		TweenLite.from($elm, 3, {delay:delay, x:"50", y:"+=150", opacity:0, ease:Expo.easeOut});	
		//--------------------------------------
		delay += .2;
		$elm = this.$div.find(".text_5");
	    TweenLite.set($elm, {opacity:1});
		TweenLite.from($elm, 2, {delay:delay, opacity:0, scale:1.1, ease:Quad.easeInOut});
		//--------------------------------------
		delay += 1;
		$elm = this.$div.find(".text_6");
	    TweenLite.set($elm, {opacity:1});
		TweenLite.from($elm, 2, {delay:delay, opacity:0, ease:Quad.easeInOut});
		//--------------------------------------		
		delay += .2;
		$elm = this.$div.find(".text_3");
	    TweenLite.set($elm, {opacity:1});
		TweenLite.from($elm, 2, {delay:delay, opacity:0, ease:Quad.easeInOut});
		//--------------------------------------
		delay += .1;
		$elm = this.$div.find(".cta");
		TweenLite.set($elm, {opacity:1});
		TweenLite.from($elm, 2, {delay:delay, opacity:0, ease:Quad.easeInOut});	
		// ------- Macy's Logo --------		
		$elm = this.$div.find(".Macys_svg.black");
		TweenLite.set($elm, {opacity:1});
		//--------------------------------------
		delay += 0.2;
		$elm = this.$div.find(".Macys_svg.black #shell");
		TweenLite.set($elm, {opacity:1, scale:.68, x:183, y:210});
		TweenLite.from($elm,1, {delay:delay, opacity:0, ease:Quad.easeOut});
      },
	  mouseover:function(e) {
	}
});