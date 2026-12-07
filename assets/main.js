(function () {
  var kepala = document.querySelector('.kepala');
  if (kepala) {
    var cek = function () { kepala.classList.toggle('bergulir', window.scrollY > 8); };
    cek();
    window.addEventListener('scroll', cek, { passive: true });
  }

  var video = document.getElementById('videoPromo');
  var tombol = document.getElementById('tombolPutar');
  var layar = document.getElementById('layarVideo');
  if (video && tombol && layar) {
    tombol.addEventListener('click', function () {
      video.controls = true;
      layar.classList.add('main');
      var p = video.play();
      if (p && p.catch) p.catch(function () { layar.classList.remove('main'); });
    });
    video.addEventListener('ended', function () {
      video.controls = false;
      layar.classList.remove('main');
      video.load();
    });
  }
})();
