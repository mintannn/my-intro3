document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Reveal Animation
    const reveals = document.querySelectorAll('.reveal');
    
    const revealOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1
    });

    reveals.forEach(reveal => {
        revealOnScroll.observe(reveal);
    });

    // 2. Typing Animation for Hero
    const textElement = document.getElementById('typing-text');
    const text = 'AI is a partner for possibilities...';
    let index = 0;

    function typeEffect() {
        if (index < text.length) {
            textElement.textContent += text.charAt(index);
            index++;
            setTimeout(typeEffect, 100);
        }
    }
    
    textElement.textContent = '';
    setTimeout(typeEffect, 1000);

    // 3. Grid Background Parallax
    const gridBg = document.querySelector('.grid-bg');
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        gridBg.style.transform = `translateY(${scrolled * 0.1}px)`;
    });

    // 4. Smooth Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 5. Retro Box Content Update (Simulated)
    const boxInner = document.querySelector('.box-inner');
    const messages = [
        'EXPLORING...',
        'ANALYZING WEB3...',
        'AI CORE STABLE',
        'SYSTEM READY',
        'MINTA.EXE ACTIVE'
    ];
    let msgIndex = 0;

    setInterval(() => {
        boxInner.textContent = messages[msgIndex];
        msgIndex = (msgIndex + 1) % messages.length;
    }, 2000);
});
