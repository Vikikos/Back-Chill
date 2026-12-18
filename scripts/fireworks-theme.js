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

  // ==========================================
  // PARTÍCULAS
  // ==========================================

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

  // ==========================================
  // COHETES
  // ==========================================

  class Rocket {
    constructor(x, targetY, color = null) {
      this.x = x;
      this.y = canvas.height;

      this.targetY = targetY;
      this.speed = Math.random() * 3 + 6;

      const colors = [
        "#D00036",
        "#C50057",
        "#fff1e3",
        "#E32B35",
        "#E94E0F",
        "#ffd49c",
        "#F07800"
      ];

      this.color = color || colors[Math.floor(Math.random() * colors.length)];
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
      ctx.save();

      ctx.fillStyle = this.color;

      ctx.shadowBlur = 20;
      ctx.shadowColor = this.color;

      ctx.beginPath();
      ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
  }

  // ==========================================
  // EXPLOSIONES
  // ==========================================

  function explode(x, y, color) {
    const particleCount = 100;

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle(x, y, color));
    }
  }

  // ==========================================
  // LANZAMIENTO
  // ==========================================

  function launchFirework(x, y, color = null) {
    rockets.push(new Rocket(x, y, color));
  }

  // ==========================================
  // ANIMACIÓN
  // ==========================================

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

  // ==========================================
  // SECUENCIA PERSONALIZADA
  // ==========================================

  const fireworkSequence = [
    // Primer fuego: centro
    {
      x: 0.5,
      y: 0.3,
      delay: 0,
      color: "#D00036"
    },

    // Segundo fuego: izquierda
    {
      x: 0.2,
      y: 0.4,
      delay: 1000,
      color: "#F07800"
    },

    // Tercer fuego: derecha
    {
      x: 0.8,
      y: 0.4,
      delay: 3000,
      color: "#C50057"
    },

    // Cuarto fuego: centro-izquierda
    {
      x: 0.35,
      y: 0.2,
      delay: 5000,
      color: "#ffd49c"
    },

    // Quinto fuego: centro-derecha
    {
      x: 0.65,
      y: 0.2,
      delay: 6000,
      color: "#E32B35"
    },

    // Gran final: tres fuegos simultáneos
    {
      x: 0.10,
      y: 0.40,
      delay: 8000,
      color: "#C50057"
    },
    {
      x: 0.30,
      y: 0.30,
      delay: 8000,
      color: "#D00036"
    },
    {
      x: 0.50,
      y: 0.20,
      delay: 8000,
      color: "#E32B35"
    },
    {
      x: 0.70,
      y: 0.30,
      delay: 8000,
      color: "#E94E0F"
    },
    {
      x: 0.90,
      y: 0.40,
      delay: 8000,
      color: "#F07800"
    }
  ];

  // ==========================================
  // REPRODUCIR SECUENCIA
  // ==========================================

  function playFireworkSequence() {
    fireworkSequence.forEach(firework => {
      setTimeout(() => {
        launchFirework(
          canvas.width * firework.x,
          canvas.height * firework.y,
          firework.color
        );
      }, firework.delay);
    });
  }

  // Ejecutar la primera secuencia
  playFireworkSequence();

  // Repetir la secuencia cada 6 segundos
  setInterval(() => {
    playFireworkSequence();
  }, 10000);

  // ==========================================
  // FUEGOS AL HACER CLIC
  // ==========================================

  canvas.addEventListener("click", event => {
    const rect = canvas.getBoundingClientRect();

    launchFirework(
      event.clientX - rect.left,
      event.clientY - rect.top
    );
  });

  // Iniciar animación
  animate();
}
