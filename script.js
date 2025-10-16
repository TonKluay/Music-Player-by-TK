const image = document.getElementById('cover'),
title = document.getElementById('music-title'),
artist = document.getElementById('music-artist'),
currentTimeEl = document.getElementById('current-time'),
durationEl = document.getElementById('duration'),
progress = document.getElementById('progress'),
playerProgress = document.getElementById('player-progress'),
prevBtn = document.getElementById('prev'),
nextBtn = document.getElementById('next'),
playBtn = document.getElementById('play'),
background = document.getElementById('bg-img');

const music = new Audio();
music.volume = 0.1;

const songs = [
    {
        path: 'assets/Ella Mai - Trip (Audio).mp3',
        displayName: 'Trip',
        cover: 'assets/fish.jpg',
        artist: 'Ella Mai',
    },
    {
        path: 'assets/over.mp3',
        displayName: 'Over',
        cover: 'assets/apple.jpg',
        artist: 'Lucky Daye',
    },
    {
        path: 'assets/She Dont.mp3',
        displayName: 'She Dont',
        cover: 'assets/camera.jpg',
        artist: 'Ty Dolla Sign',
    }
];

let musicIndex = 0;
let isPlaying = false;

function togglePlay(){
    if(isPlaying){
        pauseMusic(); 
    }else{
        playMusic();
    }
}

function playMusic(){
    isPlaying = true;
    //Change play button icon
    playBtn.classList.replace('fa-play', 'fa-pause');
    // Set button hover title
    playBtn.setAttribute('title', 'Pause');
    music.play();
}

function pauseMusic(){
    isPlaying = false;
    //Change pause button icon
    playBtn.classList.replace('fa-pause', 'fa-play');
    // Set button hover title
    playBtn.setAttribute('title', 'Play');
    music.pause();
}

function loadMusic(song){
    music.src = 	song.path;
    title.textContent = song.displayName;
    artist.textContent = song.artist;
    image.src = song.cover;
    
    // 💡 ปรับปรุง: ใช้สำหรับตั้งค่าพื้นหลัง
    background.style.backgroundImage = `url('${song.cover}')`; 
}

function changeMusic(direction){
    // ✅ แก้ไข: อ้างถึง songs.length และ songs[musicIndex]
    musicIndex = (musicIndex + direction + songs.length) % 
    songs.length; 
    loadMusic(songs[musicIndex]); 
    playMusic();
}

function updateProgressBar(){
    const { duration, currentTime} = music;
    
    // ตรวจสอบเพื่อป้องกันการหารด้วยศูนย์หรือ NaN
    if (isNaN(duration) || duration === 0) return;

    const progressPercent = (currentTime / duration) * 100;
    // ✅ แก้ไข: ใช้ Backticks สำหรับ Template Literals
    progress.style.width = `${progressPercent}%`; 

    const formatTime = (time) => String(Math.floor(time / 60)).padStart(2, '0') + ':' + String(Math.floor(time % 60)).padStart(2, '0');
    
    // แสดงเวลาปัจจุบันและเวลาทั้งหมด
    durationEl.textContent = formatTime(duration);
    currentTimeEl.textContent = formatTime(currentTime);
}

function setProgressBar (e) {
    const width = playerProgress.clientWidth;
    const clickX = e.offsetX;
    music.currentTime = (clickX / width) * music.duration;
}

// Event Listeners
playBtn.addEventListener('click', togglePlay);
prevBtn.addEventListener('click', () => changeMusic(-1));
nextBtn.addEventListener('click', () => changeMusic(1));
music.addEventListener('ended', () => changeMusic(1));
music.addEventListener('timeupdate', updateProgressBar);
// 💡 ปรับปรุง: เพิ่ม loadedmetadata เพื่อแสดงเวลาทั้งหมดทันทีที่โหลด
music.addEventListener('loadedmetadata', updateProgressBar); 
playerProgress.addEventListener('click', setProgressBar);

// ✅ แก้ไข: อ้างถึง songs[musicIndex]
loadMusic(songs[musicIndex]);