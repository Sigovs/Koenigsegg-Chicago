var $bannerSlider;
var stickyFooter;

var $=jQuery;

;(function(){
	
	/*
	 * hide title tooltips on mouse over
	 */
	$( document ).ready(function(){
		var cachedTitle = '';
		$( 'a[title]' ).on( 'mouseenter', function(){
			var $this = $( this );
			cachedTitle = $this.attr( 'title' );
			$this.removeAttr( 'title' );
		}).on( 'mouseleave', function(){
			var $this = $( this );
			if( cachedTitle ) {
				$this.attr( 'title', cachedTitle );
			}
		});
		$("#makeAppoitment:not(.mkLink)").click(function(e){
			e.preventDefault();
			 $('html, body').animate({
					scrollTop: ($($.attr(this, 'href')).offset().top-40)
			}, 500);
		});
	});
	$(window).load(function(){
		$(".homeWrap .section .slider").slick( {
			fade: false,
			autoplay: false,
			autoplaySpeed: 5000,
			speed: 1500,
			arrows: true,
			dots: false,
			pauseOnHover: false,
			pauseOnDotsHover: true,
		});
		$(".homeGallery .gallery").slick({
			fade: false,
			autoplay: false,
			autoplaySpeed: 5000,
			speed: 1500,
			arrows: true,
			dots: false,
			pauseOnHover: false,
			pauseOnDotsHover: true,
			slidesToShow: 4,
			slidesToScroll: 1,
			responsive: [
			{
			  breakpoint: 991,
			  settings: {
				slidesToShow: 3,
				slidesToScroll: 1,
				arrows: true,
				dots: false,
			  }
			},
			{
			  breakpoint: 767,
			  settings: {
				slidesToShow: 2,
				slidesToScroll: 1,
				arrows: false,
				dots: false,
			  }
			},
			{
			  breakpoint: 600,
			  settings: {
				slidesToShow: 1,
				slidesToScroll: 1,
				arrows: false,
				dots: false,
			  }
			}
			]
		});
	});
	$(document).ready(function(){
		//matchHeight
		$( '.homeWrap .match' ).matchHeight();
		$( '.prefoot .match' ).matchHeight();
		/*
		 * main navigation hamburger menu
		 */
		
		$(".menuicBox").click(function(e){
			e.preventDefault();
			var $this = $( this );
			var wasActive = $( 'header .menuicBox' ).hasClass( 'active' );
			if( wasActive ){
				$( 'header .menuBox' ).slideUp( 'slow', function(){
					$( 'header .menuicBox' ).removeClass( 'active' );
				});
			} else {
				$( 'header .menuBox' ).slideDown( 'slow', function(){
					$( 'header .menuicBox' ).addClass( 'active' );
				});
			}
		});
		
		/*
		$(".menuicBox").click(function(){
			$( 'header .menu_ic' ).click();
		});
		
		$( 'header .menu_ic' ).on( 'click', function( e ){
			if($("#newNavy").length)
				{
					e.stopPropagation();
					$("#newNavy").slideToggle();
					$( 'header .menu_ic' ).toggleClass("active");
				 	return 0;
				}
			e.preventDefault();
			var $this = $( this );
			var wasActive = $( 'header .menu_ic' ).hasClass( 'active' );
			if( wasActive ){
				$( 'header .menuBox' ).slideUp( 'slow', function(){
					$( 'header .menu_ic' ).removeClass( 'active' );
				});
			} else {
				$( 'header .menuBox' ).slideDown( 'slow', function(){
					$( 'header .menu_ic' ).addClass( 'active' );
				});
			}
		});
		*/
		//$(document).mouseup(function(e){
		//	var container = $(".menuBox");
		//	// if the target of the click isn't the container nor a descendant of the container
		//	if (!container.is(e.target) && container.has(e.target).length === 0){
		//			$("header .menu-item-has-children>.sub-menu").slideUp("slow");
		//			$("header .menu-item-has-children>a").removeClass("active");
		//	}
		//});
		/*
		$("header .menu-item-has-children>a[href='#']").click(function(e){
			e.preventDefault();			
			if($(this).hasClass("active")){
				$(this).removeClass("active").next("ul").slideUp("slow");
			}else{
				if(!$(this).parents(".sub-menu").length){
					$("header .menu-item-has-children>.sub-menu").slideUp("slow");
					$("header .menu-item-has-children>a").removeClass("active");
				}
				$(this).addClass("active").next("ul").slideDown("slow");
			}			
		});
		*/
		if($(window).width()<1200){
			$( 'header .menuBox > ul > li.menu-item-has-children > a' ).on( 'click', function( e ){
				e.preventDefault();
				var $this = $( this );
				var wasActive = $this.hasClass( 'active' );
				if( wasActive ) {
					$this.removeClass( 'active' );
					$this.parent().find( '.sub-menu' ).slideUp( 'slow', function(){
						$( this ).removeClass( 'active' );
					});
				} else {
					$( 'header .menuBox > ul > li.menu-item-has-children > a' ).removeClass( 'active' );
					$( 'header .menuBox > ul > li.menu-item-has-children .sub-menu' ).slideUp( 'slow', function(){
						$( this ).removeClass( 'active' );
					});
					$this.addClass( 'active' );
					$this.parent().find( '.sub-menu' ).slideDown( 'slow', function(){
						$( this ).addClass( 'active' );
					});
				}
			});
		}else{
			$("header .menu-item-has-children>a[href='#']").click(function(e){
				e.preventDefault();
			});
		}
	});
	/* 
	 * main banner slider 
	 */
	$bannerSlider = $( 'banner .slider' );
	$bannerSlider.on( 'init', function(event, slick){
		//$( 'banner .slider .slide' ).matchHeight();
		//$( 'banner .slider .slide .matchy' ).matchHeight();
		$( 'banner .slider .slide[data-slick-index="0"]' ).addClass( 'slide-done' );
		/*
		$( 'banner .slider .slide' ).each( function(){
			var $this = $( this );
			var title = $this.attr( 'data-title' );
			var $dot = $( 'banner ul.slick-dots li:nth-child(' + ( $this.index() + 1 ) + ')' );
			var $span = $( '<span/>' ).text( title );
			$dot.addClass( 'clearfix' ).append( $span );
		});
		*/
	});
	$bannerSlider.on('beforeChange', function(event, slick, currentSlide, nextSlide){
		$( 'banner .slider .slide' ).removeClass( 'slide-done' );
		$( 'section.banner-buttons .type' ).removeClass( 'active' );
		$( 'section.banner-buttons .type[data-index="' + nextSlide + '"]' ).addClass( 'active' );
	});
	$bannerSlider.on('afterChange', function(event, slick, currentSlide, nextSlide){
		$( 'banner .slider .slide[data-slick-index="' + currentSlide + '"]' ).addClass( 'slide-done' );
	});
	$( document ).ready( function(){
		$("#main_banner .slider").slick( {
			fade: true,
			autoplay: true,
			autoplaySpeed: 5000,
			speed: 1500,
			arrows: false,
			dots: true,
			pauseOnHover: false,
			pauseOnDotsHover: true,
		});
		
		$("banner .slider .item .searchBox input").on("focusin", function(e){
			$("#main_banner .slider").slick('slickPause');
		}).on("focusout", function(e){
			$("#main_banner .slider").slick('slickPlay');
		});
	
	
	if($(window).width()>991){
		
		if($( '#videobg' ).length){
			$("#main_banner .slider").slick('slickPause');
			var $video1 = $( '#videobg' );
			$video1[ 0 ].play();
			$video1.bind( 'ended', function( ) {			
				$("#main_banner .slider").slick('slickPlay');
				$("#main_banner .slider").slick('slickNext');
				if($(".menuicBox").hasClass("notMob") && !$(".menuicBox").hasClass("active")){
					$(".menuicBox").trigger("click");
				}				
				$video1[ 0 ].play();
			});
		}else{
			setTimeout(function(){
				if($(".menuicBox").hasClass("notMob") && !$(".menuicBox").hasClass("active")){
					$(".menuicBox").trigger("click");
				}	
			},4000);
		}
	}	
	});
	/*
	 * models
	 */
	$( '.models-section .listing-holder .arrows .arrow ' ).on( 'click', function( e ){
		var $this = $( this );
		var step = -1;
		if( $this.hasClass( 'arrow-right' ) ) {
			step = 1;
		}
		var $list = $( '.models-section .listing-holder .listing' );
		$list.animate( {
			scrollLeft: $list.scrollLeft() + ( $( '.models-section .listing-holder .listing .item' ).outerWidth() * 2 ) * step,
			duration: 1000,
			easing: 'linear'
		});
	});
	
	/* 
	 * matched height 
	 */
	$( document ).ready( function(){
		$( '.models-section .matchy' ).matchHeight();
		$( '.actions-section .action .matchy' ).matchHeight();
		$( '.directions-section .matchy' ).matchHeight();
		$( '.about-section .rate .matchy' ).matchHeight();
		$( '#footer .randomCars .featBox .fet_car .detail .frame' ).matchHeight();
		$( '#footer .randomCars .featBox .fet_car .wrap' ).matchHeight();
	});
	
	/*
	 * stop propagation
	 */
	$( 'body' ).on( 'click', '.stopprop', function( e ){
		e.stopPropagation();
	});
	
	/*
	 * jingle
	 */
	//$(function(){
	//	var audio = new Audio( 'template/audio/Shingle Springs Honda 60s Donut (c) 2016 The Jingle Lab.mp3' );
	//	if( $( 'body' ).hasClass( 'home' ) ) {
	//		if( getCookie( "jingle" ) != "1" ) {
	//			audio.play();
	//			setCookie( "jingle", 1, 1 );
	//		}
	//	}
	//	$( '.jingle-play' ).on( 'click', function(){
	//		audio.play();
	//	});
	//	$( '.jingle-pause' ).on( 'click', function(){
	//		audio.pause();
	//	});
	//});
	
	/* 
	 * fancybox
	 */
	$( document ).ready( function(){
		//$( '.fancybox' ).fancybox();
	});
	
	/* 
	 * sticky footer 
	 */
	stickyFooter = function(){
		var page = {
			height: $( '#header' ).height() + $( '#page' ).height()
		}
		var footer = {
			height: $( '#footer' ).height()
		}
		if( $( window ).height() > page.height + footer.height ) {
			$( '#footer' ).addClass( 'sticky-footer' );
		} else {
			$( '#footer' ).removeClass( 'sticky-footer' );
		}
	}
	$( window ).load(function() {
		stickyFooter();
	}).resize(function(){
		stickyFooter();
	});
	
	/*
	 * datepicker
	 */
	Date.parseDate = function( input, format ){
		// you code for convert string to date object
		// simplest variant - use native Date.parse, not given format parametr
		return Date.parse(input);
	};
	Date.prototype.dateFormat = function( format ){
		var d = this;
		var date = (d.getUTCMonth()+1) + '/' + (d.getUTCDate()) + '/' + (d.getUTCFullYear());
		return date;
	};
	$( document ).ready( function(){
		var d = new Date();
		var date = (d.getUTCMonth()+1) + '/' + (d.getUTCDate()) + '/' + (d.getUTCFullYear());
		jQuery( '.datepicker' ).datetimepicker({
			//value: date,
			mark: false,
			timepicker: false,
			format: 'm/d/Y',
			formatDate: 'm/d/Y',
			inline: false,
			startDate: new Date()
		});
	});
	
	/*
	 * cookies
	 */
	function setCookie(cname, cvalue, exdays) {
	    var d = new Date();
	    d.setTime(d.getTime() + (exdays*24*60*60*1000));
	    var expires = "expires="+d.toUTCString();
	    document.cookie = cname + "=" + cvalue + "; " + expires;
	}
	function getCookie(cname) {
	    var name = cname + "=";
	    var ca = document.cookie.split(';');
	    for(var i=0; i<ca.length; i++) {
	        var c = ca[i];
	        while (c.charAt(0)==' ') c = c.substring(1);
	        if (c.indexOf(name) == 0) return c.substring(name.length,c.length);
	    }
	    return "";
	}
	
	/* 
	 * misc js goes here:
	 */
	 
	$(document).ready(function(){
		
		/*$(".randomCars .featBox").slick( {
			fade: false,
			autoplay: false,
			autoplaySpeed: 5000,
			speed: 1500,
			arrows: false,
			dots: false,
			slidesToShow: 4,
			slidesToScroll: 4,
			pauseOnHover: false,
			pauseOnDotsHover: true,
			customPaging : function(slider, i){				
				return '<button><div></div></button>';
			},
			responsive: [
			{
			  breakpoint: 1400,
			  settings: {
				slidesToShow: 4,
				slidesToScroll: 1,
				arrows: false,
				dots: false,
			  }
			},
			{
			  breakpoint: 1199,
			  settings: {
				slidesToShow: 3,
				slidesToScroll: 1,
				arrows: false,
				dots: false,
			  }
			},
			{
			  breakpoint: 991,
			  settings: {
				slidesToShow: 2,
				slidesToScroll: 1,
				arrows: false,
				dots: false,
			  }
			},
			{
			  breakpoint: 767,
			  settings: {
				slidesToShow: 1,
				slidesToScroll: 1,
				arrows: false,
				dots: false,
			  }
			}
			]
		});	*/	
		
		$('.testimonialsBox .testyBox .testyslider').slick({
			fade: false,
			autoplay: true,
			arrows: false,
			dots: false,
			slidesToShow: 1,
			slidesToScroll: 1,
		});
	});
	
	//Animation
	if($(window).width()>991){
		$( document ).ready(function(){
			$('div.animationTriger').css('opacity', 0);
		});
		$(window).load(function(){
			$('div.animationTriger').waypoint(function(direction){
				$(this.element).css('opacity', 1);
				var $effect = $(this.element).attr("data-aeffect");

					$(this.element).addClass($effect);

			},{ offset: '65%'});
		});
	}	
})();

$( document ).ready(function(){
	"use strict";
	$(".modelList .element .titleBox, .frame").click(function(){
		if($(this).parent().hasClass("active")){
			$(this).parent().removeClass("active");
		}else{
			$(".modelList .element").removeClass("active");
			$(this).parent().addClass("active");
		}
	});
});