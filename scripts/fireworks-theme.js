function createCanvas() {
    const canvas = document.createElement('canvas');
    const divBg = document.querySelector('#bgColors');
    divBg.appendChild(canvas);
    const ctx = canvas.getContext("2d");

    let particles = [];
    let rockets = [];

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    class Particle {
      constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 2;

        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;

        this.alpha = 1;
        this.gravity = 0.05;
        this.friction = 0.98;
        this.size = Math.random() * 2 + 1;
      }

      update() {
        this.vx *= this.friction;
        this.vy *= this.friction;

        this.vy += this.gravity;

        this.x += this.vx;
        this.y += this.vy;

        this.alpha -= 0.012;
      }

      draw() {
        ctx.save();

        ctx.globalAlpha = Math.max(0, this.alpha);
        ctx.fillStyle = this.color;

        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;

        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }
    }

    class Rocket {
      constructor(x, targetY) {
        this.x = x;
        this.y = canvas.height;

        this.targetY = targetY;
        this.speed = Math.random() * 3 + 6;

        // this.color = `hsl(${Math.random() * 360}, 100%, 60%)`;
        const colors = [
            "#D00036",
            "#C50057",
            "#fff1e3",
            "#E32B35",
            "#E94E0F",
            "#ffd49c",
            "#F07800"
        ];

        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        this.y -= this.speed;

        if (this.y <= this.targetY) {
          explode(this.x, this.y, this.color);
          return false;
        }

        return true;
      }

      draw() {
        ctx.fillStyle = this.color;

        ctx.shadowBlur = 20;
        ctx.shadowColor = this.color;

        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;
      }
    }

    function explode(x, y, color) {
      const particleCount = 100;

      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle(x, y, color));
      }
    }

    function launchFirework(x, y) {
      rockets.push(new Rocket(x, y));
    }

    function animate() {
      requestAnimationFrame(animate);

      // Fondo semitransparente para crear estelas
      ctx.fillStyle = "rgba(5, 5, 16, 0.2)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      rockets = rockets.filter(rocket => {
        const active = rocket.update();

        if (active) {
          rocket.draw();
        }

        return active;
      });

      particles = particles.filter(particle => {
        particle.update();

        if (particle.alpha > 0) {
          particle.draw();
          return true;
        }

        return false;
      });
    }

    // Fuegos artificiales automáticos
    setInterval(() => {
      const x = Math.random() * canvas.width;

      const y =
        Math.random() * canvas.height * 0.5 +
        canvas.height * 0.1;

      launchFirework(x, y);

    }, 800);

    // Fuegos artificiales al hacer clic
    canvas.addEventListener("click", event => {
      launchFirework(event.clientX, event.clientY);
    });

    animate();

}
