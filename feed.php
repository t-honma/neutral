<?php 
    date_default_timezone_set('Asia/Tokyo');
     
    $url = "http://rssblog.ameba.jp/takeshi-terada/rss20.xml";
    $rss =  simplexml_load_file($url);
    $output = '';
    $i = 0;
    // 取得件数
    $max = 3;
    if($rss){
        foreach( $rss->channel->item as $item )
        {
            /**
            * タイトル
            * $item->title ;
            * リンク
            * $item->link ;
            * 更新日時のUNIX TIMESTAMP
            * $timestamp = strtotime( $item->pubDate ) ;
            * 詳細
            * $item->description;
             */
            if(!preg_match('/^PR:/',$item->title )){
                if($i < $max){
                    $timestamp = strtotime( $item->pubDate );
                    $date = date( 'Y.m.d',$timestamp );
                    $output .= '<li><a href="'. $item->link .'" target="_blank"><span>';
                    $output .= '<time datetime="' . $item->pubDate . '">' . $date . '</time>';
                    $output .= '</span>';
$output .= '&nbsp;';
$output .= '' . $item->title . '</a>';
                    $output .= '</li>';
                    $i++;
                }
            }
            
        }
    }
     
    echo '<ul>'. $output . '</ul>';
?>