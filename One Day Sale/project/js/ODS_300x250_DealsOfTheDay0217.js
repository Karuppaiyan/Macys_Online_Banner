var ODS_300x250_DealsOfTheDay0217 = Project_Base.extend({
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

	  	$elm = this.$div;
		TweenLite.set($elm, { borderTopColor:"#bbbbbb", borderRightColor:"#bbbbbb", borderBottomColor:"#bbbbbb", borderLeftColor:"#bbbbbb"});
	
		$elm = this.$div.find(".bg");
		TweenLite.set($elm, {opacity:1});
		
		$elm = this.$div.find(".Macys_svg #shell path:nth-child(1)");
		TweenLite.set($elm, {opacity:1, fill: 0xffffff});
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
		var delay = .1;
    	var state = 0;
		var dur = dur;
		var $elm;
		//--------------------------------------
		$elm = this.$div.find(".text_1a");
		TweenLite.set($elm, {opacity:1, scale:1});
		TweenLite.from($elm, 1.5, {delay:delay,  scale:5, x:"800", y:"-50", ease:Expo.easeOut});
		//--------------------------------------
		$elm = this.$div.find(".text_1b");
		TweenLite.set($elm, {opacity:1});
		TweenLite.from($elm, 1.5, {delay:delay,  scale:5, y:"150", x:"-800", y:"190", ease:Expo.easeOut});
		//--------------------------------------		
		delay += 0.5;	
		$elm = this.$div.find(".top_bar");
		TweenLite.set($elm, {opacity:1 });
		TweenLite.from($elm, 1.5, {delay:delay,  y:"-40", ease:Expo.easeOut});
		//--------------------------------------
		delay += 0.2;	
		$elm = this.$div.find(".text_1c");
		TweenLite.set($elm, {opacity:1});
		TweenLite.from($elm, 1.5, {delay:delay, opacity:0,  ease:Quad.easeInOut});			
	    // ------- Macy's Logo --------		
		$elm = this.$div.find(".Macys_svg.white");
		TweenLite.set($elm, {opacity:1});
		//--------------------------------------
		delay += 0.2;
		$elm = this.$div.find(".Macys_svg.white #shell");
		TweenLite.set($elm, {opacity:1, scale:.76, x:93, y:211});
		TweenLite.from($elm,1, {delay:delay, opacity:0, ease:Quad.easeOut});
		//--------------------------------------
		delay += 2;
	    TweenLite.delayedCall(delay, $.proxy(this.step_1, this));	  
	  },
	 	//------------------------------------------------------------------------------------- 
	  step_1:function() {
	  	//--------------------------------------
		//Remove 1st Frame
		var delay = .1;
		//--------------------------------------
		$elm = this.$div.find(".top_bar");
		TweenLite.set($elm, {opacity:1, scale:1});
		TweenLite.to($elm, 1, {delay:delay,  x:"-300", ease:Quad.easeInOut});
		//--------------------------------------
		$elm = this.$div.find(".text_1a");
		TweenLite.set($elm, {delay:delay});
		TweenLite.to($elm, 1, {delay:delay,  x:"-300", ease:Quad.easeInOut});
		//--------------------------------------
		$elm = this.$div.find(".text_1b");
		TweenLite.set($elm, {delay:delay});
		TweenLite.to($elm, 1, {delay:delay,  x:"-300", ease:Quad.easeInOut});
		//--------------------------------------
		$elm = this.$div.find(".text_1c");
		TweenLite.set($elm, {delay:delay});
		TweenLite.to($elm, 1, {delay:delay,  x:"-300", ease:Quad.easeInOut});
		//--------------------------------------
		$elm = this.$div.find(".bg");
		TweenLite.set($elm, {delay:delay});
		TweenLite.to($elm, 1, {delay:delay,  x:"-300", ease:Quad.easeInOut});
		//--------------------------------------	
		$elm = this.$div.find(".Macys_svg.white #shell");
		TweenLite.set($elm, {delay:delay});
		TweenLite.to($elm, 1, {delay:delay, x:"-220", ease:Quad.easeInOut});
		//--------------------------------------
		$elm = this.$div.find(".white_bg");
	    TweenLite.set($elm, {opacity:1, scale:1});
		//--------------------------------------
		$elm = this.$div.find(".item_1");
	    TweenLite.set($elm, {opacity:1, scale:1});
		TweenLite.from($elm, 1, {delay:delay,  ease:Quad.easeInOut});
		//--------------------------------------
		$elm = this.$div.find(".txt_0");
		TweenLite.set($elm, {opacity:1});
		//--------------------------------------
		TweenLite.set($elm, {scale:1.1});
		TweenLite.from($elm, 9, {delay:delay, transformOrigin:"center center", scale:1, ease:Quad.easeInOut});	
		//--------------------------------------
		delay += 1;	
		$elm = this.$div.find(".lockup_3");
		TweenLite.set($elm, {opacity:1, scale:1, transform:"perspective(200px)", transformOrigin: "50% 50%"});
		TweenLite.from($elm, 2, {delay:delay, opacity:0, scale:.1, transform:"perspective(200px)rotateY(180deg)", ease:Back.easeOut});				
	    // ------- Macy's Logo --------	
		delay += 3;
		TweenLite.delayedCall(delay, $.proxy(this.step_2, this));
	  },
	 	//------------------------------------------------------------------------------------- 
	  step_2:function() {
	  	//--------------------------------------
		//Remove 1st Frame
		var delay = .1;
		//--------------------------------------	
		$elm = this.$div.find(".txt_0");
		TweenLite.to($elm, 1, {delay:delay, x:"-301",  ease:Quad.easeInOut});
		//--------------------------------------	
		$elm = this.$div.find(".item_1");
		TweenLite.to($elm, 1, {delay:delay, x:"-300",  ease:Quad.easeInOut});
		//--------------------------------------
		$elm = this.$div.find(".item_2");
	    TweenLite.set($elm, {opacity:1, scale:1});
		TweenLite.from($elm, 1, {delay:delay, x:"300", ease:Quad.easeInOut});			
		//--------------------------------------		
		$elm = this.$div.find(".txt_1");
		TweenLite.set($elm, { opacity:1});
		TweenLite.from($elm, 1, {delay:delay, x:"300", ease:Quad.easeInOut});
	    //--------------------------------------	
		delay += 3;
		TweenLite.delayedCall(delay, $.proxy(this.step_3, this));
	  },
	 	//------------------------------------------------------------------------------------- 
	  step_3:function() {
		//--------------------------------------
		$elm = this.$div.find(".item_1");
		TweenLite.to($elm, 1, {delay:delay, x:"-300", ease:Expo.easeOut});
	  	//--------------------------------------
		$elm = this.$div.find(".lockup_3");
		TweenLite.to($elm, .2, {delay:delay, opacity:0,  ease:Quad.easeInOut});		
		//--------------------------------------
		//Remove 1st Frame
		var delay = .1;
		$elm = this.$div.find(".header");
		TweenEngine.set($elm, {opacity:1, x:-300});
		TweenEngine.set($elm, {transformOrigin:"50% 0", transformPerspective:500, transformStyle:"preserve-3d"});
		TweenEngine.from($elm, 1.3, {delay:delay, rotationX:90, ease:Elastic.easeOut});		
		//--------------------------------------		
		$elm = this.$div.find(".top_bar");
		TweenLite.set($elm, {opacity:1, x:"0" });
		TweenLite.from($elm, 1, {delay:delay,  x:"300", ease:Quad.easeInOut});
		//--------------------------------------		
		$elm = this.$div.find(".bg");
		TweenLite.set($elm, {opacity:1, x:"0" });
		TweenLite.from($elm, 1, {delay:delay,  x:"300", ease:Quad.easeInOut});
		//--------------------------------------	
		$elm = this.$div.find(".Macys_svg.white");
		TweenLite.set($elm, {opacity:1});
		//--------------------------------------
		$elm = this.$div.find(".Macys_svg.white #shell");
		TweenLite.set($elm, {opacity:1, scale:.76, x:9, y:211});
		TweenLite.from($elm,1, {delay:delay, x:"300", ease:Quad.easeInOut});
		//--------------------------------------
		delay += 0;
		$elm = this.$div.find(".bottom");
		TweenLite.set($elm, {opacity:1});
		TweenLite.from($elm, 1, {delay:delay, x:"300",  ease:Quad.easeInOut});		
		//--------------------------------------
		delay += .5;
		$elm = this.$div.find(".text_1a");
		TweenLite.set($elm, {opacity:1, scale:1, x:"2"});
		TweenLite.from($elm, 1.5, {delay:delay,  scale:5, x:"800", y:"-50", ease:Expo.easeOut});
		//--------------------------------------
		$elm = this.$div.find(".text_1b");
		TweenLite.set($elm, {opacity:1, x:"2"});
		TweenLite.from($elm, 1.5, {delay:delay,  scale:5, y:"150", x:"-900", y:"190", ease:Expo.easeOut});
		//--------------------------------------
		delay += 0.2;	
		$elm = this.$div.find(".text_1c");
		TweenLite.set($elm, {opacity:1, x:"1"});
		TweenLite.from($elm, 1.5, {delay:delay, opacity:0,  ease:Quad.easeInOut});	
		//--------------------------------------		
		delay += 0.3;	
		$elm = this.$div.find(".text_2");
		TweenLite.set($elm, {opacity:1, x:"2"});
		TweenLite.from($elm, 1.5, {delay:delay, opacity:0,  ease:Quad.easeInOut});	
	    //--------------------------------------	
	  },
	 	//-------------------------------------------------------------------------------------
	  mouseover:function(e) {
	}
});