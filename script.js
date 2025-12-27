document.addEventListener('DOMContentLoaded', () => {

    const musicBtn = document.getElementById('musicBtn');
    const bgMusic = document.getElementById('bgMusic');
    const playlistAudio = document.getElementById('playlistAudio');
    const songCards = document.querySelectorAll('.song-card');
    const specialCard = document.getElementById('specialSong');
    const noBtn = document.getElementById('noBtn');
    const yesBtn = document.querySelector('.btn-choice:not(#noBtn)');
    let isPlaying = false;
    let currentSong = null;

    if (musicBtn && bgMusic) {
        musicBtn.addEventListener('click', () => {
            if (isPlaying) {
                bgMusic.pause();
                musicBtn.textContent = '🎵';
                musicBtn.classList.remove('playing');
            } else {
                bgMusic.volume = 0.2;
                bgMusic.play().catch(() => {});
                musicBtn.textContent = '🎶';
                musicBtn.classList.add('playing');
            }
            isPlaying = !isPlaying;
        });

        bgMusic.volume = 0.2;
    }

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('.story-card').forEach(card => observer.observe(card));

    window.addEventListener('scroll', () => {
        const scrollHint = document.querySelector('.scroll-hint');
        if (scrollHint && window.scrollY > 100) scrollHint.style.opacity = '0';
    });

    window.showHappy = function () {
        stopAllSongs();
        document.getElementById('questionSection')?.classList.add('hidden');
        document.getElementById('happySection')?.classList.add('active');
        if (!isPlaying && musicBtn) musicBtn.click();
        createConfetti();
        setInterval(createHeart, 300);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    function createConfetti() {
        const container = document.getElementById('confettiContainer');
        if (!container) return;
        const colors = ['#b39ddb', '#90caf9', '#ffb3ba', '#bae1ff', '#ffffba', '#baffc9', '#ffdfba'];

        for (let i = 0; i < 60; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 0.5 + 's';
            confetti.style.animationDuration = Math.random() * 2 + 3 + 's';
            container.appendChild(confetti);
            setTimeout(() => confetti.remove(), 4000);
        }
    }

    function createHeart() {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = ['💙', '🤍', '💜', '💗'][Math.floor(Math.random() * 4)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = Math.random() * 2 + 4 + 's';
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 5000);
    }

    if (noBtn && yesBtn) {
        function moveNoButton() {
            const parent = noBtn.parentElement;
            const parentRect = parent.getBoundingClientRect();
            const yesRect = yesBtn.getBoundingClientRect();

            const minY = (yesRect.bottom - parentRect.top) + 30;
            const maxX = parentRect.width - noBtn.offsetWidth;
            const maxY = parentRect.height - noBtn.offsetHeight;

            const randomX = Math.random() * maxX;
            let randomY = minY + Math.random() * (maxY - minY);

            noBtn.style.position = 'absolute';
            noBtn.style.left = randomX + 'px';
            noBtn.style.top = randomY + 'px';
        }

        ['mouseenter','touchstart','click'].forEach(ev => noBtn.addEventListener(ev, moveNoButton));
    }

    document.querySelectorAll('.btn-choice').forEach(btn => {
        btn.addEventListener('click', e => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            for (let i = 0; i < 8; i++) {
                const s = document.createElement('div');
                s.textContent = '✨';
                s.style.position = 'absolute';
                s.style.left = x + 'px';
                s.style.top = y + 'px';
                s.style.animation = 'sparkleOut 1s ease-out forwards';
                btn.appendChild(s);
                setTimeout(() => s.remove(), 1000);
            }
        });
    });

    songCards.forEach(card => {
        card.addEventListener('click', () => {
            const src = card.dataset.song;
            if (!src || !playlistAudio) return;

            if (currentSong === card) {
                playlistAudio.paused ? playlistAudio.play() : playlistAudio.pause();
                card.classList.toggle('playing');
            } else {
                songCards.forEach(c => c.classList.remove('playing'));
                playlistAudio.src = src;
                playlistAudio.volume = 0.3;
                playlistAudio.play().catch(() => {});
                card.classList.add('playing');
                currentSong = card;
                bgMusic?.pause();
                musicBtn?.classList.remove('playing');
                isPlaying = false;
            }
        });
    });

    if (specialCard) {
        specialCard.addEventListener('click', () => {
            const src = specialCard.dataset.song;
            if (!src || !playlistAudio) return;

            if (playlistAudio.src.includes(src)) {
                playlistAudio.paused ? playlistAudio.play() : playlistAudio.pause();
                specialCard.classList.toggle('playing');
            } else {
                songCards.forEach(c => c.classList.remove('playing'));
                playlistAudio.src = src;
                playlistAudio.volume = 0.35;
                playlistAudio.play().catch(() => {});
                specialCard.classList.add('playing');
                currentSong = specialCard;
                bgMusic?.pause();
                musicBtn?.classList.remove('playing');
                isPlaying = false;
            }
        });
    }

    if (playlistAudio) {
        playlistAudio.addEventListener('ended', () => {
            songCards.forEach(c => c.classList.remove('playing'));
            specialCard?.classList.remove('playing');
            currentSong = null;
        });
    }

    window.stopAllSongs = function () {
        if (playlistAudio && !playlistAudio.paused) {
            playlistAudio.pause();
            playlistAudio.currentTime = 0;
        }
        songCards.forEach(c => c.classList.remove('playing'));
        specialCard?.classList.remove('playing');
        currentSong = null;
    };

});