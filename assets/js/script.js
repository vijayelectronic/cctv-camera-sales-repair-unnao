if($(window).width()>991.98) {
$(document).on('click', function (e) {
if( $(e.target).closest(".subMenu_level_1 > li > a").length > 0 ) {
return false;
};
$('.subMenuContainer.collapse').collapse('hide');
});
};


$('.menuBtn').on('click', function(){
    $('.navWrapper').fadeToggle();
    $('.menuBtn').toggleClass('menuOpen');
    $('.searchTrigger').toggleClass('removepointerevent');
});

$('.searchTrigger').on('click', function() {
    $('.search-overlay').slideToggle();
    $('.primaryMenu li, .menuBtn').toggleClass('removepointerevent');
});



$(".home-banner").slick({
        dots:true,prevArrow:true,nextArrow: true,autoplay:true,autoplaySpeed:5000,speed:700,infinite:true,slidesToShow:1,slidesToScroll:1,
        nextArrow: '<div class="slick-custom-arrow slick-custom-arrow-right"><i class="fa fa-angle-right"></i></div>',
        prevArrow: '<div class="slick-custom-arrow slick-custom-arrow-left"><i class="fa fa-angle-left"></i></div>',
        responsive: [
            {breakpoint: 1024, settings: {slidesToShow:1,slidesToScroll:1,infinite:true,dots:true}},
            {breakpoint: 600, settings: {slidesToShow:1,slidesToScroll:1}},
            {breakpoint: 480, settings: {slidesToShow:1,slidesToScroll:1}}
        ]

    });
    
    $(".mobile-home-banner").slick({
        dots: false,prevArrow: false,nextArrow: false,autoplay:true,autoplaySpeed:5000,speed:700,infinite: true,slidesToShow: 1,slidesToScroll: 1,
        responsive: [
            {breakpoint: 1024,settings: {slidesToShow: 1,slidesToScroll: 1,infinite: true,dots: true}},
            {breakpoint: 600,settings: {slidesToShow: 1,slidesToScroll: 1}},
            {breakpoint: 480,settings: {slidesToShow: 1,slidesToScroll: 1}}
        ]

    });
    
    $(".work-together-slider").slick({
        dots: true,prevArrow: true,nextArrow: true,autoplay:true,autoplaySpeed:3000,speed:1000,infinite: true,slidesToShow: 3,slidesToScroll: 1,
        nextArrow: '<div class="slick-custom-arrow slick-custom-arrow-right"><i class="fa fa-angle-right"></i></div>',
        prevArrow: '<div class="slick-custom-arrow slick-custom-arrow-left"><i class="fa fa-angle-left"></i></div>',
        responsive: [
            {breakpoint: 1024,settings: {slidesToShow: 2,slidesToScroll: 1,infinite: true,dots: true}},
            {breakpoint: 600,settings: {slidesToShow: 2,slidesToScroll: 1}},
            {breakpoint: 480,settings: {slidesToShow: 1,slidesToScroll: 1}}
        ]
    });
    
    $(".prama-life-slider").slick({
        dots: true,prevArrow: true,nextArrow: true,autoplay:true,autoplaySpeed: 1000,infinite: true,slidesToShow: 3,slidesToScroll: 1,
        nextArrow: '<div class="slick-custom-arrow slick-custom-arrow-right"><i class="fa fa-angle-right"></i></div>',
        prevArrow: '<div class="slick-custom-arrow slick-custom-arrow-left"><i class="fa fa-angle-left"></i></div>',
        responsive: [
            {breakpoint: 1024,settings: {slidesToShow: 2,slidesToScroll: 1,infinite: true,dots: true}},
            {breakpoint: 600,settings: {slidesToShow: 2,slidesToScroll: 1}},
            {breakpoint: 480,settings: {slidesToShow: 1,slidesToScroll: 1}}
        ]
    });
    
    $(".timeline-slider").slick({
        dots: true,prevArrow: true,nextArrow: true,autoplay:true,autoplaySpeed: 1000,infinite: true,slidesToShow: 6,slidesToScroll: 1,
        nextArrow: '<div class="slick-custom-arrow slick-custom-arrow-right"><i class="fa fa-angle-right"></i></div>',
        prevArrow: '<div class="slick-custom-arrow slick-custom-arrow-left"><i class="fa fa-angle-left"></i></div>',
        responsive: [
            {breakpoint: 1024,settings: {slidesToShow: 3,slidesToScroll: 1,infinite: true,dots: true}},
            {breakpoint: 600,settings: {slidesToShow: 2,slidesToScroll: 1}},
            {breakpoint: 480,settings: {slidesToShow: 2,slidesToScroll: 1}}
        ]
    });
    $(".home-portfolio-slider").slick({
        dots: false,prevArrow: true,nextArrow: true,autoplay:true,autoplaySpeed: 1000,infinite: true,slidesToShow: 5,slidesToScroll: 1,
        nextArrow: '<div class="slick-custom-arrow slick-custom-arrow-right"><i class="fa fa-angle-right"></i></div>',
        prevArrow: '<div class="slick-custom-arrow slick-custom-arrow-left"><i class="fa fa-angle-left"></i></div>',
        responsive: [
            {breakpoint: 1024,settings: {slidesToShow: 2,slidesToScroll: 1,infinite: true,dots: true}},
            {breakpoint: 600,settings: {slidesToShow: 1,slidesToScroll: 1}},
            {breakpoint: 480,settings: {slidesToShow: 1,slidesToScroll: 1}}
        ]
    });
    


