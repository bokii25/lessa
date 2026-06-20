const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev'); // Dodato za tvoj HTML
const nextBtn = document.getElementById('next'); // Dodato za tvoj HTML
const progress = document.getElementById('progress');
const progressContainer = document.getElementById('progress-container');

// Selektujemo naslov, izvođača i sliku iz tvog HTML-a da ih JS menja
const title = document.getElementById('title');
const artist = document.querySelector('.song-info p');
const cover = document.querySelector('.img-container img');

const songs = [
    {
        file: 'cupid.mp3',
        title: 'Cupid',
        artist: 'Fifty Fifty',
        cover: 'cupid.webp'
    },
    {
        file: 'troje.mp3',
        title: 'Troje',
        artist: 'Muzičar', 
        cover: 'troje.png' 
    },
    {
        file: 'szdz.mp3',
        title: 'Samo Zelim da Znam',
        artist: 'Dee Monk', 
        cover: 'szdz.png' 
    }
    

    
];

let songIndex = 0;
let isPlaying = false;

// Funkcija koja učitava pesmu sa liste
function loadSong(song) {
    title.innerText = song.title;
    artist.innerText = song.artist;
    audio.src = song.file;
    cover.src = song.cover;
}

// Učitaj prvu pesmu na početku
loadSong(songs[songIndex]);

// Funkcija za puštanje
function playSong() {
    isPlaying = true;
    playBtn.querySelector('i').classList.remove('fa-play');
    playBtn.querySelector('i').classList.add('fa-pause');
    audio.play().catch(error => {
        console.error("Greška pri puštanju pesme:", error);
    });
}

// Funkcija za pauzu
function pauseSong() {
    isPlaying = false;
    playBtn.querySelector('i').classList.remove('fa-pause');
    playBtn.querySelector('i').classList.add('fa-play');
    audio.pause();
}

// Sledeća pesma
function nextSong() {
    songIndex++;
    if (songIndex > songs.length - 1) {
        songIndex = 0;
    }
    loadSong(songs[songIndex]);
    if (isPlaying) audio.play();
}

// Prethodna pesma
function prevSong() {
    songIndex--;
    if (songIndex < 0) {
        songIndex = songs.length - 1;
    }
    loadSong(songs[songIndex]);
    if (isPlaying) audio.play();
}

// Klik na play/pause dugme
playBtn.addEventListener('click', () => {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
});

// Klikovi na strelice levo i desno
nextBtn.addEventListener('click', nextSong);
prevBtn.addEventListener('click', prevSong);

// Automatski prebaci na sledeću pesmu kad se trenutna završi
audio.addEventListener('ended', nextSong);

// Pomeranje linije progresa kako pesma teče
audio.addEventListener('timeupdate', (e) => {
    const { duration, currentTime } = e.srcElement;
    if (duration) {
        const progressPercent = (currentTime / duration) * 100;
        progress.style.width = `${progressPercent}%`;
    }
});

// Klik na liniju za premotavanje
progressContainer.addEventListener('click', function(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;

    if (duration) {
        audio.currentTime = (clickX / width) * duration;
    }
});