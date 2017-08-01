$(document).ready(function () {
    $('.btn-cta').each(function (i, obj) {
        if ($(this).data('default-fontcolor') === undefined) {
            //Assign colors to custom button
            $(this).attr('style', 'background-color: ' + btnDefaultBGColor);
            $(this).attr('data-default-fontcolor', btnDefaultFontColor);
            $(this).attr('data-default-bgcolor', btnDefaultBGColor);
            $(this).attr('data-hover-fontcolor', btnHoverFontColor);
            $(this).attr('data-hover-bgcolor', btnHoverBGColor)
            $(this).attr('data-active-fontcolor', btnActiveFontColor);
            $(this).attr('data-active-bgcolor', btnActiveBGColor);
        }
    });
	
    var okvideoOptions = {
        volume: 0,
        loop: true,
        adproof: true,
        onPlay: function () {
            $('.masthead').find('.mask').hide();
        },
        onReady: function () {
            if (isMobile()) {
                $('.masthead').find('.mask').hide();
            }
        }
    }
    $('.masthead').okvideo(okvideoOptions);

    // Scroll to top
    $('.scrollup').click(function () {
        $("html, body").animate({
            scrollTop: 0
        }, 600);
        return false;
    });

    // Slit Slider
    if($('#slit-slider').length){
        var Page = (function() {

            var $navArrows = $( '#nav-arrows' ),
                $nav = $( '#nav-dots > span' ),
                slitslider = $( '#slit-slider' ).slitslider( {
                    autoplay : true,
                    onBeforeChange : function( slide, pos ) {
                        $nav.removeClass( 'nav-dot-current' );
                        $nav.eq( pos ).addClass( 'nav-dot-current' );
                    }
                }),

                init = function() {
                    initEvents();
                },

                initEvents = function() {

                    var mcSlider = document.getElementById('slit-slider');
                    var mc = new Hammer(mcSlider);
                    mc.on("swipeleft", function(ev) {
                        slitslider.next();
                        return false;
                    });

                    mc.on("swiperight", function(ev) {
                        slitslider.previous();
                        return false;
                    });

                    // add navigation events
                    $navArrows.children( ':last' ).on( 'click', function() {
                        slitslider.next();
                        return false;
                    } );

                    $navArrows.children( ':first' ).on( 'click', function() {
                        slitslider.previous();
                        return false;
                    } );

                    $nav.each( function( i ) {
                        $( this ).on( 'click', function( event ) {
                            var $dot = $( this );

                            if( !slitslider.isActive() ) {
                                $nav.removeClass( 'nav-dot-current' );
                                $dot.addClass( 'nav-dot-current' );
                            }

                            slitslider.jump( i + 1 );
                            return false;
                        } );
                    } );
                };

                return { init : init };
        })();

        Page.init();
    }

    // Slick Slider
    $('.sw-slider').slick({
        infinite: false,
        slidesToShow: 5,
        slidesToScroll: 1,
        responsive: [
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 3
                }
            },
            {
                breakpoint: 479,
                settings: {
                    slidesToShow: 2
                }
            }
        ]
    });

    $('.section-slider').slick({
        infinite: false,
        slidesToShow: 3,
        slidesToScroll: 1,
        responsive: [
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 2
                }
            },
            {
                breakpoint: 420,
                settings: {
                    slidesToShow: 1
                }
            }
        ]
    });

    $('.sw-hashtags').slick({
        infinite: false,
        slidesToShow: 5,
        slidesToScroll: 1,
        swipe: false,
        variableWidth: true,
        responsive: [
            {
                breakpoint: 768,
                settings: {
                    swipe: true,
                    slidesToShow: 3,
                    speed: 100
                }
            },
            {
                breakpoint: 480,
                settings: {
                    swipe: true,
                    slidesToShow: 2,
                    speed: 100
                }
            }
        ]
    });

    $('.sw-hashtags').on('beforeChange', function (event, slick, currentSlide, nextSlide) {
        if (!isMobile()) {
            var totalItem = $('.hashtag-filter').length;
            var lastActiveIndex = 0;
            $('.sw-hashtags').find('.slick-active').each(function () {
                if ($(this).data('slick-index') > lastActiveIndex) {
                    lastActiveIndex = $(this).data('slick-index');
                }
            });

            if (currentSlide > nextSlide) { // move to previous item
                $('.sw-hashtags .slick-next').attr('disabled', false);
            } else { // move to next item
                if (totalItem <= lastActiveIndex + 2) {
                    $('.sw-hashtags .slick-next').attr('disabled', true);
                }
            }
        }
    });

    // Section toggle
    $('.section-toggle').on('click', function () {
        var target = $(this).data('target');
        if (!$(this).hasClass('open')) {
            $(this).addClass('open');
        } else {
            $(this).removeClass('open');
        }

        $('#' + target).slideToggle();
        // Reset poistion of slick slider (due to display: none)
        if ($('.sw-slider').length) {
            $('.sw-slider').get(0).slick.setPosition();
        }

        if ($('.section-slider').length) {
            $('.section-slider').get(0).slick.setPosition();
        }
    });

    // Navigation
    $('.collapse').on('show.bs.collapse hide.bs.collapse', function (e) {
        e.preventDefault();
    });

    $('[data-toggle="collapse"]').on('click', function (e) {
        e.preventDefault();
        $($(this).data('target')).toggleClass('in');
    });

    $('.collapse').on('show.bs.collapse', function (e) {
        $('.navbar-toggle').removeClass('open');
    }).on('hide.bs.collapse', function () {
        $('.navbar-toggle').addClass('open');
    });

    $('nav ul.nav-links>li>a, .dropdown-link').on('click', function(){
        var bgColor = $(this).data('active-bgcolor');
        var opacity = 0.75;
        var fontSize = 14;

        if(isMobile()){
            bgColor = $(this).data('hover-bgcolor');
            opacity = 1;
            fontSize = 16;
        }

        var fontColor = $(this).data('fontcolor');
        $(this).attr('style', 'font-size:' + fontSize + ' px;opacity:' + opacity + ';color: ' + fontColor + ';background-color:' + bgColor);
        $(this).siblings('.dropdown-menu').find('li.arrow>a>span').css('border-top-color', bgColor).css('opacity', opacity);
    }).on('mouseenter', function () {
        var bgColor = $(this).data('hover-bgcolor');
        var fontColor = $(this).data('fontcolor');
        $(this).attr('style', 'color: ' + fontColor + ';background-color:' + bgColor);
        $(this).parents('.dropdown-menu').siblings('.dropdown-toggle').css('background-color', bgColor).css('font-size', '13px').css('color', fontColor).css('opacity', '1');
        $(this).parents('.dropdown').find('.dropdown-menu>li.arrow>a>span').css('border-top-color', bgColor).css('opacity', '1');
    }).on('mouseleave', function () {
        if (!$(this).parent().hasClass('active') && !$(this).parent().hasClass('open')) {
            $(this).removeAttr('style');
        }
    });

    $('.nav-dropdown-toggle').on('hide.bs.dropdown', function () {
        if(!$(this).parents('.dropdown').hasClass('active')){
            $(this).removeAttr('style');
        }
    });

    $('.dropdown-toggle').on('click', function(e){
        if(isMobile()){
            e.preventDefault();
            var elements = $('nav ul.nav-links>li.dropdown').not($(this).parents('.dropdown'));
            elements.removeClass('open');
            elements.not($('nav ul.nav-links>li.dropdown.active')).find('.dropdown-toggle').removeAttr('style');
            $(this).parents('.dropdown').toggleClass('open');

            if(!$(this).parents('.dropdown').hasClass('active') && !$(this).parents('.dropdown').hasClass('open')){
                $(this).removeAttr('style');
            }
        }
    });

    $('.dropdown-toggle > .sublink').on('click', function(e){
       if(isMobile()){
            var href = $(this).parent().attr('href');
            location.href = href;
        }
    });

    // Landing Tiles
    var tileLength = $('.landing-tile').length;
    var minTile = 4;

    if ($('.landing-tile').length) {
        minTile = Math.floor($(window).width() / $('.landing-tile').outerWidth(true));
    }

    var landingTilesOptions = {
        infinite: false,
        slidesToShow: minTile,
        slidesToScroll: 1,
        swipe: false,
        swipeToSlide: false,
        arrows: false,
        responsive: [
            {
                breakpoint: 1025,
                settings: {
                    slidesToShow: 3,
                    swipe: false,
                    swipeToSlide: false,
                    speed: 100
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    swipe: false,
                    swipeToSlide: false,
                    speed: 100
                }
            }
        ]
    };

    var landingTiles = '';
    if ($('.landing-tiles-wrapper').length) {
        landingTiles = $('.landing-tiles-wrapper').html();
    }

    if (isMobile()) {
        minTile = 2;
    }

    if (tileLength > minTile) {

        $('.landing-tiles').slick(landingTilesOptions);

        if (!isMobile()) {
            var mouseX = 0;
            $(document).on('mousemove', '.landing-tiles-wrapper', function (e) {
                if (!isMobile()) {
                    var slickTrack = $('.slick-track');
                    var slickItemWidth = $('.landing-tile').outerWidth(true);
                    var threshold = Math.abs((slickItemWidth * $('.landing-tile').length) - $(window).width());

                    var x = e.pageX - this.offsetLeft;

                    if (x < 0 || x < (slickItemWidth / 3)) {
                        x = 0;
                    }

                    if (x > threshold) {
                        x = threshold;
                    }

                    slickTrack.css('left', -Math.abs(x));
                }
            }).on('mouseout', '.landing-tiles-wrapper', function () {
                //$('.slick-track').css('left', 0);
            });
        }
    }

    if (!isMobile()) {
        $('.landing-tile').hover(function () {
            if (!isMobile()) {
                var offsetTop = $(this).offset().top;
                var itemHeight = $(this).outerHeight(true);
                var stickyFooterHeight = $('.sticky-footer').innerHeight();
                var marginTop = $(window).height() - offsetTop - itemHeight - stickyFooterHeight;

                $(this).stop().animate({
                    marginTop: -Math.abs(marginTop),
                }, 200);
            }
        }, function () {
            if (!isMobile()) {
                $(this).stop().animate({
                    marginTop: '0px',
                }, 200);
            }
        });
    }

    var landingTileDescHeight = 0;
    $('.landing-tile .desc').each(function () {
        if ($(this).outerHeight() > landingTileDescHeight) {
            landingTileDescHeight = $(this).outerHeight();
        }
    });
    $('.landing-tiles .desc').css('min-height', landingTileDescHeight);

    var landingTileTitleHeight = 0;
    $('.landing-tile .title').each(function () {
        if ($(this).outerHeight() > landingTileTitleHeight) {
            landingTileTitleHeight = $(this).outerHeight();
        }
    });
    $('.landing-tiles .title').css('min-height', landingTileTitleHeight);

    $(document).on("click", ".page-anchors a", function () {
        $('.page-anchors').find('a').removeClass('active');
        $(this).addClass('active');
    });

    if ($('.section-wrapper').length && !isMobile()) {
        $('.section-wrapper').each(function eachElement() {
            var $this = $(this);
            var positionTop = $this.position().top;
            var height = $this.height();

            $this.scrollspy({
                buffer: 100,
                min: positionTop,
                max: positionTop + height,
                onEnter: function onEnter(element) {
                    $('.page-anchors').find('a').removeClass('active');
                    $('.page-anchors').find('a[data-anchor=' + element.id + ']').addClass('active');
                },
                onLeave: function onLeave(element) {
                    $('.page-anchors').find('a[data-anchor=' + element.id + ']').removeClass('active');
                },
                onTick: function(element){
                    var maxScroll = $(document.body)[0].scrollHeight - $(window).height();
                    var scrollTop = $(window).scrollTop();

                    $('.page-anchors').find('a').removeClass('active');

                    if (scrollTop >= maxScroll) {
                        $('.page-anchors').find('li:last-child a').addClass('active');
                    }else{
                        $('.page-anchors').find('a[data-anchor=' + element.id + ']').addClass('active');
                    }
                }
            });
        });
    }

    // Masthead button
    $(document).on('click', '.btn-cta, .button', function(){
        var bgColor = $(this).data('active-bgcolor');
        var fontColor = $(this).data('active-fontcolor');
        $(this).attr('style', 'opacity:0.75;color: ' + fontColor + ';background-color:' + bgColor);
    }).on('mouseenter', '.btn-cta, .button', function () {
        var bgColor = $(this).data('hover-bgcolor');
        var fontColor = $(this).data('hover-fontcolor');
        $(this).attr('style', 'color: ' + fontColor + ';background-color:' + bgColor);
    }).on('mouseleave', '.btn-cta, .button', function () {
        var bgColor = $(this).data('default-bgcolor');
        var fontColor = $(this).data('default-fontcolor');
        $(this).attr('style', 'color: ' + fontColor + ';background-color:' + bgColor);
    });

    // Anchor Bar
    $(window).on('scroll', function () {
        var scrollHeight = $(document).scrollTop();

        if ($(this).scrollTop() > 100) {
            $('.scrollup').fadeIn();
        } else {
            $('.scrollup').fadeOut();
        }

        if (!isMobile()) {
            if(!$('nav').visible(true)){
                $('.sticky-footer').addClass('show-logo');

                if ($('iframe').visible(true)) {
                    $('iframe').css('margin-bottom', '80px');
                }
            }else{
                $('.sticky-footer').removeClass('show-logo');

                if ($('iframe').visible(true)) {
                    $('iframe').css('margin-bottom', '0px');
                }
            }

            if (!$('.page-anchors').visible(true) && scrollHeight > 300) {
                if (!$('.page-anchors.dock').length) {
                    $('.page-anchors').clone().addClass('dock').appendTo('body');
                }
            } else {
                $('.page-anchors.dock').remove();
            }
        }
    });

    // Vertical centered modals
    // you can give custom class like this // var modalVerticalCenterClass = ".modal.modal-vcenter";
    var modalVerticalCenterClass = ".modal";

    $(modalVerticalCenterClass).on('show.bs.modal', function (e) {
        centerModals($(this));
    });

    // Social Wall
    $('.hashtag-filter').each(function () {
        var bgColor = $(this).data('hover-bgcolor');
        var fontColor = $(this).data('hover-fontcolor');

        if ($(this).parent().hasClass('active')) {
            $(this).attr('style', 'color: ' + fontColor + ';background-color:' + bgColor);
        }
    });

    $('.hashtag-filter').on('mouseenter', function () {
        var bgColor = $(this).data('hover-bgcolor');
        var fontColor = $(this).data('hover-fontcolor');
        $(this).attr('style', 'color: ' + fontColor + ';background-color:' + bgColor);
    }).on('mouseleave', function () {
        if (!$(this).parent().hasClass('active')) {
            $(this).removeAttr('style');
        }else{
            var bgColor = $(this).data('hover-bgcolor');
            var fontColor = $(this).data('hover-fontcolor');
            $(this).attr('style', 'font-size:13px;opacity:1;color: ' + fontColor + ';background-color:' + bgColor);
        }
    });

    if ($('.isotope').length) {
        var $container = $('.isotope').isotope({
            itemSelector: '.feed-item',
            layoutMode: 'masonry'
        });

        // bind filter button click
        $('#hashtag-filters').on('click', 'a', function (e) {
            e.preventDefault();

            if ($(this).parent().hasClass('active'))
                var isAlreadyActive = true;

            // Set active class for filter
            $('#hashtag-filters').find('li').removeClass('active');
            $('#hashtag-filters').find('.hashtag-filter').removeAttr('style');

            $(this).parent().addClass('active');

            var bgColor = $(this).data('active-bgcolor');
            var fontColor = $(this).data('active-fontcolor');
            $(this).attr('style', 'font-size:14px;opacity:0.75;color: ' + fontColor + ';background-color:' + bgColor);

            // Retrieve feed from CMS
            var url = '/social-wall/LoadMore?hashtag=' + $(this).html();

            if ($(this).html().toLowerCase() === 'all')
                url += '&hashtagids=' + $(this).data('hashtagids');

            if (!isAlreadyActive)
            {
                $.ajax({
                    url: url.replace('#', ''),
                    type: 'GET',
                    cache: false,
                    beforeSend: function () {
                        $('.sw-feeds-wrapper').html('<div class="ajax-loader"></div>');
                        $container.infinitescroll('destroy');
                    },
                    success: function (result) {
                        $('.sw-feeds-wrapper').html($(result).html());

                        $container = $('.isotope').isotope({
                            itemSelector: '.feed-item',
                            layoutMode: 'masonry'
                        });

                        initinfinitescroll();
                    }
                });
            }

            return false;
        });

        $(document).on("click", ".feed-item .hashtag", function (e) {
            if (!$(this).hasClass('open')) {
                $(this).addClass('open');
            } else {
                $(this).removeClass('open');
            }

            $(this).siblings('.hidden-content').slideToggle(function () {
                $container.isotope('layout');
            });
        });

        function initinfinitescroll() {
            $container.infinitescroll({
                navSelector: '.next-feed-wrapper',    // selector for the paged navigation
                nextSelector: '.next-feed-wrapper a',  // selector for the NEXT link (to page 2)
                itemSelector: '.feed-item',     // selector for all items you'll retrieve
                bufferPx: 300,
                loading: {
                    finishedMsg: '',
                    msgText: '',
                    selector: '.isotope',
                    img: '../img/ajax-loader.gif'
                }
            },
                // call Isotope as a callback
                function (newElements) {
                    $container.isotope('appended', $(newElements));

                    // Re-layout isotope once images are loaded
                    $container.imagesLoaded(function () {
                        $container.isotope('layout');
                    });

                    unpublishSocialWallFeed();
                }
            );
        }

        initinfinitescroll();

        $(document).on("click", ".sw-video-link", function (e) {
            var videoUrl = $(this).data('video-url');
            $(this).hide();
            $(this).siblings('.video').remove();

            if (/youtube/.test(videoUrl)) {
                $(this).after('<div class="video"><iframe width="100%" height="100%" src="' + videoUrl + '" frameborder="0" allowfullscreen></iframe></div>');
            } else {
                $(this).after('<div class="video"><video width="100%" height="175" autoplay controls><source src="' + videoUrl + '" type="video/mp4"></video></div>');
            }

            $container.isotope('layout');
        });
    }

    // Heritage
    var heritageTimelineOptions = {
        category:        [1973, 1983, 1985, 1991, 1994, 1998, 2001, 2002, 2003, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2015],
        nuberOfSegments: [12,   12,   12,   12,   12,   12,   12,   12,   12,   12,   12,   12,   12,   12,   12,   12,   12,   12,   12],
        itemMargin: 50,
        itemOpenClass: '.item_open',
        yearsOn: true,
        scrollSpeed: 300,
        startItem: 'first',
        closeText: 'x',
        ajaxFailMessage: 'This ajax fail is made on purpose. You can add your own message here, just remember to escape single quotes if you\'re using them.'
    };

    if ($('.heritage-timeline').length) {
        $('.heritage-timeline').timeline(heritageTimelineOptions);

        $('.heritage-timeline .text').readmore({
            collapsedHeight: 105,
            moreLink: '<a href="#" class="h-read-more">Read more</a>',
            lessLink: '<a href="#" class="h-close">Close</a>'
        });
    }
	
	// Start of yearly events
	if($('#timeline').length){
		$().timelinr({
			arrowKeys: 'true',
			containerDiv: '#timeline',
			datesDiv: '#years',
			issuesDiv: '#yearly-events'
		})
	}
	
	$('#yearly-events li').on('click', function () {
        var target = this.id;
        
		$("a[href='#" + target + "']:first").trigger('click');
		
		showEventDetail('#' + target);
    });
	
	$('#years li').on('click', function () {
        var target = $(this).attr('href');
		
		showEventDetail(target);
    });
	
	$('#next, #previous').on('click', function () {
        showEventDetail($('#years li a[class="selected"]').attr('href'));
    });
	// End of yearly events

    // Contact
    $('.cf-anchor').on('click', function () {
        var target = $(this).data('target');
        $('.cf-anchor').parent().removeClass('active');
        $(this).parent().addClass('active');

        $('.form-wrapper').removeAttr('style');
        if (!$('#' + target).hasClass('open')) {
            $('.form-wrapper').removeClass('open');
            $('#' + target).addClass('open');
            $('.tab-toggle').removeClass('open');
            $(".tab-toggle[data-target='" + target + "']").addClass('open');
        }
    });

    // Tab toggle
    $('.tab-toggle').on('click', function () {
        var target = $(this).data('target');
        if (!$(this).hasClass('open')) {
            $('.tab-toggle').removeClass('open');
            $('.form-wrapper').slideUp(0);
            $('.cf-anchor').parent().removeClass('active');
            $(".cf-anchor[data-target='" + target + "']").parent().addClass('active');
            $(this).addClass('open');
        } else {
            $(this).removeClass('open');
        }

        $('#' + target).slideToggle();
    });

    // Sticky Footer
    $('.footer-toggle').on('click', function () {
        var footerHeight = $('footer').innerHeight();
        var stickyFooterHeight = $('.sticky-footer').innerHeight();
        var bottom = stickyFooterHeight - footerHeight;

        if (!$('footer').hasClass('open')) {
            $('footer').addClass('open');
            bottom = 0;
        } else {
            $('footer').removeClass('open');
        }

        $('footer').animate({
            'bottom': bottom
        });
    });

    var wowSliderOptions = {
        effect: "kenburns",
        prev: "",
        next: "",
        duration: 20 * 100,
        delay: 20 * 100,
        width: 1420,
        height: 743,
        autoPlay: true,
        autoPlayVideo: false,
        playPause: false,
        stopOnHover: false,
        loop: false,
        bullets: 0,
        caption: true,
        captionEffect: "parallax",
        controls: false,
        controlsThumb: false,
        responsive: 2,
        fullScreen: false,
        gestures: 0,
        onBeforeStep: 0,
        images: 0
    };

    var windowWidth = $(window).width(), windowHeight = $(window).height();
    var wsImages = "<div class='ws_images'><ul>" + $('.ws_images ul').html() + "</ul></div>";

    $(window).on('load', function () {

        if ($(".ws_effect").length) {
            $('.ws_images').html(wsImages);
        }

        if ($("#masthead-slider").length) {
            $("#masthead-slider").wowSlider(wowSliderOptions).removeClass('invisible');
        }

        if (isMobile()) {
            // Sticky Footer
            $('footer').css('bottom', 0);
        } else {
            // Sticky Footer
            $('footer').css('bottom', $('.sticky-footer').innerHeight() - $('footer').innerHeight());
        }
    });

    $(window).on('resize', function () {
        if ($(window).width() != windowWidth) {

            // Masthead
            $('.masthead').okvideo(okvideoOptions);

            // Remove and re-add images to wow slider
            if ($(".ws_effect").length) {
                $('#masthead-slider').html(wsImages);
            }

            if ($("#masthead-slider").length) {
                $("#masthead-slider").wowSlider(wowSliderOptions).removeClass('invisible');
            }

            if ($('.cf-anchor').length) {
                if (!isMobile()) {
                    $('.form-wrapper').removeClass('open');
                    $('.cf-anchor').each(function () {
                        var target = $(this).data('target');
                        if ($(this).parent().hasClass('active')) {
                            $('#' + target).removeAttr('style').addClass('open');
                        }
                    });
                }
            }

            // Landing Tiles
            if (landingTiles != '') {

                if ($('.landing-tiles').hasClass('slick-initialized')) {
                    $('.landing-tiles').slick('unslick');
                }

                $('.landing-tiles-wrapper').html(landingTiles);

                tileLength = $('.landing-tile').length;
                minTile = 4;

                if ($('.landing-tile').length) {
                    minTile = Math.floor($(window).width() / $('.landing-tile').outerWidth(true));
                }

                if (isMobile()) {
                    minTile = 2;
                }

                if (tileLength > minTile) {
                    $('.landing-tiles').slick(landingTilesOptions);
                }
            }

            if (isMobile()) {
                setLandingTilesHeight();
            } else {
                if (tileLength > minTile) {
                    mouseX = 0;
                    $(document).on('mousemove', '.landing-tiles-wrapper', function (e) {
                        if (!isMobile()) {
                            var slickTrack = $('.slick-track');
                            var slickItemWidth = $('.landing-tile').outerWidth(true);
                            var threshold = Math.abs((slickItemWidth * $('.landing-tile').length) - $(window).width());

                            var x = e.pageX - this.offsetLeft;

                            if (x < 0 || x < (slickItemWidth / 3)) {
                                x = 0;
                            }

                            if (x > threshold) {
                                x = threshold;
                            }

                            slickTrack.css('left', -Math.abs(x));
                        }
                    }).on('mouseout', '.landing-tiles-wrapper', function () {
                        //$('.slick-track').css('left', 0);
                    });
                }
                $('.landing-tile').hover(function () {
                    if (!isMobile()) {
                        var offsetTop = $(this).offset().top;
                        var itemHeight = $(this).outerHeight(true);
                        var stickyFooterHeight = $('.sticky-footer').innerHeight();
                        var marginTop = $(window).height() - offsetTop - itemHeight - stickyFooterHeight;

                        $(this).stop().animate({
                            marginTop: -Math.abs(marginTop),
                        }, 200);
                    }
                }, function () {
                    if (!isMobile()) {
                        $(this).stop().animate({
                            marginTop: '0px',
                        }, 200);
                    }
                });
            }

            // Section Wrapper
            if ($('.section-wrapper').length) {
                if (!isMobile()) {
                    $('.section-wrapper').show();
                }
            }

            windowWidth = $(window).width();
        }

        if (isMobile()) {
            // Sticky Footer
            $('footer').css('bottom', 0);
        } else {
            // Sticky Footer
            $('footer').css('bottom', $('.sticky-footer').innerHeight() - $('footer').innerHeight());
        }
    });
});

