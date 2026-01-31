
document.addEventListener('DOMContentLoaded', () => {
    new App();
});

class App {
    constructor() {
        this.initSmoothScroll();
        this.initScrollReveal();
        this.initBackground();
        this.initTypewriter();
    }

    initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = anchor.getAttribute('href');
                if (!targetId || targetId === '#') return;

                const target = document.querySelector(targetId);
                target?.scrollIntoView({ behavior: 'smooth' });
            });
        });
    }

    initScrollReveal() {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            },
            { threshold: 0.1 }
        );

        // Elements to observe can be added here dynamically or via class query
        // document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
    }

    initBackground() {
        const canvas = document.getElementById('space-canvas');
        if (canvas) {
            new Starfield(canvas);
        }

        const matrixCanvas = document.getElementById('matrix-canvas');
        if (matrixCanvas) {
            new MatrixEffect(matrixCanvas);
        }

        const networkCanvas = document.getElementById('network-canvas');
        if (networkCanvas) {
            new GalaxySpiralEffect(networkCanvas);
        }

        const techCanvas = document.getElementById('tech-canvas');
        if (techCanvas) {
            new CyberWavesEffect(techCanvas);
        }

        const contactCanvas = document.getElementById('contact-canvas');
        if (contactCanvas) {
            new ConnectivityEffect(contactCanvas);
        }
    }

    initTypewriter() {
        const el = document.querySelector('.typing-text');
        if (el) {
            new Typewriter(el, [
                "Digital Architect",
                "Ethical Hacker",
                "Cisco Network Eng.",
                "Python Dev",
                "C++ Specialist"
            ]);
        }
    }
}

class Typewriter {
    constructor(element, words) {
        this.element = element;
        this.words = words;
        this.txt = '';
        this.wordIndex = 0;
        this.isDeleting = false;
        this.type();
    }

    type() {
        const current = this.wordIndex % this.words.length;
        const fullTxt = this.words[current];

        if (this.isDeleting) {
            this.txt = fullTxt.substring(0, this.txt.length - 1);
        } else {
            this.txt = fullTxt.substring(0, this.txt.length + 1);
        }

        this.element.textContent = this.txt;

        let typeSpeed = 100;
        if (this.isDeleting) typeSpeed /= 2;

        if (!this.isDeleting && this.txt === fullTxt) {
            typeSpeed = 2000;
            this.isDeleting = true;
        } else if (this.isDeleting && this.txt === '') {
            this.isDeleting = false;
            this.wordIndex++;
            typeSpeed = 500;
        }

        setTimeout(() => this.type(), typeSpeed);
    }
}

class Starfield {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.stars = [];
        this.numStars = 100;
        this.mouse = { x: null, y: null, radius: 200 };

        this.resize();
        this.createStars();
        this.addListeners();
        this.animate();
    }

    addListeners() {
        window.addEventListener('resize', () => this.resize());
        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.x;
            this.mouse.y = e.y;
        });
    }

    resize() {
        this.width = this.canvas.width = window.innerWidth;
        this.height = this.canvas.height = window.innerHeight;
    }

    createStars() {
        this.stars = [];
        for (let i = 0; i < this.numStars; i++) {
            this.stars.push({
                x: Math.random() * this.width,
                y: Math.random() * this.height,
                size: Math.random() * 2 + 0.5,
                speedX: (Math.random() - 0.5) * 0.5,
                speedY: (Math.random() - 0.5) * 0.5,
                color: Math.random() > 0.8 ? '#00f3ff' : '#ffffff'
            });
        }
    }

    updateStar(star) {
        star.x += star.speedX;
        star.y += star.speedY;

        if (star.x < 0 || star.x > this.width) star.speedX *= -1;
        if (star.y < 0 || star.y > this.height) star.speedY *= -1;

        const dx = this.mouse.x - star.x;
        const dy = this.mouse.y - star.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < this.mouse.radius) {
            if (this.mouse.x < star.x && star.x < this.width - 10) star.x += 2;
            if (this.mouse.x > star.x && star.x > 10) star.x -= 2;
            if (this.mouse.y < star.y && star.y < this.height - 10) star.y += 2;
            if (this.mouse.y > star.y && star.y > 10) star.y -= 2;
        }
    }

    drawConnections() {
        const threshold = 150;
        for (let i = 0; i < this.stars.length; i++) {
            for (let j = i; j < this.stars.length; j++) {
                const dx = this.stars[i].x - this.stars[j].x;
                const dy = this.stars[i].y - this.stars[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < threshold) {
                    const opacity = 1 - (dist / threshold);
                    this.ctx.strokeStyle = `rgba(0, 243, 255, ${opacity * 0.2})`;
                    this.ctx.lineWidth = 1;
                    this.ctx.beginPath();
                    this.ctx.moveTo(this.stars[i].x, this.stars[i].y);
                    this.ctx.lineTo(this.stars[j].x, this.stars[j].y);
                    this.ctx.stroke();
                }
            }
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.width, this.height);

        this.drawConnections();

        this.stars.forEach(star => {
            this.updateStar(star);
            this.ctx.fillStyle = star.color;
            this.ctx.beginPath();
            this.ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            this.ctx.fill();
        });

        requestAnimationFrame(() => this.animate());
    }
}

