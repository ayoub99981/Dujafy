// Simple player logic (RTL/Arabic ready)
// Make sure to replace sample1.mp3 and sample2.mp3 with real audio files in the same folder.

const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('current');
const durationEl = document.getElementById('duration');
const titleEl = document.getElementById('title');
const artistEl = document.getElementById('artist');
const coverImg = document.getElementById('cover');

let tracks = Array.from(document.querySelectorAll('.track'));
let currentIndex = 0;

function loadTrack(index){
  const node = tracks[index];
  const src = node.getAttribute('data-src');
  const t = node.getAttribute('data-title');
  const a = node.getAttribute('data-artist');
  titleEl.textContent = t;
  artistEl.textContent = 'الفنان: ' + a;
  audio.src = src;
  // set cover (if specific cover needed per-track, add data-cover attr)
  coverImg.src = 'song-cover.jpg';
  // highlight
  tracks.forEach((tr,i)=> tr.style.background = i===index ? '#f6f9ff' : 'transparent');
}

function playPause(){
  if(audio.paused){
    audio.play();
    playBtn.textContent = '⏸';
  } else {
    audio.pause();
    playBtn.textContent = '▶️';
  }
}

playBtn.addEventListener('click', playPause);
prevBtn.addEventListener('click', ()=>{
  currentIndex = (currentIndex - 1 + tracks.length) % tracks.length;
  loadTrack(currentIndex);
  audio.play();
  playBtn.textContent = '⏸';
});
nextBtn.addEventListener('click', ()=>{
  currentIndex = (currentIndex + 1) % tracks.length;
  loadTrack(currentIndex);
  audio.play();
  playBtn.textContent = '⏸';
});

tracks.forEach((tr, i)=>{
  tr.querySelector('.play-btn').addEventListener('click', ()=>{
    currentIndex = i;
    loadTrack(currentIndex);
    audio.play();
    playBtn.textContent = '⏸';
  });
});

// progress and timing
audio.addEventListener('loadedmetadata', ()=>{
  durationEl.textContent = formatTime(audio.duration);
  progress.max = Math.floor(audio.duration);
});
audio.addEventListener('timeupdate', ()=>{
  progress.value = Math.floor(audio.currentTime);
  currentTimeEl.textContent = formatTime(audio.currentTime);
});
progress.addEventListener('input', (e)=>{
  audio.currentTime = e.target.value;
});

audio.addEventListener('ended', ()=>{
  nextBtn.click();
});

function formatTime(sec){
  if(isNaN(sec)) return '0:00';
  const m = Math.floor(sec/60);
  const s = Math.floor(sec%60).toString().padStart(2,'0');
  return m + ':' + s;
}

// initial load (will show but audio files must exist)
loadTrack(currentIndex);
