var COSM_300x250_BeautySceneV20316 = Project_Base.extend({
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
		 
		$elm = this.$div.find(".item_0");
		TweenLite.set($elm, {opacity:1});
	
		$elm = this.$div.find(".Macys_svg.black");
		TweenLite.set($elm, {opacity:0});
		
		$elm = this.$div.find(".Macys_svg.white");
		TweenLite.set($elm, {opacity:1});

		$elm = this.$div.find(".COSM_1007_0_svg");
		TweenLite.set($elm, {opacity:1});
		
		$elm = this.$div.find(".COSM_1007_0_svg #text_0 > g");
		TweenLite.set($elm, {opacity:1, scale:1, x:0, y:0});
		
		$elm = this.$div.find(".COSM_1007_0_svg #text_0 #shape");
		TweenLite.set($elm, {x:0, y:0, opacity:0});		

		$elm = this.$div.find(".COSM_1007_0_svg #text_0 #beauty");
		TweenLite.set($elm, {x:0, y:0, opacity:0});

		$elm = this.$div.find(".COSM_1007_0_svg #text_0 #scene");
		TweenLite.set($elm, {x:400, y:100, opacity:0});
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
		var dur = dur;
		var $elm;
		// animation init //
		$elm = this.$div.find(".Macys_svg.white");
		TweenLite.set($elm, {scale:.80, x:-25, y:185});
		//--------------------------------------
		$elm = this.$div.find(".Macys_svg.white .star");
		TweenLite.set($elm, {opacity:0});
		TweenLite.to($elm,2, {delay:delay, opacity:1, fill:"#FFFFFF", ease:Expo.easeInOut});
		$elm = this.$div.find(".Macys_svg.white .macys");
		TweenLite.set($elm, {opacity:0});
		TweenLite.to($elm,2, {delay:delay, opacity:1, fill:"#FFFFFF", ease:Expo.easeInOut});
		//--------------------------------------
		delay += .5;
		$elm = this.$div.find(".COSM_1007_0_svg #text_0 #shape");
		TweenLite.set($elm, {x:-150, y:0, opacity:0});
		TweenLite.to($elm, .5, {delay:delay, x:0, opacity:1, ease:Quad.easeOut});
		//--------------------------------------
		delay += .2;
		$elm = this.$div.find(".text_0");
		TweenLite.set($elm, {delay:delay, opacity:0});
		TweenLite.to($elm, 1, {delay:delay, opacity:1, ease:Quad.easeInOut});
		//--------------------------------------
		delay += .2;
		$elm = this.$div.find(".COSM_1007_0_svg #text_0 #beauty");
		TweenLite.set($elm, {x:-150, y:0, opacity:0});
		TweenLite.to($elm, 1, {delay:delay, x:0, opacity:1, ease:Quad.easeOut});
		//--------------------------------------
		delay += .2;
		$elm = this.$div.find(".COSM_1007_0_svg #text_0 #scene");
		TweenLite.set($elm, {x:-150, y:0, opacity:0});
		TweenLite.to($elm, 1, {delay:delay, x:0, opacity:1, ease:Quad.easeOut});
		//--------------------------------------
		delay += 0.5;
		$elm = this.$div.find(".text_1");
		TweenLite.set($elm, {delay:delay, opacity:0});
		TweenLite.to($elm, 1, {delay:delay, opacity:1, ease:Quad.easeInOut});
		//--------------------------------------
		delay += 2.5;
		TweenLite.delayedCall(delay, $.proxy(this.step_1, this));
	  	
	  	},
	 	//------------------------------------------------------------------------------------- 
	  	step_1:function() {
		//--------------------------------------
		//Init var
		var delay = .1;
		//fade frame one
		delay += 0.2;
		$elm = this.$div.find(".text_0");
		TweenLite.to($elm, .7, {delay:delay, opacity:0, ease:Quad.easeInOut});
		//--------------------------------------
		$elm = this.$div.find(".text_1");
		TweenLite.to($elm, .7, {delay:delay, opacity:0, ease:Quad.easeInOut});
		//--------------------------------------
		delay += 0.5;
		$elm = this.$div.find(".COSM_1007_0_svg #text_0 > g");
		TweenLite.to($elm, .7, {delay:delay, opacity:0, x:-300, ease:Quad.easeInOut});
		//--------------------------------------
		$elm = this.$div.find(".Macys_svg.white");
		TweenLite.to($elm, .7, {delay:delay, opacity:0, ease:Quad.easeInOut});
		//--------------------------------------
		$elm = this.$div.find(".item_0");
		TweenLite.to($elm, .7, {delay:delay, opacity:0, ease:Quad.easeInOut});
		//--------------------------------------
		$elm = this.$div.find(".item_1");
		TweenLite.set($elm, {opacity:1});
		TweenLite.from($elm, 3, {delay:delay, opacity:0, scale:1.3,  ease:Expo.easeOut});
		//--------------------------------------
		delay += .5;
		$elm = this.$div.find(".Macys_svg.black .star");
		TweenLite.set($elm, {opacity:1, fill:"#e21a2c"});
		//--------------------------------------
		$elm = this.$div.find(".Macys_svg.black");
		TweenLite.set($elm, {scale:.80, x:-25, y:185, opacity:0});
		TweenLite.to($elm, 1, {delay:delay, opacity:1, ease:Quad.easeInOut});
		//--------------------------------------
		delay += 0.5;
		$elm = this.$div.find(".text_2");
		TweenLite.set($elm, {delay:delay, opacity:0});
		TweenLite.to($elm, 1, {delay:delay, opacity:1, ease:Quad.easeInOut});
		//--------------------------------------
		delay += 2;
		TweenLite.delayedCall(delay, $.proxy(this.step_2, this));
		
	  	},
	 	//------------------------------------------------------------------------------------- 
	  	step_2:function() {
		//--------------------------------------
		//Init var
		var delay = .1;
		$elm = this.$div.find(".text_2");
		TweenLite.to($elm, .7, {delay:delay, opacity:0, ease:Quad.easeInOut});
		
		$elm = this.$div.find(".item_1");
		TweenLite.to($elm, .7, {delay:delay, opacity:0, ease:Quad.easeInOut});
		//--------------------------------------
		delay += 0.2;
		$elm = this.$div.find(".item_2");
		TweenLite.set($elm, {opacity:1});
		TweenLite.from($elm, 3, {delay:delay, opacity:0, scale:1.3,  ease:Expo.easeOut});
		//--------------------------------------
		delay += 0.5;
		$elm = this.$div.find(".text_3");
		TweenLite.set($elm, {delay:delay, opacity:0});
		TweenLite.to($elm, 1, {delay:delay, opacity:1, ease:Quad.easeInOut});
		//--------------------------------------
		delay += 2;
		TweenLite.delayedCall(delay, $.proxy(this.step_3, this));
		
		},
		//------------------------------------------------------------------------------------- 
	  	step_3:function() {
		//--------------------------------------
		var delay = .1;
		$elm = this.$div.find(".text_3");
		TweenLite.to($elm, .7, {delay:delay, opacity:0, ease:Quad.easeInOut});
		//--------------------------------------
		$elm = this.$div.find(".Macys_svg.black");
		TweenLite.to($elm, .7, {delay:delay, opacity:0, ease:Quad.easeInOut});
		
		$elm = this.$div.find(".item_2");
		TweenLite.to($elm, .7, {delay:delay, opacity:0, ease:Quad.easeInOut});
		//--------------------------------------
		delay += .3;
		$elm = this.$div.find(".item_3");
		TweenLite.set($elm, {opacity:1});
		TweenLite.from($elm, 3, {delay:delay, opacity:0, scale:1.3,  ease:Expo.easeOut});
		//--------------------------------------
		$elm = this.$div.find(".Macys_svg.white");
		TweenLite.set($elm, {scale:.80, x:-25, y:185, opacity:1});
		//--------------------------------------
		$elm = this.$div.find(".Macys_svg.white .star");
		TweenLite.set($elm, {opacity:0});
		TweenLite.to($elm,2, {delay:delay, opacity:1, fill:"#FFFFFF", ease:Expo.easeInOut});
		//--------------------------------------
		$elm = this.$div.find(".Macys_svg.white .macys");
		TweenLite.set($elm, {opacity:0});
		TweenLite.to($elm,2, {delay:delay, opacity:1, fill:"#FFFFFF", ease:Expo.easeInOut});
		//--------------------------------------
		$elm = this.$div.find(".COSM_1007_0_svg #text_0 > g");
		TweenLite.set($elm, {x:0, y:0, opacity:0});
		TweenLite.to($elm, .7, {delay:delay, opacity:1, x:0, ease:Quad.easeInOut});
		//--------------------------------------
		delay += 1;
		$elm = this.$div.find(".COSM_1007_0_svg #text_0 #shape");
		TweenLite.set($elm, {x:-150, y:0, opacity:0});
		TweenLite.to($elm, 0.5, {delay:delay, x:0, opacity:1, ease:Quad.easeOut});
		//--------------------------------------
		delay += .5;
		$elm = this.$div.find(".text_0");
		TweenLite.set($elm, {delay:delay, opacity:0});
		TweenLite.to($elm, 1, {delay:delay, opacity:1, ease:Quad.easeInOut});
		//--------------------------------------
		delay += .5;
		$elm = this.$div.find(".COSM_1007_0_svg #text_0 #beauty");
		TweenLite.set($elm, {x:-150, y:0, opacity:0});
		TweenLite.to($elm, 1, {delay:delay, x:0, opacity:1, ease:Quad.easeOut});
		//--------------------------------------
		delay += .2;
		$elm = this.$div.find(".COSM_1007_0_svg #text_0 #scene");
		TweenLite.set($elm, {x:-150, y:0, opacity:0});
		TweenLite.to($elm, 1, {delay:delay, x:0, opacity:1, ease:Quad.easeOut});
		//--------------------------------------
		delay += 0.5;
		$elm = this.$div.find(".text_4");
		TweenLite.set($elm, {delay:delay, opacity:0});
		TweenLite.to($elm, 1, {delay:delay, opacity:1, ease:Quad.easeInOut});
		//--------------------------------------
		$elm = this.$div.find(".cta");
		TweenLite.set($elm, {scale:.8,x:50, y:-2, opacity:0});
		TweenLite.to($elm, 2, {delay:delay, opacity:1, x:-2,ease:Expo.easeInOut});
		
	  },
	  //-------------------------------------------------------------------------------------
		mouseover:function(e) {
	}
});