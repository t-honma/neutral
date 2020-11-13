/* SPグローバルメニューの開閉 ---------------------------------*/
$(function(){
    $(".sp_menu").click(function(){
      $(this).toggleClass("active");
        $(".child").slideToggle(300);
    });
});

// PC　ナビゲーションにcurrent
$(function(){
  $('.pc_gnavi ul li a').each(function(){
    var $href = $(this).attr('href');
    if(location.href.match($href)) {
      $(this).parent().addClass('current');
    } else {
      $(this).parent().removeClass('current');
    }
  });
});
