<?php
$instagram_business_id = '17841400489930195'; 
$access_token = 'EAANskKxtLwIBAMVb9ya7fVvTvW0QbtEzZBtkXXjsM3FujZCiRGfCZA0QrCuP67bN3bxQgqy8pc5ZBAZCf6lJHHo076hUHTGyF9bW9pZCiZBA8JYSz7uOxCpIucU0scCB43FN1JkBdfLdgyFEmgqRYZCMZCvEGQ3cNj3tabfD9mDSArQZDZD';

$target_user = 'neutral_official';

//自分が所有するアカウント以外のInstagramビジネスアカウントが投稿している写真も取得したい場合は以下
$query = 'business_discovery.username('.$target_user.'){id,followers_count,media_count,ig_id,media{caption,media_url,media_type,like_count,comments_count,timestamp,id,permalink}}';

//自分のアカウントの画像が取得できればOKな場合は$queryを以下のようにしてください。

//$query = 'name,media{caption,like_count,media_url,permalink,timestamp,username}&access_token='.$access_token;



$instagram_api_url = 'https://graph.facebook.com/v7.0/';
$target_url = $instagram_api_url.$instagram_business_id."?fields=".$query."&access_token=".$access_token;

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $target_url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

$instagram_data = curl_exec($ch);
curl_close($ch);

echo $instagram_data;
exit;
?>