class MatrixEffect {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.resize();
        this.columns = Math.floor(this.width / 20);
        this.drops = [];
        this.chars = "アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポ1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ";

        for (let i = 0; i < this.columns; i++) {
            this.drops[i] = Math.random() * -100; // Start above screen
        }

        window.addEventListener('resize', () => {
            this.resize();
            this.columns = Math.floor(this.width / 20);
            this.drops = []; // Reset on resize
            for (let i = 0; i < this.columns; i++) {
                this.drops[i] = Math.random() * -100;
            }
        });

        this.animate();
    }

    resize() {
        this.width = this.canvas.width = this.canvas.parentElement.offsetWidth;
        this.height = this.canvas.height = this.canvas.parentElement.offsetHeight;
    }

    animate() {
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        this.ctx.fillRect(0, 0, this.width, this.height);

        this.ctx.fillStyle = '#00f3ff';
        this.ctx.font = '15px monospace';

        for (let i = 0; i < this.drops.length; i++) {
            const text = this.chars.charAt(Math.floor(Math.random() * this.chars.length));
            this.ctx.fillText(text, i * 20, this.drops[i] * 20);

            if (this.drops[i] * 20 > this.height && Math.random() > 0.975) {
                this.drops[i] = 0;
            }

            this.drops[i]++;
        }

        requestAnimationFrame(() => this.animate());
    }
}

class NetworkEffect {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.resize();
        this.particles = [];
        this.numParticles = 60;

        this.createParticles();

        window.addEventListener('resize', () => {
            this.resize();
            this.createParticles();
        });

        this.animate();
    }

    resize() {
        this.width = this.canvas.width = this.canvas.parentElement.offsetWidth;
        this.height = this.canvas.height = this.canvas.parentElement.offsetHeight;
    }

    createParticles() {
        this.particles = [];
        for (let i = 0; i < this.numParticles; i++) {
            this.particles.push({
                x: Math.random() * this.width,
                y: Math.random() * this.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 2 + 1
            });
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.width, this.height);

        // Update and draw particles
        this.particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > this.width) p.vx *= -1;
            if (p.y < 0 || p.y > this.height) p.vy *= -1;

            this.ctx.fillStyle = 'rgba(189, 0, 255, 0.5)'; // Accent secondary color
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fill();
        });

        // Draw connections
        this.ctx.strokeStyle = 'rgba(189, 0, 255, 0.1)';
        this.ctx.lineWidth = 1;

        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const dx = this.particles[i].x - this.particles[j].x;
                const dy = this.particles[i].y - this.particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 150) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
                    this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
                    this.ctx.stroke();
                }
            }
        }

        requestAnimationFrame(() => this.animate());
    }
}

class TechGridEffect {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.resize();
        this.offset = 0;

        window.addEventListener('resize', () => this.resize());
        this.animate();
    }

    resize() {
        this.width = this.canvas.width = this.canvas.parentElement.offsetWidth;
        this.height = this.canvas.height = this.canvas.parentElement.offsetHeight;
    }

    animate() {
        this.ctx.clearRect(0, 0, this.width, this.height);

        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
        this.ctx.lineWidth = 1;

        const gridSize = 40;

        // Vertical lines
        for (let x = 0; x < this.width; x += gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, this.height);
            this.ctx.stroke();
        }

        // Horizontal lines (moving)
        this.offset = (this.offset + 0.2) % gridSize;
        for (let y = this.offset; y < this.height; y += gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.width, y);
            this.ctx.stroke();
        }

        requestAnimationFrame(() => this.animate());
    }
}

class GalaxySpiralEffect {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.resize();
        this.particles = [];
        this.numParticles = 100;
        this.center = { x: this.width / 2, y: this.height / 2 };

        for (let i = 0; i < this.numParticles; i++) {
            this.particles.push(this.createParticle());
        }

