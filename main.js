const canvas = document.getElementById('sparkles');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
let fireworks = [];

class Fireworks {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height;
        this.targetY = Math.random() * (canvas.height / 2);
        this.speed = Math.random() * 3 + 5;
        this.exploded = false;
    }
    update() {
        if (!this.exploded) {
            this.y -= this.speed;
            // Disegna la scia del razzo che sale
            ctx.fillStyle = "white";
            ctx.fillRect(this.x, this.y, 2, 6);

            if (this.y <= this.targetY) {
                this.exploded = true;
                this.explode();
            }
        }
    }
    explode() {
        for (let i = 0; i < 60; i++) {
            particles.push(new Particles(this.x, this.y, true));
        }
    }
}

class Particles {
    constructor(x, y, isFirework = false) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 3 + 1;
        // Esplosione simmetrica in tutte le direzioni
        this.speedX = isFirework ? (Math.random() - 0.5) * 6 : (Math.random() - 0.5) * 1;
        this.speedY = isFirework ? (Math.random() - 0.5) * 6 : (Math.random() - 0.5) * 1;
        this.gravity = isFirework ? 0.05 : 0;
        this.color = isFirework 
            ? `hsl(${Math.random() * 360}, 100%, 60%)` // Colori vari per i fuochi
            : `rgba(255,250,0,${Math.random()})`;      // Scintille dorate di sfondo
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY + this.gravity;
        if (this.size > 0.1) {
            this.size -= 0.02;
        }
    }
    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function updateCountdown() {
    const now = new Date().getTime();
    const nextYear = new Date("Dec 31, 2026 00:00:00").getTime();
    const gap = nextYear - now;

    const second = 1000, minute = second * 60, hour = minute * 60, day = hour * 24;

    if (gap > 0) {
        const d = Math.floor(gap / day);
        const h = Math.floor((gap % day) / hour);
        const m = Math.floor((gap % hour) / minute);
        const s = Math.floor((gap % minute) / second);

        // Mostra i giorni solo se manca più di 1 giorno
        const daysText = d > 0 ? `${d}g ` : '';
        document.getElementById('timer').innerText = `${daysText}${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
        document.getElementById("status").innerText = "COUNTDOWN";
    } else {
        document.getElementById("status").innerText = "HAPPY";
        document.getElementById("timer").innerHTML = "NEW YEAR 2027";

        if (!document.body.classList.contains("celebration-mode")) {
            document.body.classList.add("celebration-mode");
        }

        if (Math.random() < 0.08) {
            fireworks.push(new Fireworks());
        }
    }
}

function handleParticles() {
    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        if (particles[i].size <= 0.2) {
            particles.splice(i, 1);
            i--;
        }
    }
}

function handleFireworks() {
    for (let i = 0; i < fireworks.length; i++) {
        fireworks[i].update();
        if (fireworks[i].exploded) {
            fireworks.splice(i, 1);
            i--;
        }
    }
}

function animate() {
    ctx.fillStyle = `rgba(0, 0, 0, 0.15)`;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    updateCountdown();

    if (particles.length < 100) {
        particles.push(new Particles(Math.random() * canvas.width, Math.random() * canvas.height));
    }

    handleFireworks();
    handleParticles();
    requestAnimationFrame(animate);
}

animate();

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