function isMobile() {
    if (navigator.userAgent.match(/iPad|iPhone|Android|BlackBerry|webOS|Mobile/i) || $(window).width() <= 1024) {
        return true;
    } else {
        return false;
    }
}
function centerModals($element) {
    var $modals;
    if ($element.length) {
        $modals = $element;
    } else {
        $modals = $(modalVerticalCenterClass + ':visible');
    }
    $modals.each(function (i) {
        var $clone = $(this).clone().css('display', 'block').appendTo('body');
        var whitespca = Math.round(($clone.width() - $clone.find('.modal-content').width()) / 2);

        var top = Math.round(($clone.height() - $clone.find('.modal-content').height()) / 2);
        top = top > 0 ? top : 0;
        $clone.remove();
        $(this).find('.modal-content').css("margin-top", top);
        if (whitespca > 0)
            $(this).find('.modal-heroes').css("margin-left", whitespca);
    });
}
function setLandingTilesHeight() {
    var landingTileDescHeight = 0;
    $('.landing-tile .desc').each(function () {
        if ($(this).outerHeight() > landingTileDescHeight) {
            landingTileDescHeight = $(this).outerHeight();
        }
    });
    $('.landing-tiles .desc').css('min-height', landingTileDescHeight);

    var landingTileTitleHeight = 0;
    $('.landing-tile .title').each(function () {
        if ($(this).outerHeight() > landingTileTitleHeight) {
            landingTileTitleHeight = $(this).outerHeight();
        }
    });
    $('.landing-tiles .title').css('min-height', landingTileTitleHeight);
}

