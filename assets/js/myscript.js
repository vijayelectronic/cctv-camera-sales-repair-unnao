$(".productImgCarousel").slick({dots:false,prevArrow:'<button class="slick-prev"><i class="fas fa-chevron-left"></i></button>',nextArrow:'<button class="slick-next"><i class="fas fa-chevron-right"></i></button>',speed:700,infinite:false,slidesToShow:1,slidesToScroll:1});




	/*  ---------- ON-SCROLL ANIMATION ------------  */
  var $animation_elements = $('.animateThis');
  var $window = $(window);

  function check_if_in_view() {
    var window_height = $window.height();
    var window_top_position = $window.scrollTop();
    var window_bottom_position = (window_top_position + window_height);
   
    $.each($animation_elements, function() {
      var $element = $(this);
      var element_height = $element.outerHeight();
      var element_top_position = $element.offset().top+100;
      var element_bottom_position = (element_top_position + element_height);
   
      //check to see if this current container is within viewport ---- 
          
      // if ((element_top_position <= window_bottom_position) && (element_bottom_position >= window_top_position))  {

      if ((element_top_position <= window_bottom_position))  {
        $element.addClass('in-view');
      } else {
        $element.removeClass('in-view');
      }
    });
  }

  $window.on('scroll resize', check_if_in_view);
  $window.trigger('scroll');

   
   
   

$(document).ready(function(){
  $(".recommededProducts").slick({slidesToShow:3,slidesToScroll:1, speed:1000,autoplay:true,arrows:true,
dots:!1,
responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        infinite: true,
        arrows:true,
      }
    },
    {
      breakpoint: 800,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
		dots: true,
		arrows:false,
      }
    },
    {
      breakpoint: 550,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
		dots: true,
		arrows:false,
		
      }
    }
  ]
	

});
});


$('.resp-tab-item').click(function(){
	$('.recommededProducts').slick('refresh');
});


$(window).scroll(function() {    
    var scroll = $(window).scrollTop();

     //>=, not <=
   if (scroll >= 200) {
        //clearHeader, not clearheader - caps H
        $(".subMenuContainer.collapse").removeClass("show");
		$(".withSubmenu").attr("aria-expanded","false");
		
    }
});

//$(document).click(function (e) {
  // if (!$(e.target).hasClass('show')) {
   //     $('.subMenuContainer.collapse').removeClass('show');
//		$(".withSubmenu").attr("aria-expanded","false");
 //   }
//});

//$('body').click(function(evt){    
//    if(!$(evt.target).is('.subMenu_level_1 li')) {
 //      $('.subMenuContainer.collapse').removeClass('show');
//		$(".withSubmenu").attr("aria-expanded","false");
 //   }
// });

// $(".content-area").click(function(){
//  $('.subMenuContainer.collapse').removeClass('show');
//		$(".withSubmenu").attr("aria-expanded","false");
// });

// jobs filter
//Filter Recruiters
$('select#sort-recruiters').change(function() {
	var filter = $(this).val();
	filterList(filter);
});

// Recruiters filter function
function filterList(value) {
	var list = $(".recruiter .recruiter-info");
	$(list).hide();
	if (value == "cat-all") {
		$(".recruiter").find("div").each(function (i) {
			$(this).show();
		});
	} else {
		// *=" means that if a data-custom type contains multiple values, it will find them
		$(".recruiter").find("div[data-custom-type*=" + value + "]").each(function (i) {
			$(this).show();
		});
	}
}


//tranning filter 
//Filter Recruiters
$('select#sort-recruiters').change(function() {
	var filter = $(this).val();
	filterList(filter);
});

// Recruiters filter function
function filterList(value) {
	var list = $(".recruiter .recruiter-info");
	$(list).hide();
	if (value == "cat-all") {
		$(".recruiter").find("div").each(function (i) {
			$(this).show();
		});
	} else {
		// *=" means that if a data-custom type contains multiple values, it will find them
		$(".recruiter").find("div[data-custom-type*=" + value + "]").each(function (i) {
			$(this).show();
		});
	}
}


$(document).ready(function() {
  $('.certf li:first-child a').addClass('active');
});





$(document).ready(function() {
  var imgs = $('.prd-thumb .img-responsive');//jQuery class selector
  imgs.each(function(){
    var img = $(this);
    var width = img.width(); //jQuery width method
    var height = img.height(); //jQuery height method
    if(width < height){
       img.addClass('img-portrait');
    }else{
       img.addClass('img-landscape');
    }
  })
});





//tranning filter 
//Filter Recruiters
$('select#sort-tranning').change(function() {
	var filter = $(this).val();
	filterList(filter);
});

// Recruiters filter function
function filterList(value) {
	var list = $(".recruiter .recruiter-info");
	$(list).hide();
	if (value == "cat-all") {
		$(".recruiter").find("div").each(function (i) {
			$(this).show();
		});
	} else {
		// *=" means that if a data-custom type contains multiple values, it will find them
		$(".recruiter").find("div[data-custom-type*=" + value + "]").each(function (i) {
			$(this).show();
		});
	}
}


$(document).ready(function() {
  $('.accdItem:first-child #caContent_1').addClass('show');
});


$(document).ready(function(){
	$(".profile-list").hide();
	  $(".user-porile-li").click(function(){
		$(".profile-list").toggle();
	  });
});



//partners filter
//Filter Recruiters
$('.filtering ul li').click(function() {
	var filter = $(this).val();
	filterList(filter);
});

// Recruiters filter function
function filterList(value) {
	var list = $(".recruiter .recruiter-info");
	$(list).hide();
	if (value == "cat-all") {
		$(".recruiter").find("div").each(function (i) {
			$(this).show();
		});
	} else {
		// *=" means that if a data-custom type contains multiple values, it will find them
		$(".recruiter").find("div[data-custom-type*=" + value + "]").each(function (i) {
			$(this).show();
		});
	}
}





/* Cleaned legacy WooCommerce compare & devtools block listeners for accessibility and error-free runtime */