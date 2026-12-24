// 첫 화면: 테마를 누르면 앱이 그 테마로 실제로 그린 화면으로 바뀝니다(그림은 Scripts/make-site-shots.sh 가 찍은 것).
(function () {
  var shot = document.getElementById('shot'), tiles = document.querySelectorAll('.tile');
  if (!shot || !tiles.length) return;
  Array.prototype.forEach.call(tiles, function (tile) {
    tile.addEventListener('click', function () {
      shot.src = shot.dataset.base + tile.dataset.theme + '.jpg';
      shot.alt = shot.dataset.alt.replace('{theme}', tile.dataset.name);
      Array.prototype.forEach.call(tiles, function (other) { other.setAttribute('aria-pressed', other === tile ? 'true' : 'false'); });
    });
  });
})();
