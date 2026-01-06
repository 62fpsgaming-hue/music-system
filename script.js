// ============================================
// MUSIC PLAYER - MODULAR VERSION
// ============================================

// Music Playlist Data
const songs = [
    {
        id: 1,
        title: "Come & Get It",
        artist: "Selena Gomez",
        duration: "3:28",
        cover: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=100&h=100&fit=crop",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    {
        id: 2,
        title: "Wherever, Wherever",
        artist: "Shakira Feat the Beast",
        duration: "6:23",
        cover: "https://images.unsplash.com/photo-1511379938547-c1f69b13d835?w=100&h=100&fit=crop",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    },
    {
        id: 3,
        title: "Love U",
        artist: "Mark On the Beast",
        duration: "4:23",
        cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=100&h=100&fit=crop",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
    },
    {
        id: 4,
        title: "Waka Waka",
        artist: "Shakira",
        duration: "6:21",
        cover: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=100&h=100&fit=crop",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    }
];

// ============================================
// PLAYER STATE
// ============================================

const playerState = {
    currentSongIndex: 0,
    isPlaying: false,
    duration: 0,
    currentTime: 0
};

// ============================================
// DOM ELEMENTS
// ============================================

const audioPlayer = document.getElementById('audioPlayer');
const playBtn = document.getElementById('playBtn');
const playerCover = document.querySelector('.player-cover');
const songTitle = document.querySelector('.player-text h4');
const songArtist = document.querySelector('.player-text p');
const currentTimeEl = document.querySelector('.current-time');
const durationEl = document.querySelector('.duration');
const waveformSvg = document.querySelector('.waveform');

// ============================================
// UTILITY FUNCTIONS
// ============================================

function formatTime(seconds) {
    if (!seconds || isNaN(seconds)) return '0:00';
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

// ============================================
// PLAYER CORE FUNCTIONS
// ============================================

function loadSong(index) {
    const song = songs[index];
    audioPlayer.src = song.src;
    playerCover.src = song.cover;
    songTitle.textContent = song.title;
    songArtist.textContent = song.artist;
    durationEl.textContent = song.duration;
    playerState.currentSongIndex = index;
}

function playSong() {
    audioPlayer.play();
    playerState.isPlaying = true;
    updatePlayIcon();
    animateWaveform();
}

function pauseSong() {
    audioPlayer.pause();
    playerState.isPlaying = false;
    updatePlayIcon();
    stopWaveform();
}

function togglePlay() {
    if (playerState.isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
}

function playNext() {
    playerState.currentSongIndex = (playerState.currentSongIndex + 1) % songs.length;
    loadSong(playerState.currentSongIndex);
    playSong();
}

function playPrevious() {
    playerState.currentSongIndex = (playerState.currentSongIndex - 1 + songs.length) % songs.length;
    loadSong(playerState.currentSongIndex);
    playSong();
}

function updatePlayIcon() {
    const icon = playerState.isPlaying ? '<i class="fas fa-pause"></i>' : '<i class="fas fa-play"></i>';
    playBtn.innerHTML = icon;
}

// ============================================
// WAVEFORM FUNCTIONS
// ============================================

function setupWaveform() {
    if (!waveformSvg) return;
    
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
    
    gradient.setAttribute('id', 'waveform-gradient');
    gradient.setAttribute('x1', '0%');
    gradient.setAttribute('y1', '0%');
    gradient.setAttribute('x2', '100%');
    gradient.setAttribute('y2', '0%');
    
    const stops = [
        { offset: '0%', color: 'rgba(255, 255, 255, 0.3)' },
        { offset: '50%', color: 'rgb(16, 185, 129)' },
        { offset: '100%', color: 'rgba(255, 255, 255, 0.3)' }
    ];
    
    stops.forEach(stopData => {
        const stop = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
        stop.setAttribute('offset', stopData.offset);
        stop.setAttribute('stop-color', stopData.color);
        gradient.appendChild(stop);
    });
    
    defs.appendChild(gradient);
    
    if (waveformSvg.querySelector('defs')) {
        waveformSvg.querySelector('defs').remove();
    }
    
    waveformSvg.insertBefore(defs, waveformSvg.firstChild);
}

function animateWaveform() {
    if (waveformSvg) {
        waveformSvg.classList.add('animating');
    }
}

function stopWaveform() {
    if (waveformSvg) {
        waveformSvg.classList.remove('animating');
    }
}

// ============================================
// AUDIO EVENT LISTENERS
// ============================================

// Play button click
playBtn.addEventListener('click', togglePlay);

// Next button
document.querySelector('.player-btn.next')?.addEventListener('click', playNext);

// Previous button
document.querySelector('.player-btn.prev')?.addEventListener('click', playPrevious);

// Auto play next when song ends
audioPlayer.addEventListener('ended', () => {
    playNext();
});

// Update time display
audioPlayer.addEventListener('timeupdate', () => {
    const minutes = Math.floor(audioPlayer.currentTime / 60);
    const seconds = Math.floor(audioPlayer.currentTime % 60);
    currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
    playerState.currentTime = audioPlayer.currentTime;
});

// Update duration when metadata loads
audioPlayer.addEventListener('loadedmetadata', () => {
    playerState.duration = audioPlayer.duration;
});

// Handle play/pause state changes
audioPlayer.addEventListener('play', () => {
    playerState.isPlaying = true;
    updatePlayIcon();
    animateWaveform();
});

audioPlayer.addEventListener('pause', () => {
    playerState.isPlaying = false;
    updatePlayIcon();
    stopWaveform();
});

// ============================================
// INTERACTIVE ELEMENTS
// ============================================

// Album card clicks
document.querySelectorAll('.album-card').forEach((card, index) => {
    card.addEventListener('click', () => {
        const songIndex = index % songs.length;
        loadSong(songIndex);
        playSong();
    });
});

// Song item clicks
document.querySelectorAll('.song-item').forEach((item, index) => {
    item.addEventListener('click', () => {
        const songIndex = index % songs.length;
        loadSong(songIndex);
        playSong();
    });
});

// Navigation links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// Search functionality
const searchInput = document.querySelector('.search-box input');
searchInput?.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    console.log('Search:', searchTerm);
});

// ============================================
// INITIALIZATION
// ============================================

function initPlayer() {
    loadSong(playerState.currentSongIndex);
    setupWaveform();
    updatePlayIcon();
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPlayer);
} else {
    initPlayer();
}
