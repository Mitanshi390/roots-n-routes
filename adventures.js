$(document).ready(function(){
      $('.activities-row.slider').slick({
        infinite: true,
        slidesToShow: 3,
        slideBorderRadius: 50,
        slidesToScroll: 1,
        autoplay: true,         // images auto move
        autoplaySpeed: 2000,    // change every 2s
        dots: true,
        arrows: true,
        centerMode: true,
        responsive: [
    {
      breakpoint: 1024, // tablet
      settings: {
        slidesToShow: 2,
        centerMode: false  // optional: turn off center zoom on smaller devices
      }
    },
    {
      breakpoint: 768, // mobile
      settings: {
        slidesToShow: 1,
        centerMode: false // optional
      }
    }
  ]
      });
    });