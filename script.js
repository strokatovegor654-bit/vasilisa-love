
(function () {
  function showPage(number) {
    document.querySelectorAll(".page").forEach(function (page) {
      page.classList.remove("active");
    });

    const target = document.getElementById("page" + number);
    if (target) target.classList.add("active");
  }

  window.nextPage = showPage;

  const envelope = document.getElementById("envelope");

  envelope.addEventListener("click", function () {
    document.getElementById("letter").style.display = "block";
  });

  document.getElementById("startButton").addEventListener("click", function () {
    showPage(2);
  });

  const stars = document.getElementById("stars");

  for (let i = 0; i < 130; i++) {
    const star = document.createElement("div");
    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 3 + "s";
    stars.appendChild(star);
  }

  const canvas = document.getElementById("roseCanvas");
  const ctx = canvas.getContext("2d");
  const particles = [];

  function addParticle(x, y, z, color, size) {
    particles.push({
      x, y, z, color, size,
      phase: Math.random() * Math.PI * 2
    });
  }

  const layers = [
    { count: 6, radius: 25, a: 48, b: 25 },
    { count: 7, radius: 48, a: 55, b: 29 },
    { count: 9, radius: 75, a: 58, b: 31 },
    { count: 11, radius: 102, a: 53, b: 28 }
  ];

  layers.forEach(function (layer, index) {
    for (let petal = 0; petal < layer.count; petal++) {
      const angle = petal / layer.count * Math.PI * 2 + index * 0.35;

      for (let i = 0; i < 550; i++) {
        const t = Math.random() * Math.PI * 2;
        const r = Math.sqrt(Math.random());
        const localX = Math.cos(t) * layer.a * r;
        const localY = Math.sin(t) * layer.b * r;

        const cx = Math.cos(angle) * layer.radius;
        const cy = Math.sin(angle) * layer.radius * 0.72;

        const x = cx + localX * Math.cos(angle) - localY * Math.sin(angle);
        const y = cy + localX * Math.sin(angle) + localY * Math.cos(angle);
        const z = 25 + index * 10 + Math.random() * 18;

        const shade = Math.random();
        const color = shade > 0.7 ? "#ffd0e8" :
          shade > 0.35 ? "#ff5da9" : "#e90070";

        addParticle(x, y, z, color, Math.random() * 1.8 + 0.7);
      }
    }
  });

  for (let i = 0; i < 900; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = Math.random() * 28;

    addParticle(
      Math.cos(angle) * radius,
      Math.sin(angle) * radius,
      50 + Math.random() * 20,
      "#ff9acb",
      Math.random() * 2 + 0.7
    );
  }

  for (let i = 0; i < 650; i++) {
    const y = 55 + Math.random() * 190;
    const x = Math.sin(y * 0.012) * 9 + (Math.random() - 0.5) * 8;

    addParticle(
      x, y, Math.random() * 12,
      "#42d67a",
      Math.random() * 2 + 0.6
    );
  }

  function makeLeaf(direction) {
    for (let i = 0; i < 450; i++) {
      const t = Math.random();
      const width = Math.sin(t * Math.PI) * 38;
      const side = (Math.random() - 0.5) * width;
      const x = direction * (20 + t * 65);
      const y = 115 + t * 48 + side;

      addParticle(
        x, y, 5 + Math.random() * 10,
        Math.random() > 0.5 ? "#65e68b" : "#159b57",
        Math.random() * 1.8 + 0.6
      );
    }
  }

  makeLeaf(-1);
  makeLeaf(1);

  let rotation = 0;

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    rotation += 0.003;

    const points = particles.map(function (p) {
      const x = p.x * Math.cos(rotation) - p.z * Math.sin(rotation);
      const z = p.x * Math.sin(rotation) + p.z * Math.cos(rotation);
      const scale = 1 + z / 700;

      return {
        x: 300 + x * scale,
        y: 170 + p.y * scale,
        z: z,
        color: p.color,
        size: p.size,
        phase: p.phase
      };
    });

    points.sort(function (a, b) {
      return a.z - b.z;
    });

    points.forEach(function (p) {
      const glow = 0.7 + Math.sin(Date.now() * 0.002 + p.phase) * 0.3;

      ctx.beginPath();
      ctx.fillStyle = p.color;
      ctx.globalAlpha = glow;
      ctx.shadowBlur = 10;
      ctx.shadowColor = p.color;
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
    requestAnimationFrame(draw);
  }

  draw();
})();
// Открытие фотографий на весь экран
(function () {
  const gallery = document.querySelector(".photo-gallery");

  if (!gallery) return;

  const viewer = document.createElement("div");
  viewer.className = "photo-viewer";

  const fullImage = document.createElement("img");
  fullImage.alt = "Наше воспоминание";

  const closeButton = document.createElement("div");
  closeButton.className = "close-viewer";
  closeButton.textContent = "✕";

  viewer.appendChild(fullImage);
  viewer.appendChild(closeButton);
  document.body.appendChild(viewer);

  gallery.querySelectorAll("img").forEach(function (photo) {
    photo.addEventListener("click", function () {
      fullImage.src = photo.src;
      viewer.classList.add("open");
    });
  });

  function closeViewer() {
    viewer.classList.remove("open");
  }

  closeButton.addEventListener("click", closeViewer);

  viewer.addEventListener("click", function (event) {
    if (event.target === viewer) {
      closeViewer();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeViewer();
    }
  });
})();
