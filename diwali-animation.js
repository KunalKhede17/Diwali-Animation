// Fireworks Animation
const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Resize canvas on window resize
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Firework particle class
class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.velocity = {
            x: (Math.random() - 0.5) * 8,
            y: (Math.random() - 0.5) * 8
        };
        this.alpha = 1;
        this.decay = Math.random() * 0.015 + 0.015;
        this.radius = Math.random() * 3 + 2;
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.restore();
    }

    update() {
        this.velocity.y += 0.1; // gravity
        this.x += this.velocity.x;
        this.y += this.velocity.y;
        this.alpha -= this.decay;
    }
}

// Firework class
class Firework {
    constructor(x, y, targetY) {
        this.x = x;
        this.y = y;
        this.targetY = targetY;
        this.particles = [];
        this.exploded = false;
        this.velocity = -8;
        this.colors = [
            '#FF6B35',
            '#F7931E',
            '#FFD700',
            '#FF1493',
            '#00CED1',
            '#32CD32',
            '#FF69B4',
            '#9370DB'
        ];
        this.color = this.colors[Math.floor(Math.random() * this.colors.length)];
    }

    draw() {
        if (!this.exploded) {
            ctx.beginPath();
            ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
            
            // Trail effect
            ctx.beginPath();
            ctx.moveTo(this.x, this.y);
            ctx.lineTo(this.x, this.y + 10);
            ctx.strokeStyle = this.color;
            ctx.lineWidth = 2;
            ctx.stroke();
        }
    }

    update() {
        if (!this.exploded) {
            this.y += this.velocity;
            
            if (this.y <= this.targetY) {
                this.explode();
            }
        }
    }

    explode() {
        this.exploded = true;
        const particleCount = Math.random() * 100 + 80;
        
        for (let i = 0; i < particleCount; i++) {
            this.particles.push(new Particle(this.x, this.y, this.color));
        }
    }
}

// Fireworks array
let fireworks = [];
let particles = [];

// Create firework
function createFirework() {
    const x = Math.random() * canvas.width;
    const y = canvas.height;
    const targetY = Math.random() * canvas.height * 0.4 + 50;
    
    fireworks.push(new Firework(x, y, targetY));
}

// Animation loop
function animate() {
    ctx.fillStyle = 'rgba(10, 0, 51, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Update and draw fireworks
    fireworks.forEach((firework, index) => {
        firework.draw();
        firework.update();

        if (firework.exploded) {
            firework.particles.forEach((particle, pIndex) => {
                particle.draw();
                particle.update();

                if (particle.alpha <= 0) {
                    firework.particles.splice(pIndex, 1);
                }
            });

            if (firework.particles.length === 0) {
                fireworks.splice(index, 1);
            }
        }
    });

    requestAnimationFrame(animate);
}

// Start animation
animate();

// Create fireworks at intervals
setInterval(createFirework, 800);

// Create initial burst
for (let i = 0; i < 3; i++) {
    setTimeout(createFirework, i * 300);
}

// Sparkle effect
function createSparkles() {
    const sparklesContainer = document.querySelector('.sparkles');
    
    setInterval(() => {
        const sparkle = document.createElement('div');
        sparkle.style.position = 'absolute';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.width = Math.random() * 4 + 2 + 'px';
        sparkle.style.height = sparkle.style.width;
        sparkle.style.backgroundColor = '#FFD700';
        sparkle.style.borderRadius = '50%';
        sparkle.style.boxShadow = '0 0 10px #FFD700';
        sparkle.style.animation = 'sparkleAnim 2s ease-out forwards';
        
        sparklesContainer.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.remove();
        }, 2000);
    }, 200);
}

// Add sparkle animation to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes sparkleAnim {
        0% {
            opacity: 1;
            transform: scale(0) translateY(0);
        }
        50% {
            opacity: 1;
        }
        100% {
            opacity: 0;
            transform: scale(1.5) translateY(-50px);
        }
    }
`;
document.head.appendChild(style);

// Start sparkles
createSparkles();

// Click to create firework
canvas.addEventListener('click', (e) => {
    const x = e.clientX;
    const targetY = e.clientY;
    fireworks.push(new Firework(x, canvas.height, targetY));
});

// Add floating oil lamps (additional effect)
function createFloatingLamps() {
    const container = document.querySelector('.container');
    
    setInterval(() => {
        if (Math.random() > 0.7) {
            const lamp = document.createElement('div');
            lamp.style.position = 'absolute';
            lamp.style.left = Math.random() * 100 + '%';
            lamp.style.bottom = '-30px';
            lamp.style.width = '20px';
            lamp.style.height = '20px';
            lamp.style.background = 'radial-gradient(circle, #FFD700, #FF6B35)';
            lamp.style.borderRadius = '50%';
            lamp.style.boxShadow = '0 0 20px #FFD700, 0 0 40px #FF6B35';
            lamp.style.animation = 'floatUp 8s linear forwards';
            lamp.style.opacity = '0.8';
            lamp.style.zIndex = '2';
            
            container.appendChild(lamp);
            
            setTimeout(() => {
                lamp.remove();
            }, 8000);
        }
    }, 1000);
}

// Add float up animation
const floatStyle = document.createElement('style');
floatStyle.textContent = `
    @keyframes floatUp {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.8;
        }
        100% {
            transform: translateY(-${window.innerHeight + 50}px) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(floatStyle);

// Start floating lamps
createFloatingLamps();

console.log('🪔 Happy Diwali! 🪔 Click anywhere to create fireworks!');
