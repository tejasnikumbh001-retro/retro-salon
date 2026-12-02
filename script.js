// ========================================
// KHANDESHI YOUTUBE PLAYLIST
// ========================================

const tracks = [
{
  id: "_Hq_LYSSaNo",
  title: "Ghadi Na Kata Gargar Fire - Part 2",
  channel: "Khandeshi Music"
},
{
  id: "dHZdO_S_00M",
  title: "Khandeshi Song 1",
  channel: "Khandeshi Music"
},
  {
    id: "CElUAI9_ZsA",
    title: "Khandeshi Song 1",
    channel: "Khandeshi Music"
  },
  {
    id: "tPID22AfBsE",
    title: "Khandeshi Song 2",
    channel: "Khandeshi Music"
  },
  {
    id: "adnX3ID2p4I",
    title: "Khandeshi Song 3",
    channel: "Khandeshi Music"
  },
  {
    id: "W2wcZ2UecJk",
    title: "Khandeshi Song 4",
    channel: "Khandeshi Music"
  },
  {
  id: "Tv6fY69aQbI",
  title: "Khandeshi Song 5",
  channel: "Khandeshi Music"
}
];

let currentTrack = 0;
let player = null;
let isReady = false;
let isPlaying = false;
let progressTimer = null;


// ========================================
// ELEMENTS
// ========================================

const playButton = document.getElementById("playButton");
const nextButton = document.getElementById("nextButton");
const prevButton = document.getElementById("prevButton");
const coverButton = document.getElementById("coverButton");
const coverDisc = document.getElementById("coverDisc");
const trackName = document.getElementById("trackName");
const channelName = document.getElementById("channelName");
const progressBar = document.getElementById("progressBar");
const progressFill = document.getElementById("progressFill");
const timeNow = document.getElementById("timeNow");
const timeTotal = document.getElementById("timeTotal");
const volumeSlider = document.getElementById("volumeSlider");
const volumeButton = document.getElementById("volumeButton");


// ========================================
// YOUTUBE API READY
// ========================================

function onYouTubeIframeAPIReady() {

  console.log("YouTube API loaded");

  player = new YT.Player("youtube-player", {

    height: "200",
    width: "200",

    videoId: tracks[currentTrack].id,

    playerVars: {
      autoplay: 0,
      controls: 0,
      rel: 0,
      modestbranding: 1,
      playsinline: 1
    },

    events: {
      onReady: onPlayerReady,
      onStateChange: onPlayerStateChange,
      onError: onPlayerError
    }

  });
}


// ========================================
// PLAYER READY
// ========================================

function onPlayerReady(event) {

  console.log("YouTube player ready");

  isReady = true;

  event.target.setVolume(80);

  updateTrackInfo();

  updateVolumeIcon();

  console.log("Current track:", tracks[currentTrack]);
}


// ========================================
// PLAYER ERROR
// ========================================

function onPlayerError(event) {

  console.error("YouTube Player Error Code:", event.data);

  const errors = {
  2: "Invalid YouTube video ID",
  5: "HTML5 player error",
  100: "Video not found or private",
  101: "Video embedding disabled",
  150: "Video embedding disabled",
  153: "YouTube requires HTTP Referer / API client identification"
};

  const message =
    errors[event.data] || "Unable to play this video";

  console.error(message);

  trackName.textContent = message;
  channelName.textContent = "YouTube";
}


// ========================================
// STATE CHANGE
// ========================================

function onPlayerStateChange(event) {

  console.log("Player state:", event.data);

  if (event.data === YT.PlayerState.PLAYING) {

    isPlaying = true;

    playButton.textContent = "❚❚";

    coverDisc.classList.add("playing");

    startProgress();
  }

  else if (event.data === YT.PlayerState.PAUSED) {

    isPlaying = false;

    playButton.textContent = "▶";

    coverDisc.classList.remove("playing");

    stopProgress();
  }

  else if (event.data === YT.PlayerState.ENDED) {

    nextTrack();
  }

}


// ========================================
// PLAY / PAUSE
// ========================================

function togglePlay() {

  if (!isReady || !player) {

    console.log("Player is not ready");

    return;
  }

  if (isPlaying) {

    player.pauseVideo();

  } else {

    console.log("Playing:", tracks[currentTrack].title);

    player.playVideo();

  }
}

playButton.addEventListener("click", togglePlay);

coverButton.addEventListener("click", togglePlay);


