$(document).ready(function () {
  //--------------------------------------
  //　submitbtn テキスト変更
  //--------------------------------------

  // 入力画面
  var firstSubmitButton = $('.bdash_form_button_input input[type="submit"].bdash_form_commit_button');

  if (firstSubmitButton.length) {
    firstSubmitButton.val("内容確認画面へ");
  }

  // 確認画面
  var secondSubmitButton = $('.bdash_form_button_confirm input[type="submit"].bdash_form_commit_button');

  if (secondSubmitButton.length) {
    secondSubmitButton.val("送信");
  }

  //---------------------------------
  // SP時横スクロール UI
  //---------------------------------

  new ScrollHint('.scroll', {
    i18n: {
      scrollable: '横スクロールできます'
    }
  });


  //---------------------------------
  // Smooth Scrolling
  //---------------------------------

  $('a[href^="#"]').click(function () {

    var the_id = $(this).attr("href");

    $('html, body').animate({
      scrollTop: $(the_id).offset().top - 50
    }, 'slow');

    return false;
  });


  //---------------------------------
  // AOS
  //---------------------------------
  AOS.init({
    offset: 120,　//初期値
    delay: 0,　//初期値
    anchor: 'top-bottom', //初期値
    duration: 800,　//初期値　400
    easing: 'ease',　//初期値
    once: true,　//初期値　false
  });

});


//--------------------------------------
//　header　演出
//--------------------------------------

$(function () {
  var pos = 0;
  var header = $('header');

  $(window).on('scroll', function () {
    if ($(this).scrollTop() < pos || $(this).scrollTop() < 400) {
      header.removeClass('hide');
    } else {
      header.addClass('hide');
    }
    pos = $(this).scrollTop();
  });
});


//--------------------------------------
//　アコーディオンメニュー
//--------------------------------------

(function ($) {
  $(function () {
    $('#nav-toggle').on('click', function () {
      $('header').toggleClass('open');
      $('#gloval-nav').slideToggle();
    });
  });
})(jQuery);


//--------------------------------------
//　アニメーション　ふわっと演出
//--------------------------------------
window.onload = function () {
  scroll_effect();

  $(window).scroll(function () {
    scroll_effect();
  });

  function scroll_effect() {
    $('.fadein').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight) {
        $(this).addClass('scrollin');
      }
    });
  }
};


//--------------------------------------
//　loop-slick
//--------------------------------------

$(document).ready(function () {
  $('#loop-slick').slick({
    arrows: false,
    autoplay: true,
    autoplaySpeed: 1,
    cssEase: 'linear',
    speed: 5000,
    slidesToShow: 7,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 769, // 768px以下のサイズに適用
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 400, // 399px以下のサイズに適用
        settings: {
          slidesToShow: 2,
        },
      },
    ],
  });
});


//--------------------------------------
//　wp-slick
//--------------------------------------

$(document).ready(function () {
  $('#wp-slick').slick({
    arrows: true,
    autoplay: true,
    slidesToShow: 1,
    slidesToScroll: 1,
  });
});


//--------------------------------------
//　bnr-slick
//--------------------------------------

$(document).ready(function () {
  $('#slick-bnr').slick({
    arrows: false,
    dots: true,
    autoplaySpeed: 3000,
    autoplay: true,
    slidesToShow: 1,
    slidesToScroll: 1,
  });
});

//--------------------------------------
//　faq　プルダウン
//--------------------------------------

$(document).ready(function () {
  $(".question").on("click", function () {
    $(this).toggleClass('open');
    $(this).next().slideToggle(400);
  });
});

$(document).ready(function () {
  $(".js-pull-down-btn").on("click", function () {
    $(this).toggleClass('open');
    $(this).next(".js-pull-down-contents").slideToggle(400);
  });
});


//--------------------------------------
//　SPナビメニュー
//--------------------------------------

$(document).ready(function () {
  $(".dropdown-toggle").on("click", function () {
    $(this).next(".dropdown-content").slideToggle(400);
  });
});
