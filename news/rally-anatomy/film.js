// Native playback and the link to the MP4 also work without JavaScript.
const video = document.querySelector('#film');
const start = document.querySelector('.play-film');
const chapters = document.querySelector('.chapters');
const buttons = Array.from(chapters.querySelectorAll('button'));

function highlight() {
  const time = video.ended ? 0 : video.currentTime;
  buttons.forEach((button, i) => {
    const next = buttons[i + 1];
    if (time >= Number(button.dataset.time) && (!next || time < Number(next.dataset.time))) {
      button.setAttribute('aria-current', 'time');
    } else {
      button.removeAttribute('aria-current');
    }
  });
}

function showFilm(time, freeze = false) {
  video.controls = true;
  start.hidden = true;
  video.onloadedmetadata = null;
  if (freeze) video.pause();
  if (time !== undefined) {
    if (video.readyState) video.currentTime = time;
    else {
      // The first click can be a time link, before the MP4 has loaded.
      video.onloadedmetadata = () => { video.currentTime = time; };
      video.load();
    }
  }
  if (!freeze) video.play().catch(() => { /* Native controls remain available. */ });
}

start.addEventListener('click', () => {
  showFilm();
  video.focus({ preventScroll: true });
});
buttons.forEach(button => button.addEventListener('click', () => showFilm(Number(button.dataset.time))));
document.querySelectorAll('.cue').forEach(link => link.addEventListener('click', event => {
  if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  event.preventDefault();
  showFilm(Number(link.dataset.time), link.hasAttribute('data-freeze'));
  video.scrollIntoView({ block: 'center' });
  video.focus({ preventScroll: true });
}));
for (const event of ['timeupdate', 'seeked', 'ended']) video.addEventListener(event, highlight);
if (!video.currentTime && video.paused) {
  video.controls = false;
  start.hidden = false;
}
video.addEventListener('play', () => { start.hidden = true; video.controls = true; });
video.addEventListener('ended', () => { start.hidden = false; });
chapters.hidden = false;
highlight();