function showEventDetail(i) {
	var description = $(i).data('description');
	var imageurl = $(i).data('imageurl');
	
	$('#event-image').attr('src', imageurl);
	$('#event-description').html(description);
}

/* slider timeline */
$.fn.applyTimelineCarousel = function(options) {
    var element = this;
    var settings = $.extend({}, options);

    function reheight_slide_nav() {
        var windowidth = $(window).width();
        var prevwidth = $(element).attr('slick-window-width');

        if (!prevwidth || prevwidth != windowidth) {
            $(element).attr({
                'slick-window-width': windowidth,
            });

            var navheightmax = 0;
            $(element).find('.slide-nav .point-content').each(function(nx, nav) {

                $(nav).css({
                    'height': "",
                });
                var navheight = $(nav).outerHeight();
                if (navheight > navheightmax) {
                    navheightmax = navheight;
                }
            });

            $(element).find('.slide-nav .point-content').each(function(nx, nav) {
                $(nav).css({
                    'height': navheightmax + "px",
                });
            });
        }
    }

    $(element).find('.slider-nav').on("init.reheightSlideNav", function() {
        setTimeout(function() {
            reheight_slide_nav();
            check_override_last_slide();
        }, 99);
    });

    function check_override_last_slide (nextSlide)
    {
        if (nextSlide == undefined) { nextSlide = 1; }
        var navslides = $(element).find ('.slide-nav').length;
        var navarrownext = $(element).find ('.slick-arrow.slick-next');
        if (nextSlide < navslides - 1)
        {
            $(navarrownext).addClass ("override");
        }
        else
        {
            $(navarrownext).removeClass ("override");
        }
    }

    $(element).find('.slider-nav').on("beforeChange.checkIfLastSlide", function(event, slick, currentSlide, nextSlide) {
        check_override_last_slide (nextSlide);
    });

    $(window).on("resize.reheightSlideNav", function() {
        setTimeout(function() {
            reheight_slide_nav();
        }, 99);
    });

    $(element).find('.slider-content').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        infinite: false,
        asNavFor: '.slider-nav'
    });

    $(element).find('.slider-nav').slick({
        slidesToScroll: 1,
        asNavFor: '.slider-content',
        focusOnSelect: true,
        slidesToShow: 5,
        infinite: false,
        draggable: false,
        swipeToSlide: false,
        responsive: [{
                breakpoint: 992,
                settings: {
                    slidesToShow: 3
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 2
                }
            }
        ]
    });
};

$(document).on("ready", function() {
    $('.slider-timeline').applyTimelineCarousel();
});
