var Mens_300x250_CKFurnishingsTailored1216 = Project_Base.extend({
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
		/*$elm = this.$div.find(".Macys_svg");
		TweenLite.set($elm, {opacity:1});*/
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
		delay += 0;
		$elm = this.$div.find(".ckuw_0");
		TweenLite.set($elm, {opacity:1});
		TweenLite.from($elm, 1.3, {delay:delay, opacity:0, x:40, ease:Quad.easeOut});
		//--------------------------------------	
		delay += 0.4;
		$elm = this.$div.find(".ckuw_1");
		TweenLite.set($elm, {opacity:1});
		TweenLite.from($elm, 1.3, {delay:delay, opacity:0, x:40, ease:Quad.easeOut});
		//--------------------------------------
		$elm = this.$div.find(".item_0");
	    TweenLite.set($elm, {opacity:1, scale:1});
		TweenLite.from($elm, 2, {delay:delay, opacity:0, ease:Quad.easeInOut});
		//--------------------------------------
		TweenLite.set($elm, {scale:1.1});
		TweenLite.from($elm, 9, {delay:delay,  scale:1, ease:Quad.easeInOut});	
		//--------------------------------------
		delay += .5;
		$elm = this.$div.find(".Macys_svg.black");
		TweenLite.set($elm, {opacity:1});
		//--------------------------------------
		delay += 0.2;
		$elm = this.$div.find(".Macys_svg.black #shell");
		TweenLite.set($elm, {opacity:1, scale:.68, x:15, y:214});
		TweenLite.from($elm,1, {delay:delay, opacity:0, ease:Quad.easeInOut});
		//--------------------------------------
		delay += 2.6;
	   	TweenLite.delayedCall(delay, $.proxy(this.step_1, this));
	  },
	 	//------------------------------------------------------------------------------------- 
	  step_1:function() {
	  	//--------------------------------------
		//Remove 1st Frame
		var delay = .1;
		//--------------------------------------	
		delay += 0;
		$elm = this.$div.find(".item_0");
		TweenLite.to($elm, 1.5, {delay:delay, opacity:0, ease:Quad.easeOut});
		//-------------------------------------
		delay += 0.5;
		$elm = this.$div.find(".item_1");
	    TweenLite.set($elm, {opacity:1, scale:1});
		TweenLite.from($elm, 2, {delay:delay, opacity:0, ease:Quad.easeInOut});
		//--------------------------------------
		delay += 3.4;
	    TweenLite.delayedCall(delay, $.proxy(this.step_2, this));
	  },
	 	//------------------------------------------------------------------------------------- 
	  step_2:function() {
	  	//--------------------------------------
		//Remove 1st Frame
		var delay = .1;
		//--------------------------------------
		$elm = this.$div.find(".item_1");
		TweenLite.to($elm, 1.5, {delay:delay, opacity:0, ease:Quad.easeOut});
		//-------------------------------------
		delay += 0.5;
		$elm = this.$div.find(".item_2");
	    TweenLite.set($elm, {opacity:1, scale:1});
		TweenLite.from($elm, 2, {delay:delay, opacity:0, ease:Quad.easeInOut});
		//--------------------------------------
		delay += 1;
		$elm = this.$div.find(".txt_0");
		TweenLite.set($elm, {opacity:1});
		TweenLite.from($elm, 2, {delay:delay, opacity:0, ease:Quad.easeInOut});
		//--------------------------------------				
		delay += 0.5;
		$elm = this.$div.find(".bottom");
	    TweenLite.set($elm, {opacity:1});
		TweenLite.from($elm, 1, {delay:delay, opacity:0, ease:Quad.easeInOut});
		//--------------------------------------
	  },
	  //-------------------------------------------------------------------------------------
	  mouseover:function(e) {
	}
});