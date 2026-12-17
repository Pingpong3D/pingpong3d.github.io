// Native playback and the link to the MP4 also work without JavaScript.
const video = document.querySelector('#film');
const start = document.querySelector('.play-film');

function showControls() {
  start.hidden = true;
  video.controls = true;
}

start.addEventListener('click', () => {
  showControls();
  video.focus({ preventScroll: true });
  video.play().catch(() => { /* Native controls remain available. */ });
});
video.addEventListener('play', showControls);
video.addEventListener('ended', () => { start.hidden = false; });
if (!video.currentTime && video.paused) {
  video.controls = false;
  start.hidden = false;
}