// ========================================
// NEXT
// ========================================

function nextTrack() {

  currentTrack++;

  if (currentTrack >= tracks.length) {
    currentTrack = 0;
  }

  console.log(
    "Next track:",
    tracks[currentTrack].title
  );

  loadTrack();
}


// ========================================
// PREVIOUS
// ========================================

function previousTrack() {

  currentTrack--;

  if (currentTrack < 0) {
    currentTrack = tracks.length - 1;
  }

  console.log(
    "Previous track:",
    tracks[currentTrack].title
  );

  loadTrack();
}

nextButton.addEventListener("click", nextTrack);

prevButton.addEventListener("click", previousTrack);


// ========================================
// LOAD TRACK
// ========================================

function loadTrack() {

  const track = tracks[currentTrack];

  console.log("Loading track:", track);

  trackName.textContent = track.title;

  channelName.textContent = track.channel;

  coverDisc.style.backgroundImage =
    `url("https://img.youtube.com/vi/${track.id}/hqdefault.jpg")`;

  progressFill.style.width = "0%";

  timeNow.textContent = "0:00";

  timeTotal.textContent = "0:00";

  isPlaying = false;

  playButton.textContent = "▶";

  coverDisc.classList.remove("playing");

  if (player && isReady) {

    player.loadVideoById({
      videoId: track.id,
      startSeconds: 0
    });

  }
}


// ========================================
// TRACK INFORMATION
// ========================================

function updateTrackInfo() {

  const track = tracks[currentTrack];

  trackName.textContent = track.title;

  channelName.textContent = track.channel;

  coverDisc.style.backgroundImage =
    `url("https://img.youtube.com/vi/${track.id}/hqdefault.jpg")`;
}


// ========================================
// PROGRESS
// ========================================

function startProgress() {

  stopProgress();

  progressTimer = setInterval(
    updateProgress,
    500
  );
}


function stopProgress() {

  if (progressTimer) {

    clearInterval(progressTimer);

    progressTimer = null;
  }
}


function updateProgress() {

  if (!player || !isReady) return;

  const current =
    player.getCurrentTime();

  const duration =
    player.getDuration();

  if (!duration) return;

  const percentage =
    (current / duration) * 100;

  progressFill.style.width =
    percentage + "%";

  timeNow.textContent =
    formatTime(current);

  timeTotal.textContent =
    formatTime(duration);

  progressBar.setAttribute(
    "aria-valuenow",
    percentage.toFixed(0)
  );
}


// ========================================
// SEEK
// ========================================

progressBar.addEventListener(
  "click",
  function(event) {

    if (!player || !isReady) return;

    const rect =
      progressBar.getBoundingClientRect();

    const position =
      event.clientX - rect.left;

    const percentage =
      position / rect.width;

    const duration =
      player.getDuration();

    if (!duration) return;

    player.seekTo(
      duration * percentage,
      true
    );

  }
);


// ========================================
// FORMAT TIME
// ========================================

function formatTime(seconds) {

  seconds =
    Math.floor(seconds || 0);

  const minutes =
    Math.floor(seconds / 60);

  const remaining =
    seconds % 60;

  return (
    minutes +
    ":" +
    String(remaining).padStart(2, "0")
  );
}


// ========================================
// VOLUME
// ========================================

volumeSlider.addEventListener(
  "input",
  function() {

    if (!player || !isReady) return;

    const volume =
      Number(volumeSlider.value);

    player.setVolume(volume);

    updateVolumeIcon();

  }
);


// ========================================
// MUTE
// ========================================

volumeButton.addEventListener(
  "click",
  function() {

    if (!player || !isReady) return;

    if (player.isMuted()) {

      player.unMute();

      player.setVolume(
        Number(volumeSlider.value)
      );

    } else {

      player.mute();

    }

    updateVolumeIcon();

  }
);


function updateVolumeIcon() {

  if (!player || !isReady) return;

  if (player.isMuted()) {

    volumeButton.textContent = "🔇";

  } else {

    volumeButton.textContent = "🔊";

  }
}


// ========================================
// KEYBOARD
// ========================================

document.addEventListener(
  "keydown",
  function(event) {

    if (event.code === "Space") {

      event.preventDefault();

      togglePlay();
    }

    if (event.code === "ArrowRight") {

      nextTrack();
    }

    if (event.code === "ArrowLeft") {

      previousTrack();
    }

  }
);
