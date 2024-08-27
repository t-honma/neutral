function initialize() {
  var latlng = new google.maps.LatLng(35.72565330838676, 139.71012474541402);/*表示したい場所の経度、緯度*/
  var myOptions = {
    zoom: 18, /*拡大比率*/
    center: latlng, /*表示枠内の中心点*/
    mapTypeControlOptions: { mapTypeIds: ['noText', google.maps.MapTypeId.ROADMAP] }/*表示タイプの指定*/
  };
  var map = new google.maps.Map(document.getElementById('map_canvas'), myOptions);/*マップのID取得*/

  /*スタイルのカスタマイズ*/
  var styleOptions =
  [
    {
      featureType: "all",
      elementType: "all",
      stylers: [
        { saturation: -75 }
      ]
    }
  ];
  var styledMapOptions = { name: 'NEUTRAL 池袋点' }
  var sampleType = new google.maps.StyledMapType(styleOptions, styledMapOptions);
  map.mapTypes.set('sample', sampleType);
  map.setMapTypeId('sample');

  var icon = new google.maps.MarkerImage('/ikebukuro/img/icon_map.png',/*アイコンの場所*/
    new google.maps.Size(48,58),/*アイコンのサイズ*/
    new google.maps.Point(0,0)/*アイコンの位置*/
  );

  var markerOptions = {
    position: latlng,/*表示場所と同じ位置に設置*/
    map: map,
    icon: icon,
    title: 'NEUTRAL 池袋点'/*マーカーのtitle*/
  };

  var marker = new google.maps.Marker(markerOptions);
}