var btn = $('#back-to-top');

$(window).scroll(function() {
  if ($(window).scrollTop() > 300) {
    btn.addClass('show');
  } else {
    btn.removeClass('show');
  }
});

btn.on('click', function(e) {
  e.preventDefault();
  $('html, body').animate({scrollTop:0}, '300');
});



// Define a self-invoking function to create a private scope
var techSpecs = (function ($) {
    var techSpecs = {};

    techSpecs.initSpecScroll = function () {
        var $techSpecsAccordion = $(".specsAccordionWrapper");
        $techSpecsAccordion.each(function () {
            var $techSpecsTitles = $(this).find('.specsItemsTitle');
            var $techSpecsDescList = $(this).find('.specsItemDescription');
            var $techSpecsDescListWrapper = $(this).find('.specsItemsDescriptionWrap');

            $techSpecsTitles.bind('click', function (e) {
                e.preventDefault();

                var targetIndex = $(this).index();
                var totalScrollHeight = 0;
                for (var i = 0; i < targetIndex; i++) {
                    totalScrollHeight += $($techSpecsDescList[i]).outerHeight();
                }

                // Remove the active class from all list items
                $techSpecsTitles.removeClass('active');

                // Add the active class to the clicked list item
                $(this).addClass('active');

                $techSpecsDescListWrapper.stop().animate({
                    scrollTop: totalScrollHeight
                }, 300);
                return false;
            });

            $techSpecsDescListWrapper.scroll(function () {
                var scrollDistance = $(this).scrollTop;

                // Assign active class to nav links while scrolling
                $techSpecsDescList.each(function (i) {
                    var listItem = $(this);
                    totalScrollHeight += listItem.outerHeight();
                    if (scrollDistance <= (totalScrollHeight - listItem.height() / 2)) {
                        // Remove active class from all list items
                        $techSpecsTitles.removeClass('active');

                        // Add active class to the corresponding list item
                        var target = listItem.attr('data-target');
                        $techSpecsTitles.filter('[data-target="' + target + '"]').addClass('active');
                        return false;
                    }
                });
            }).scroll();
        });
    };

    techSpecs.init = function () {
        $(document).ready(function () {
            techSpecs.initSpecScroll();
        });
    };

    return techSpecs;
}($));

techSpecs.init();

$('.sidListWrap').on('shown.bs.collapse', function () {
    $('html,body').animate({
        scrollTop: $(this).closest('.specsItemDescription').offset().top - 80
    });
});





$('#horizontalTab').easyResponsiveTabs({
    type: 'default', //Types: default, vertical, accordion           
    width: 'auto', //auto or any width like 600px
    fit: true,   // 100% fit in a container
    closed: 'accordion', // Start closed if in accordion view
    activate: function(event) { // Callback function if tab is switched
    var $tab = $(this);
    var $info = $('#tabInfo');
    var $name = $('span', $info);
    $name.text($tab.text());
    $info.show();
    $('.evolution_banner').slick('unslick').slick(
    {
      dots: false,
      autoplay:true,
      arrows:false,
      infinite: false,
      speed: 300,
      slidesToShow: 1,
      slidesToScroll: 1,
      responsive: [
        {
          breakpoint: 1024,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
            infinite: true,
            dots: true
          }
        },
        {
          breakpoint: 600,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1
          }
        },
        {
          breakpoint: 480,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1
          }
        }

      ]
    }
    );
    }
    });
    
    
    
    $('.attachment-woocommerce_thumbnail').each(function(){
    if($(this).height() > $(this).width())
    {
        $(this).addClass('portrait-prd-img');
    }
});



$(function() {
  $('.nav-item a').click(function() {

    // Check for active
    $('.nav-tabs li a').removeClass('active');
    $(this).addClass('active');
    
    let currentTab = $(this).attr('href');
    $('.tab-content .tab-pane').hide();
    $(currentTab).show();

    return false;
  });
});



/*  ---------- add by vrushali ------------  */
$(".pronav").click(function(){
    $("#pma_1").addClass("show");
  });
  
  $(".pronavv").click(function(){
    $("#pma_2").addClass("show");
  });
  
/*  ---------- end by vrushali  ------------  */


$("#ProNav").click(function(){
    $("#productNavig li .level-1-cat").attr("aria-expanded","false");
    $("#productNavig li .subMenu_level_2").removeClass("show");
    $("#productNavig li:nth-child(2) .level-1-cat").attr("aria-expanded","true");
    $("#productNavig li:nth-child(2) .subMenu_level_2").addClass("show");
  });



$(".prd-subcat").hover(function () {
     $(this).find('.subCat_img').toggleClass("hide");
 });
 

/* enywhere click on screen submenu hide */
//$(document).click(function(event){
//        if (!$(event.target).children().hasClass('show')) {
//            $(".subMenuContainer").removeClass("show");
            //$(".withSubmenu").attr("aria-expanded","false");
//        }
//   });

 //$(body).click(function(){
//   $('.subMenuContainer').slideUp();
// })
 
  //$('.withSubmenu').click(function(e){
//   alert('hi');
//   e.stopPropagation();
     
 //})