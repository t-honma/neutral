$(window).load(function() {
if ((navigator.userAgent.indexOf('iPhone') > 0 && navigator.userAgent.indexOf('iPad') == -1) || navigator.userAgent.indexOf('iPod') > 0 || navigator.userAgent.indexOf('Android') > 0) {
		// SP用
		jQuery(function ($) {
		        $("#sp_top_movie").show();
		        $.cookie('btnFlg') == 'on'?$("#sp_top_movie").hide():$("#sp_top_movie").show();
		        $(".spmovie_close").click(function(){
		            $("#sp_top_movie").fadeOut();
		            $.cookie('btnFlg', 'on', { expires: 0,path: '/' }); //cookieの保存
		        });
		});

} else {
		// PC用javascript
	}
});