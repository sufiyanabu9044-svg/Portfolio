$(document).ready(function () {

  // ── Works Slider ──
  
  let currentSlide = 0;
  const $slides = $('#worksSlider .works-slide');
  const totalSlides = $slides.length;

  $('#worksSlider .works-slide').wrapAll('<div class="works-slides-track"></div>');

  const $track = $('.works-slides-track');

  function goToSlide(index) {
    currentSlide = index;

    if (currentSlide < 0) currentSlide = totalSlides - 1;
     if (currentSlide >= totalSlides) currentSlide = 0;
      const offset = currentSlide * -100;

      $track.css('transform', 'translateX(' + offset + '%)');
      $('.works-dot').removeClass('active');
      $('.works-dot[data-index="' + currentSlide + '"]').addClass('active');
  }

  // Next button click
  $('#worksNext').on('click', function () {
    goToSlide(currentSlide + 1);
  });

  // Prev button click
  $('#worksPrev').on('click', function () {
    goToSlide(currentSlide - 1);
  });

  // Dot click করলে সরাসরি সেই slide এ যাবে
  $('.works-dot').on('click', function () {
    const index = parseInt($(this).data('index'));
    goToSlide(index);
  });

  setInterval(function () {
    goToSlide(currentSlide + 1);
  }, 4000);

});



// ── Contact Form ──

  $('#sendMessage').on('click', function () {
    

    const name    = $('#contactName').val().trim();
    const email   = $('#contactEmail').val().trim();
    const message = $('#contactMessage').val().trim();
    

    
    if (name === '' || email === '' || message === '') {
      alert('Please fill in all fields!');
      return;
      
    }

    // Email format চেক করো
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address!');
      return;
    }

    alert('Message sent successfully! I will get back to you soon.');

    // Form clear করো
    $('#contactName').val('');
    $('#contactEmail').val('');
    $('#contactMessage').val('');
  });