        window.addEventListener('resize', () => {
            this.resize();
            this.center = { x: this.width / 2, y: this.height / 2 };
        });

        this.animate();
    }

    resize() {
        this.width = this.canvas.width = this.canvas.parentElement.offsetWidth;
        this.height = this.canvas.height = this.canvas.parentElement.offsetHeight;
    }

    createParticle() {
        return {
            angle: Math.random() * Math.PI * 2,
            radius: Math.random() * 300,
            speed: Math.random() * 0.02 + 0.005,
            size: Math.random() * 2 + 1,
            color: `hsl(${Math.random() * 60 + 260}, 100%, 70%)` // Purple/Violet range
        };
    }

    animate() {
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.1)'; // Trail effect
        this.ctx.fillRect(0, 0, this.width, this.height);

        this.particles.forEach(p => {
            // Spiral movement
            p.angle += p.speed;
            p.radius += 0.2; // Slowly expand

            // Reset if too far
            if (p.radius > Math.max(this.width, this.height) / 1.5) {
                p.radius = 0;
            }

            const x = this.center.x + Math.cos(p.angle) * p.radius;
            const y = this.center.y + Math.sin(p.angle) * p.radius;

            this.ctx.fillStyle = p.color;
            this.ctx.beginPath();
            this.ctx.arc(x, y, p.size, 0, Math.PI * 2);
            this.ctx.fill();
        });

        requestAnimationFrame(() => this.animate());
    }
}

class CyberWavesEffect {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.resize();
        this.increment = 0;

        window.addEventListener('resize', () => this.resize());
        this.animate();
    }

    resize() {
        this.width = this.canvas.width = this.canvas.parentElement.offsetWidth;
        this.height = this.canvas.height = this.canvas.parentElement.offsetHeight;
    }

    animate() {
        this.ctx.clearRect(0, 0, this.width, this.height);

        this.ctx.lineWidth = 2;
        // Electric Blue / Cyan
        this.ctx.strokeStyle = 'rgba(0, 243, 255, 0.3)';

        const frequency = 0.01;
        const amplitude = 50;

        // Multiple waves
        for (let i = 0; i < 5; i++) {
            this.ctx.beginPath();
            for (let x = 0; x < this.width; x++) {
                // Sine wave formula causing motion
                const y = this.height / 2 + Math.sin(x * frequency + this.increment + i) * amplitude * Math.sin(this.increment * 0.1 + i);
                this.ctx.lineTo(x, y);
            }
            this.ctx.stroke();
        }

        this.increment += 0.05;
        requestAnimationFrame(() => this.animate());
    }
}

class ConnectivityEffect {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.resize();
        this.nodes = [];
        this.numNodes = 40;

        for (let i = 0; i < this.numNodes; i++) {
            this.nodes.push({
                x: Math.random() * this.width,
                y: Math.random() * this.height,
                vx: (Math.random() - 0.5) * 2, // Fast movement
                vy: (Math.random() - 0.5) * 2
            });
        }

        window.addEventListener('resize', () => this.resize());
        this.animate();
    }

    resize() {
        this.width = this.canvas.width = this.canvas.parentElement.offsetWidth;
        this.height = this.canvas.height = this.canvas.parentElement.offsetHeight;
    }

    animate() {
        this.ctx.clearRect(0, 0, this.width, this.height);

        this.nodes.forEach(node => {
            node.x += node.vx;
            node.y += node.vy;

            // Bounce
            if (node.x < 0 || node.x > this.width) node.vx *= -1;
            if (node.y < 0 || node.y > this.height) node.vy *= -1;

            // Draw Node
            this.ctx.fillStyle = '#ff9100'; // Orange/Gold
            this.ctx.beginPath();
            this.ctx.arc(node.x, node.y, 3, 0, Math.PI * 2);
            this.ctx.fill();
        });

        // Connect
        this.ctx.strokeStyle = 'rgba(255, 145, 0, 0.2)';
        this.ctx.lineWidth = 1;
        for (let i = 0; i < this.nodes.length; i++) {
            for (let j = i + 1; j < this.nodes.length; j++) {
                const dist = Math.hypot(this.nodes[i].x - this.nodes[j].x, this.nodes[i].y - this.nodes[j].y);
                if (dist < 150) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(this.nodes[i].x, this.nodes[i].y);
                    this.ctx.lineTo(this.nodes[j].x, this.nodes[j].y);
                    this.ctx.stroke();
                }
            }
        }

        requestAnimationFrame(() => this.animate());
    }
}
