

$(window).load(function() {
if ((navigator.userAgent.indexOf('iPhone') > 0 && navigator.userAgent.indexOf('iPad') == -1) || navigator.userAgent.indexOf('iPod') > 0 || navigator.userAgent.indexOf('Android') > 0) {
		// SP用
		jQuery(function ($) {
		        $("#sp_movie").show();
		        $.cookie('btnFlg') == 'on'?$("#sp_movie").hide():$("#sp_movie").show();
		        $(".spmovie_close").click(function(){
		            $("#sp_movie").fadeOut();
		            $.cookie('btnFlg', 'on', { expires: 0,path: '/' }); //cookieの保存
		        });
		});

} else {
		// PC用javascript
		var target = document.getElementById("video");
		var video = document.createElement("video");
		video.src = "./assets/images/top/movie/shibuya_1080.mp4";
		video.style.width = "100%";
		video.style.opacity = "1";
		video.autoplay = true;
		video.muted = true;

		var img = document.createElement("img");
		img.src = "./assets/images/top/movie/alpha.png";
		img.style.width = "100%";
		img.style.opacity = "0";

		video.addEventListener("ended", function() {
		  video.style.opacity = "0";
		  img.style.opacity = "0";
		});

		target.appendChild(video);
		target.appendChild(img);
	}
});