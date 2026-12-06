// Dificulta la descarga de videos: quita la opción "Descargar" del reproductor
// y el menú del clic derecho sobre el video.
(function () {
  function proteger(v) {
    v.setAttribute('controlslist', 'nodownload noplaybackrate noremoteplayback');
    v.setAttribute('disablepictureinpicture', '');
    v.setAttribute('disableremoteplayback', '');
    v.setAttribute('draggable', 'false');
  }
  function enVideo(e) {
    return e.target.closest && e.target.closest('video');
  }
  document.querySelectorAll('video').forEach(proteger);
  document.addEventListener('contextmenu', function (e) { if (enVideo(e)) e.preventDefault(); });
  document.addEventListener('dragstart', function (e) { if (enVideo(e)) e.preventDefault(); });
})();
