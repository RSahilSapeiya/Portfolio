document.addEventListener('DOMContentLoaded', () => {

    // 1. Typing Effect Logic
    const texts = [
        "Cybersecurity Enthusiast", 
        "Ethical Hacking Learner", 
        "Quantum Cryptography Researcher"
    ];
    let count = 0;
    let index = 0;
    let currentText = '';
    let letter = '';
    const typingElement = document.querySelector('.typing-text');
    let isDeleting = false;

    function type() {
        if(count === texts.length) {
            count = 0;
        }
        currentText = texts[count];

        if(isDeleting) {
            letter = currentText.slice(0, --index);
        } else {
            letter = currentText.slice(0, ++index);
        }

        typingElement.textContent = letter;

        let typeSpeed = 100;
        if(isDeleting) {
            typeSpeed /= 2;
        }

        if(!isDeleting && letter.length === currentText.length) {
            typeSpeed = 2000; // Pause at end of word
            isDeleting = true;
        } else if(isDeleting && letter.length === 0) {
            isDeleting = false;
            count++;
            typeSpeed = 500; // Pause before typing new word
        }
        setTimeout(type, typeSpeed);
    }
    
    // Start typing effect
    setTimeout(type, 1000);

    // 2. Scroll Reveal Observer
    const revealElements = document.querySelectorAll('.reveal');
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if(!entry.isIntersecting) {
                return;
            }
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // 3. Glitch Effect on Hover for Buttons (Optional Enhancement)
    const btnGlitches = document.querySelectorAll('.cyber-btn');
    btnGlitches.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            btn.classList.add('glitching');
            setTimeout(() => btn.classList.remove('glitching'), 300);
        });
    });

    // 4. Mobile Menu Toggle (Basic setup)
    const hamburger = document.querySelector('.hamburger');
    const navLinksList = document.querySelector('.nav-links');
    
    if(hamburger) {
        hamburger.addEventListener('click', () => {
            // For a simple toggle, we can just switch the 'display' from css using inline styles or a class
            if(navLinksList.style.display === 'flex') {
                navLinksList.style.display = 'none';
            } else {
                navLinksList.style.display = 'flex';
                navLinksList.style.flexDirection = 'column';
                navLinksList.style.position = 'absolute';
                navLinksList.style.top = '80px';
                navLinksList.style.left = '0';
                navLinksList.style.width = '100%';
                navLinksList.style.background = 'rgba(6, 9, 14, 0.95)';
                navLinksList.style.padding = '20px 0';
                navLinksList.style.borderBottom = '1px solid var(--primary-dim)';
            }
        });
    }

    // 5. Close menu on link click (mobile)
    const navLinks = document.querySelectorAll('.nav-links li a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if(window.innerWidth <= 768) {
                navLinksList.style.display = 'none';
            }
        });
    });

    // 6. Particle Network Background
    const canvas = document.getElementById('bg-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        
        let width, height;
        let particles = [];
        
        function resizeCanvas() {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        }
        
        resizeCanvas();
        window.addEventListener('resize', () => {
            resizeCanvas();
            initParticles();
        });
        
        const mouse = { x: null, y: null };
        window.addEventListener('mousemove', (e) => {
            mouse.x = e.x;
            mouse.y = e.y;
        });
        
        window.addEventListener('mouseout', () => {
            mouse.x = null;
            mouse.y = null;
        });
        
        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.size = Math.random() * 2 + 1;
                this.speedX = Math.random() * 1 - 0.5;
                this.speedY = Math.random() * 1 - 0.5;
                // using primary var color or similar
                this.color = 'rgba(0, 255, 102, 0.5)'; 
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                
                // Interaction with mouse
                if (mouse.x != null && mouse.y != null) {
                    let dx = mouse.x - this.x;
                    let dy = mouse.y - this.y;
                    let distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < 120) {
                        this.x -= dx / 30;
                        this.y -= dy / 30;
                    }
                }
                
                // Bounds
                if (this.x < 0 || this.x > width) this.speedX *= -1;
                if (this.y < 0 || this.y > height) this.speedY *= -1;
            }
            draw() {
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        
        function initParticles() {
            particles = [];
            let numParticles = Math.floor((width * height) / 10000); // adjust density
            for (let i = 0; i < numParticles; i++) {
                particles.push(new Particle());
            }
        }
        
        function animateParticles() {
            ctx.clearRect(0, 0, width, height);
            
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();
                
                // Draw lines between nearby particles
                for (let j = i; j < particles.length; j++) {
                    let dx = particles[i].x - particles[j].x;
                    let dy = particles[i].y - particles[j].y;
                    let distance = Math.sqrt(dx * dx + dy * dy);
                    
                    if (distance < 100) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(0, 255, 102, ${1 - distance/100})`;
                        ctx.lineWidth = 0.5;
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animateParticles);
        }
        
        initParticles();
        animateParticles();
    }

    // 7. Custom Cursor
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    
    if (window.matchMedia("(pointer: fine)").matches && cursorDot && cursorOutline) {
        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;
            
            // Instantly follow
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;
            
            // Add a slight delay effect to the outline using CSS transition (on position? no, actually we can just animate it in JS, but direct matching is fine if we want simple dot+circle). Let's just snap to pos.
            // Using animate API for smoother delay:
            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 500, fill: "forwards" });
        });
        
        // Add hover effect for interactive elements
        const interactables = document.querySelectorAll('a, button, .project-card, .term-btn, .contact-card');
        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorOutline.classList.add('hover');
            });
            el.addEventListener('mouseleave', () => {
                cursorOutline.classList.remove('hover');
            });
        });
    }
});
