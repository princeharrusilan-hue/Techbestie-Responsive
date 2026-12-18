const menu = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? 'Close' : 'Menu';
    links.classList.toggle('expanded', open);
}
menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', event => {
    if (!menu.contains(event.target)) setMenu(false);
});
matchMedia('(max-width: 800px)').addEventListener('change', () => setMenu(false));

if (document.querySelector('.carousel-image-holder')) {
    // IMAGE CAROUSEL
    const images = [
    { src: 'Resources/Food Website.png', label: 'Food Website', alt: 'Food Website' },
    { src: 'Resources/Pet Care Website.png', label: 'Pet Care', alt: 'Pet Care' },
    { src: 'Resources/Music Streaming App.png', label: 'Music App', alt: 'Music App' },
    { src: 'Resources/IT SUPPORT SERVICES.png', label: 'IT Support', alt: 'IT Support' },
    { src: 'Resources/Valcon-data-analytics.jpg', label: 'Data Analytics', alt: 'Data Analytics' }
    ];

    let currentIndex = 0;

    const prevElement = document.getElementById('carousel-prev');
    const imageElement = document.getElementById('carousel-image');
    const nextElement = document.getElementById('carousel-next');
    const labelElement = document.querySelector('.carousel-label');
    const arrows = document.querySelectorAll('.carousel-arrow');

    function updateCarousel(index) {
    const prevIndex = (index - 1 + images.length) % images.length;
    const nextIndex = (index + 1) % images.length;

    prevElement.src = images[prevIndex].src;
    prevElement.alt = images[prevIndex].alt;
    prevElement.className = 'carousel-side left';
    imageElement.src = images[index].src;
    imageElement.alt = images[index].alt;
    imageElement.className = 'carousel-center';
    nextElement.src = images[nextIndex].src;
    nextElement.alt = images[nextIndex].alt;
    nextElement.className = 'carousel-side right';
    labelElement.textContent = images[index].label;
    }

    function slide(direction) {
    // Add slide animation classes
    if (direction === 'left') {
        imageElement.classList.add('slide-left');
        prevElement.classList.add('slide-left');
        nextElement.classList.add('slide-left');
    } else {
        imageElement.classList.add('slide-right');
        prevElement.classList.add('slide-right');
        nextElement.classList.add('slide-right');
    }
    setTimeout(() => {
        // Remove slide classes and update images
        imageElement.classList.remove('slide-left', 'slide-right');
        prevElement.classList.remove('slide-left', 'slide-right');
        nextElement.classList.remove('slide-left', 'slide-right');
        updateCarousel(currentIndex);
    }, 100);
    }

    // Initialize label and images on page load
    updateCarousel(currentIndex);

    arrows[0].addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    slide('left');
    });

    arrows[1].addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % images.length;
    slide('right');
    });


    const gallery = document.querySelector('.part3-card');
    gallery.onkeydown = event => {
        if (event.key === 'ArrowRight') arrows[1].click();
        if (event.key === 'ArrowLeft') arrows[0].click();
    };
    const holder = document.querySelector('.carousel-image-holder');
    let start;
    holder.onpointerdown = e => {
        if (e.pointerType !== 'mouse') start = e.clientX;
    };
    holder.onpointercancel = () => start = undefined;
    holder.onpointerup = e => {
        if (Math.abs(e.clientX - start) > 45) arrows[e.clientX < start ? 1 : 0].click();
        start = undefined;
    };

    const reviews = document.querySelector('.reviews');
    const previous = document.querySelector('.prev-btn');
    const next = document.querySelector('.next-btn');
    function updateButtons() {
        previous.disabled = reviews.scrollLeft < 2;
        next.disabled = reviews.scrollLeft + reviews.clientWidth >= reviews.scrollWidth - 2;
    }
    function move(step) {
        reviews.scrollBy({left: step * (reviews.children[1].offsetLeft - reviews.children[0].offsetLeft)});
    }
    previous.onclick = () => move(-1);
    next.onclick = () => move(1);
    reviews.addEventListener('scroll', updateButtons);
    new ResizeObserver(updateButtons).observe(reviews);
    updateButtons();
}

