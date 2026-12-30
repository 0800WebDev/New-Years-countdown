const sounds = [
    "https://0800webdev.github.io/New-Years-countdown/audio/starostin-new-year-new-year-music-647714.mp3",
    "https://0800webdev.github.io/New-Years-countdown/audio/starostin-new-year-new-year-music-654071.mp3",
    "https://0800webdev.github.io/New-Years-countdown/audio/tatamusic-new-year-new-year-music-644885.mp3",
    "https://0800webdev.github.io/New-Years-countdown/audio/tatamusic-new-year-new-year-music-656111.mp3"
];

let currentSound = 0;
let audio = new Audio();
audio.muted = true;

let started = false;

function playNext() {
    audio.src = sounds[currentSound];
    audio.play().catch(console.error);
}

audio.addEventListener("ended", () => {
    currentSound = (currentSound + 1) % sounds.length;
    playNext();
});

document.addEventListener("click", () => {
    if (!started) {
        started = true;
        audio.muted = false;
        playNext();

        document.getElementById("mute").style.display = "none";
        document.getElementById("unmute").style.display = "inline";
    }
});

function toggleMute() {
    audio.muted = !audio.muted;

    document.getElementById("unmute").style.display = audio.muted ? "none" : "inline";
    document.getElementById("mute").style.display = audio.muted ? "inline" : "none";
}
