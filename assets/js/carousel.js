document.querySelectorAll('button[data-carousel-playback]').forEach((button) => {
    const target = document.getElementById(button.getAttribute('aria-controls'));
    if (!target || !window.bootstrap?.Carousel) {
        return;
    }

    const carousel = window.bootstrap.Carousel.getOrCreateInstance(target, { pause: false });
    let playing = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function updatePlayback() {
        if (playing) {
            carousel.cycle();
        } else {
            carousel.pause();
        }
        button.textContent = playing ? 'Pause slideshow' : 'Play slideshow';
    }

    button.addEventListener('click', () => {
        playing = !playing;
        updatePlayback();
    });

    updatePlayback();
    button.hidden = false;
});
