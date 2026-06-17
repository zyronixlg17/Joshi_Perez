document.addEventListener("DOMContentLoaded", () => {
    
    // --- ESTILOS DINÁMICOS DEL CONFETI ---
    const confettiStyles = document.createElement("style");
    confettiStyles.innerHTML = `
        .confeti {
            position: absolute;
            width: 10px;
            height: 10px;
            opacity: 0.8;
            border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
            will-change: transform;
            pointer-events: none;
        }
    `;
    document.head.appendChild(confettiStyles);

    const confetiContainer = document.getElementById("confeti-container");
    const coloresConfeti = ['#e02c6d', '#e67e22', '#1abc9c', '#9b59b6', '#2ecc71', '#f1c40f', '#f39c12', '#fff'];
    
    for (let i = 0; i < 60; i++) {
        const confeti = document.createElement("div");
        confeti.classList.add("confeti");
        
        confeti.style.left = Math.random() * 100 + "vw";
        confeti.style.top = "-20px"; 
        
        const scale = Math.random() * 0.8 + 0.4;
        confeti.style.transform = `scale(${scale})`;
        confeti.style.backgroundColor = coloresConfeti[Math.floor(Math.random() * coloresConfeti.length)];
        
        confetiContainer.appendChild(confeti);
        
        gsap.to(confeti, {
            y: "110vh",
            x: `+=${Math.random() * 100 - 50}px`, 
            rotation: Math.random() * 360,
            duration: Math.random() * 5 + 4,
            repeat: -1,
            delay: Math.random() * 5,
            ease: "none"
        });
    }

    // --- CÓDIGO DEL CORAZÓN DE PARTÍCULAS ANIMADO ---
    window.requestAnimationFrame =
        window.requestAnimationFrame ||
        window.webkitRequestAnimationFrame ||
        window.mozRequestAnimationFrame ||
        window.oRequestAnimationFrame ||
        window.msRequestAnimationFrame ||
        function (callback) {
            window.setTimeout(callback, 1000 / 60);
        };

    const canvas = document.getElementById("heart");
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener("resize", () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    function heartPosition(t) {
        return {
            x: 16 * Math.pow(Math.sin(t), 3),
            y: -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))
        };
    }

    class Particle {
        constructor() {
            const t = Math.random() * Math.PI * 2;
            const pos = heartPosition(t);
            const scale = Math.min(width, height) / 35; 
            
            this.x = pos.x * scale + width / 2;
            this.y = pos.y * scale + height / 2;
            this.speedX = (Math.random() - 0.5) * 1.5;
            this.speedY = (Math.random() - 0.5) * 1.5;
            this.size = Math.random() * 3 + 1;
            
            const colors = ["#ff2a6d", "#ff6200", "#ff0055", "#ff007f", "#e02c6d"];
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.alpha = 1;
            this.decay = Math.random() * 0.015 + 0.005;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.alpha -= this.decay;
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = this.alpha;
            ctx.fillStyle = this.color;
            ctx.shadowBlur = 10;
            ctx.shadowColor = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    const particles = [];

    function animate() {
        ctx.fillStyle = "rgba(0, 0, 0, 0.1)";
        ctx.fillRect(0, 0, width, height);

        for (let i = 0; i < 4; i++) {
            particles.push(new Particle());
        }

        for (let i = particles.length - 1; i >= 0; i--) {
            particles[i].update();
            particles[i].draw();
            if (particles[i].alpha <= 0) {
                particles.splice(i, 1);
            }
        }

        requestAnimationFrame(animate);
    }

    animate();
});