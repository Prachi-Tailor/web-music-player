// Songs list
let songs = [
    { title: "Song One", artist: "Artist A", src: "aud1.mp3" },
    { title: "Song Two", artist: "Artist B", src: "aud6.mp3" },
    { title: "Song Three", artist: "Artist C", src: "sachin.mp3" }
];

let audio = document.getElementById("audio");
let playlist = document.getElementById("playlist");
let currentSong = document.getElementById("currentSong");
let progress = document.getElementById("progress");

let currentIndex = 0;

// Show playlist
songs.forEach((song, index) => {
    let li = document.createElement("li");
    li.textContent = song.title + " - " + song.artist;
    li.onclick = () => loadSong(index);
    playlist.appendChild(li);
});

// Load selected song
function loadSong(index) {
    currentIndex = index;
    audio.src = songs[index].src;
    currentSong.textContent = songs[index].title + " - " + songs[index].artist;
    audio.play();
}

// Play or Pause
function playPause() {
    if (audio.paused) audio.play();
    else audio.pause();
}

// Next Song
function nextSong() {
    currentIndex = (currentIndex + 1) % songs.length;
    loadSong(currentIndex);
}

// Previous Song
function prevSong() {
    currentIndex = (currentIndex - 1 + songs.length) % songs.length;
    loadSong(currentIndex);
}

// Update progress bar
audio.addEventListener("timeupdate", () => {
    progress.value = (audio.currentTime / audio.duration) * 100;
});

// Seek song
function setProgress() {
    audio.currentTime = (progress.value * audio.duration) / 100;
}

// Volume control
function changeVolume() {
    audio.volume = document.getElementById("volume").value;
}
