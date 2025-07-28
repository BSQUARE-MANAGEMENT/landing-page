// Open Sub Menu
$('.drp_btn').click(function(){
  $(this).siblings('.sub_menu').slideToggle();
})

// Preloader JS

function preloader_fade() {
  $("#preloader").fadeOut('slow');
}

$(document).ready(function() {
  window.setTimeout("preloader_fade();", 500); //call fade in .5 seconds
}
)

// Scrool-top
$(document).ready(function() {
  var toTop = $('.scroll_to_top');
  toTop.on('click', function() {
    $('html, body').animate({scrollTop: $('html, body').offset().top,}, 400);
  });

  $(window).scroll(function() {
    // declare variable
    var topPos = $(this).scrollTop();

    // if user scrolls down - show scroll to top button
    if (topPos > 750) {
      $(toTop).css("opacity", "1");

    } else {
      $(toTop).css("opacity", "0");
    }

  });

});

// Faq Accordion
// $(document).ready(function () {
//   // Handling the toggle action with jQuery
//   $('#accordion .accordion-button').on('click', function () {
//     var $button = $(this);
//     var $content = $button.closest('.card').find('.collapse');
//     var $iconRects = $button.find('.icon-rect');

//     // Toggle collapse visibility
//     $content.collapse('toggle');

//     // Toggle icon rotation
//     if ($content.hasClass('show')) {
//       // If content is open, rotate the icon
//       $iconRects.eq(0).addClass('rotate-180');
//       $iconRects.eq(1).removeClass('rotate-180');
//     } else {
//       // If content is closed, reset the icon
//       $iconRects.eq(0).removeClass('rotate-180');
//       $iconRects.eq(1).addClass('rotate-180');
//     }
//   });
// });

$(document).ready(function () {
  $('#accordion .accordion-button').on('click', function () {
    var $button = $(this);
    var $content = $button.closest('.card').find('.collapse');
    var $iconRects = $button.find('.icon-rect');

    // Toggle collapse visibility
    $content.collapse('toggle');

    // Check if the content is expanded (open)
    if ($content.hasClass('show')) {
      // Content is open, rotate the first rect (horizontal line) to 180 degrees
      $iconRects.eq(0).removeClass('rotate-0').addClass('rotate-180');
      // Content is open, rotate the second rect (vertical line) to 0 degrees
      $iconRects.eq(1).removeClass('rotate-180').addClass('rotate-0');
    } else {
      // Content is closed, reset the first rect to 0 degrees
      $iconRects.eq(0).removeClass('rotate-180').addClass('rotate-0');
      // Content is closed, rotate the second rect to 180 degrees
      $iconRects.eq(1).removeClass('rotate-0').addClass('rotate-180');
    }
  });
});




// INITIALIZE AOS

AOS.init({
  duration: 600,
  easing: 'ease-in-out'
});

