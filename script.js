document.addEventListener('DOMContentLoaded', function() {
    // Normal animation: fade in sections on scroll
    const sections = document.querySelectorAll('section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.5s, transform 0.5s';
        observer.observe(section);
    });

    // Hype animation: particle effect on button click
    const btn = document.querySelector('.btn');
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        createParticles(e.clientX, e.clientY);
    });

    function createParticles(x, y) {
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            document.body.appendChild(particle);
            setTimeout(() => {
                particle.remove();
            }, 1000);
        }
    }
});

// Add CSS for particles
const style = document.createElement('style');
style.textContent = `
    .particle {
        position: absolute;
        width: 10px;
        height: 10px;
        background-color: #FFD700;
        border-radius: 50%;
        pointer-events: none;
        animation: explode 1s ease-out forwards;
    }
    @keyframes explode {
        0% {
            transform: scale(1);
            opacity: 1;
        }
        100% {
            transform: scale(0);
            opacity: 0;
            transform: translate(var(--x), var(--y)) scale(0);
        }
    }
`;
document.head.appendChild(style);

// Set random directions for particles
document.addEventListener('animationstart', function(e) {
    if (e.animationName === 'explode') {
        const particle = e.target;
        const angle = Math.random() * 2 * Math.PI;
        const distance = Math.random() * 100 + 50;
        particle.style.setProperty('--x', Math.cos(angle) * distance + 'px');
        particle.style.setProperty('--y', Math.sin(angle) * distance + 'px');
    }
});