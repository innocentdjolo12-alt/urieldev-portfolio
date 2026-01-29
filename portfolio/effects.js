// Effets spéciaux et animations

document.addEventListener('DOMContentLoaded', function() {
    // Initialisation des effets
    initParticles();
    initScrollAnimations();
    addHoverEffects();
    addWaveEffect();
});

// Effet de particules
function initParticles() {
    // Vérifier si particles.js est chargé
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: { value: 80, density: { enable: true, value_area: 800 } },
                color: { value: getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() },
                shape: { type: 'circle' },
                opacity: {
                    value: 0.5,
                    random: true,
                    anim: { enable: true, speed: 1, opacity_min: 0.1, sync: false }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: { enable: true, speed: 2, size_min: 0.1, sync: false }
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: getComputedStyle(document.documentElement).getPropertyValue('--accent').trim(),
                    opacity: 0.2,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 1,
                    direction: 'none',
                    random: false,
                    straight: false,
                    out_mode: 'out',
                    bounce: false
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: { enable: true, mode: 'grab' },
                    onclick: { enable: true, mode: 'push' },
                    resize: true
                },
                modes: {
                    grab: { distance: 140, line_linked: { opacity: 1 } },
                    push: { particles_nb: 4 }
                }
            },
            retina_detect: true
        });
    }
}

// Animation au défilement
function initScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optionnel : arrêter d'observer après l'affichage
                // observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    fadeElements.forEach(element => {
        observer.observe(element);
    });
}

// Effets de survol
function addHoverEffects() {
    // Ajouter la classe aux boutons
    document.querySelectorAll('.btn').forEach(btn => {
        if (!btn.classList.contains('btn-special')) {
            btn.classList.add('btn-special');
        }
    });

    // Ajouter la classe aux icônes
    document.querySelectorAll('iconify-icon').forEach(icon => {
        icon.classList.add('icon-glow');
    });

    // Ajouter l'effet de rebond aux cartes
    document.querySelectorAll('.card').forEach(card => {
        card.classList.add('card-hover');
    });
}

// Effet de vague animée
function addWaveEffect() {
    const footer = document.querySelector('footer');
    if (footer) {
        const waveContainer = document.createElement('div');
        waveContainer.className = 'wave-container';
        const wave = document.createElement('div');
        wave.className = 'wave';
        waveContainer.prepend(wave);
        footer.prepend(waveContainer);
    }
}

// Effet de confettis au clic sur les boutons principaux
document.addEventListener('click', function(e) {
    if (e.target.closest('.btn-primary')) {
        createConfetti(e);
    }
});

function createConfetti(e) {
    const btn = e.target.closest('.btn-primary');
    const rect = btn.getBoundingClientRect();
    
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            background: ${getRandomColor()};
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top}px;
            transform: translate(-50%, -50%);
            animation: confetti 2s ease-out forwards;
        `;
        
        document.body.appendChild(confetti);
        
        // Supprimer après l'animation
        setTimeout(() => {
            confetti.remove();
        }, 2000);
    }
}

function getRandomColor() {
    const colors = [
        '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEEAD',
        '#D4A5A5', '#9B786F', '#E8C07D', '#9CEC5B', '#FF6B35'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Ajouter le style pour les confettis
const style = document.createElement('style');
style.textContent = `
    @keyframes confetti {
        0% { transform: translate(0, 0) rotate(0deg); opacity: 1; }
        100% { 
            transform: translate(
                ${Math.random() * 400 - 200}px, 
                ${window.innerHeight}px
            ) rotate(${Math.random() * 360}deg); 
            opacity: 0; 
        }
    }
`;
document.head.appendChild(style);