const request = document.getElementById('myModal');
let lastTrigger;
function showPanel(panel) {
    lastTrigger = document.activeElement;
    panel.style.display = panel === request ? 'flex' : 'block';
    panel.scrollTop = 0;
    panel.querySelector('button[aria-label="Close"]').focus();
}
if (request) {
    document.getElementById('openModal').onclick = () => showPanel(request);
    document.getElementById('closeModal').onclick = () => closeModal(request.id);
    if (location.hash === '#request') showPanel(request);
}
document.querySelectorAll('.card[role="button"]').forEach(card => {
    card.onkeydown = event => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            card.click();
        }
    };
});
document.addEventListener('keydown', event => {
    const panel = document.querySelector('.modal[style*="block"],.modal-request[style*="flex"]');
    if (event.key === 'Escape') {
        if (panel) closeModal(panel.id);
        else if (links.classList.contains('expanded')) { setMenu(false); menu.focus(); }
    }
    if (panel && event.key === 'Tab') {
        const items = Array.from(panel.querySelectorAll('a[href],button,input,select,textarea')).filter(x => x.offsetWidth && !x.disabled);
        const first = items[0], last = items.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
});
document.addEventListener('click', event => {
    if (event.target.matches('.modal,.modal-request')) closeModal(event.target.id);
});

// AUTO COUNTER PART 4
document.addEventListener('DOMContentLoaded', () => {
    if (!document.querySelector('.stat-number1')) return;
    const counters = {
        clients: document.querySelector('.stat-number1'),
        certifications: document.querySelector('.stat-number2'),
        countries: document.querySelector('.stat-number3')
    };

    // Set target values for each counter
    const targets = {
        clients: 1000,
        certifications: 12,
        countries: 10
    };

    let hasAnimated = false; // Flag to ensure animation only runs once

    // Function to check if an element is in viewport
    const isInViewport = (element) => {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    };

    // Function to animate all counters simultaneously
    const animateCounters = () => {
        const duration = 2000; // Total animation duration in milliseconds
        const fps = 60; // Frames per second
        const frames = duration * fps / 1000; // Total number of frames
        let frame = 0;

        // Function to calculate the current value using easing
        const easeOutQuart = (x) => 1 - Math.pow(1 - x, 4);

        const animate = () => {
            // Calculate progress (0 to 1)
            const progress = frame / frames;
            const easedProgress = easeOutQuart(progress);

            // Update all counters
            Object.entries(counters).forEach(([key, element]) => {
                const target = targets[key];
                const current = Math.round(easedProgress * target);

                // Update the element's content with appropriate formatting
                if (key === 'clients' || key === 'countries') {
                    element.innerHTML = `${current}<span class="seperate-color">+</span>`;
                } else {
                    element.textContent = current;
                }
            });

            // Continue animation if not complete
            if (frame < frames) {
                frame++;
                requestAnimationFrame(animate);
            }
        };

        // Start the animation
        animate();
    };

    // Function to start all animations
    const startAnimations = () => {
        if (!hasAnimated) {
            animateCounters();
            hasAnimated = true;
        }
    };

    // Scroll event listener
    window.addEventListener('scroll', () => {
        // Check if any counter is in viewport
        if (!hasAnimated && (isInViewport(counters.clients) ||
            isInViewport(counters.certifications) ||
            isInViewport(counters.countries))) {
            startAnimations();
        }
    });

    // Check initial state in case elements are already in viewport
    if (!hasAnimated && (isInViewport(counters.clients) ||
        isInViewport(counters.certifications) ||
        isInViewport(counters.countries))) {
        startAnimations();
    }
});

// Initialize audio context and track user interaction
let audioContext;
let hasInteracted = false;

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Create audio context
    try {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    } catch(e) {
        console.log('Web Audio API not supported.');
    }

    // Mark user interaction
    document.addEventListener('click', function initAudio() {
        hasInteracted = true;
        document.removeEventListener('click', initAudio);
    });

    // Set up play button handler
    const playButton = document.getElementById('play-zack-audio');
    const audio = document.getElementById('zack-modal-audio');
    
    if (playButton && audio) {
        playButton.addEventListener('click', function() {
            if (audio.paused) {
                audio.volume = 0.3;
                audio.play();
                playButton.textContent = 'Pause Music';
            } else {
                audio.pause();
                playButton.textContent = 'Play Music';
            }
        });
    }

    // Add click handler for Zack's modal content
    const zackModal = document.getElementById('zack-modal');
    if (zackModal) {
        const modalContent = zackModal.querySelector('.modal-content');
        const audio = document.getElementById('zack-modal-audio');
        
        if (modalContent && audio) {
            modalContent.addEventListener('click', function(event) {
                // Don't trigger if clicking the close button
                if (!event.target.classList.contains('close-modal')) {
                    audio.volume = 0.3;
                    audio.play();
                }
                // Stop event from bubbling to prevent modal close
                event.stopPropagation();
            });
        }
    }
});

function openModal(modalId) {
    var modal = document.getElementById(modalId);
    if (!modal) return;
    
    showPanel(modal);

    // Handle Zack's modal audio
    if (modalId === 'zack-modal') {
        var audio = document.getElementById('zack-modal-audio');
        if (audio) {
            try {
                audio.volume = 0.1;
                audio.currentTime = 0;
                var playPromise = audio.play();
                
                if (playPromise !== undefined) {
                    playPromise.catch(function(error) {
                        console.log("Audio play failed:", error);
                    });
                }
            } catch (error) {
                console.log("Error playing audio:", error);
            }
        }
    }
}

function closeModal(modalId) {
    var modal = document.getElementById(modalId);
    if (!modal) return;
    
    modal.style.display = "none";
    lastTrigger?.focus();

    // Handle Zack's modal audio
    if (modalId === 'zack-modal') {
        var audio = document.getElementById('zack-modal-audio');
        if (audio) {
            try {
                audio.pause();
                audio.currentTime = 0;
            } catch (error) {
                console.log("Error stopping audio:", error);
            }
        }
    }
}

