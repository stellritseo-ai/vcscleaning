$(document).ready(function() {
    $(function() {
        $('#mixed-items').mixItUp();
    });

    new WOW().init();
});

$(document).ready(function() {
    // hide #back-top first
    $("#back-top").hide();
    // fade in #back-top
    $(function() {
        $(window).scroll(function() {
            if ($(this).scrollTop() > 100) {
                $('#back-top').fadeIn();
            } else {
                $('#back-top').fadeOut();
            }
        });
        // scroll body to 0px on click
        $('#back-top a').click(function() {
            $('body,html').animate({
                scrollTop: 0
            }, 800);
            return false;
        });
    });
});

$(document).ready(function() {
    $("#banner-slider").owlCarousel({
        navigation: true,
        slideSpeed: 600,
        paginationSpeed: 500,
        singleItem: true,
        autoPlay: true,
        stopOnHover: true,
        navigationText: ["", ""],
        transitionStyle: "fade",
    });

    $("#testimonial-slider").owlCarousel({
        navigation: true,
        slideSpeed: 1400,
        navigationText: ["<i class='fa fa-arrow-left'></i>", "<i class='fa fa-arrow-right'></i>"],
        autoPlay: 5000,
        items: 1,
        itemsDesktop: [1199, 2],
        itemsDesktopSmall: [979, 2],
        stopOnHover: true,
        autoHeight: true,
    });

    $("#gallery-slider").owlCarousel({
        navigation: true,
        slideSpeed: 600,
        navigationText: ["<i class='fa fa-arrow-left'></i>", "<i class='fa fa-arrow-right'></i>"],
        paginationSpeed: 500,
        items: 5,
        autoPlay: true,
        stopOnHover: true,
        transitionStyle: "fade",    
    });
});




$(document).ready(function() {
    $(".fancybox").fancybox();
});


jQuery(document).ready(function() {
    jQuery("#gallery").unitegallery({
        grid_space_between_cols: 5,
        grid_space_between_rows: 5,
        tile_enable_border: false,
        tile_enable_shadow: false,
        grid_padding: 0,
        tile_width: 250,
        tile_height: 200,
        grid_num_rows: 20,
    });
});

jQuery(document).ready(function() {
    jQuery("#gallery1").unitegallery({
        grid_space_between_cols: 5,
        grid_space_between_rows: 5,
        tile_enable_border: false,
        tile_enable_shadow: false,
        grid_padding: 0,
        tile_width: 250,
        tile_height: 200,
        grid_num_rows: 20,
    });
});


jQuery(document).ready(function() {
    jQuery("#gallery2").unitegallery({
        grid_space_between_cols: 5,
        grid_space_between_rows: 5,
        tile_enable_border: false,
        tile_enable_shadow: false,
        grid_padding: 0,
        tile_width: 250,
        tile_height: 200,
        grid_num_rows: 20,
    });
});


jQuery(document).ready(function() {
    jQuery("#gallery3").unitegallery({
        grid_space_between_cols: 5,
        grid_space_between_rows: 5,
        tile_enable_border: false,
        tile_enable_shadow: false,
        grid_padding: 0,
        tile_width: 250,
        tile_height: 200,
        grid_num_rows: 20,
    });
});


jQuery(document).ready(function() {
    jQuery("#gallery4").unitegallery({
        grid_space_between_cols: 5,
        grid_space_between_rows: 5,
        tile_enable_border: false,
        tile_enable_shadow: false,
        grid_padding: 0,
        tile_width: 250,
        tile_height: 200,
        grid_num_rows: 20,
    });
});


// Popup when page load
$(document).ready(function(){       
    $('#myModal').modal('show');
     }); 




// When home page load popup this message
$(function() {
    $("#popModal").modal('show');
});

// Side Bar Menu
$(".menu_icon").click(function() {
    $(".menu_icon").toggleClass("active");
});
$(".menu_icon").click(function() {
    $(".sidebar").toggleClass("active");
});
$(".menu_icon").click(function() {
    $(".mobile_menu").toggleClass("active");
});

// Side Bar Dropdown Menu
jQuery('.accordion .open').children('.accordion_content').slideDown();
jQuery('.accordion_headline').on('click', function() {
    var $this = jQuery(this),
        $li = $this.closest('li'),
        $open = $this.closest('.accordion').find('li.open').not($li);

    //Close open accordions
    $open.children('.accordion_content').slideUp();
    $open.removeClass('open');

    //Open selected accordion
    $li.toggleClass('open');
    $this.next('.accordion_content').slideToggle();
});

// Desktop Dropdown Menu
$(".dropdown_menu_toggle").click(function() {
    $(".dropdown_menus").slideToggle("slow");
});

// Modern Social Media Icon Display
$(".share_icon").mouseover(function() {
    $(".social_icon").addClass("active");
});
$(".share_icon").mouseout(function() {
    $(".social_icon").removeClass("active");
});