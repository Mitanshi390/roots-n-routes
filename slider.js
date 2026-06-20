$(document).ready(function(){
      $('.slider').slick({
        infinite: true,
        slidesToShow: 5,
        slideBorderRadius: 50,
        slidesToScroll: 1,
        autoplay: true,         
        autoplaySpeed: 2000,    
        centerMode: true,     
        centerPadding: '0px',
        dots: true,
        arrows: true,
        responsive: [
    {
      breakpoint: 1024, 
      settings: {
        slidesToShow: 3,
        centerMode: true,
        centerPadding: '0px'
        
      }
    },
    {
      breakpoint: 768, 
      settings: {
        slidesToShow: 2,
        centerMode: false 
      }
    },
    {
      breakpoint:440, 
      settings: {
        slidesToShow: 1,
        centerMode: false 
      }
    }
  ]
      });
    });