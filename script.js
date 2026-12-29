
(function () {
  // Переходы между страницами
  function showPage(number) {
    document.querySelectorAll(".page").forEach(function (page) {
      page.classList.remove("active");
    });

    const target = document.getElementById("page" + number);
    if (target) target.classList.add("active");
  }

  window.nextPage = showPage;

  const envelope = document.getElementById("envelope");

  if (envelope) {
    envelope.addEventListener("click", function () {
      document.getElementById("letter").style.display = "block";
    });
  }

  const startButton = document.getElementById("startButton");

  if (startButton) {
    startButton.addEventListener("click", function () {
      showPage(2);
    });
  }

  // Звёздное небо
  const stars = document.getElementById("stars");

  if (stars) {
    for (let i = 0; i < 130; i++) {
      const star = document.createElement("div");
      star.className = "star";
      star.style.left = Math.random() * 100 + "%";
      star.style.top = Math.random() * 100 + "%";
      star.style.animationDelay = Math.random() * 3 + "s";
      stars.appendChild(star);
    }
  }

  // РОЗА ИЗ СЛОВ ЛЮБВИ
  const canvas = document.getElementById("roseCanvas");

  if (canvas) {
    const ctx = canvas.getContext("2d");

    const words = [
      "Я ТЕБЯ ЛЮБЛЮ",
      "I LOVE YOU",
      "JE T'AIME",
      "TE AMO",
      "TI AMO",
      "ICH LIEBE DICH",
      "사랑해"
    ];

    const pinkColors = [
      "#ff8be8",
      "#f6b4ff",
      "#d98aff",
      "#ffb5e9",
      "#c77dff",
      "#f4d0ff"
    ];

    const greenColors = [
      "#6dffc0",
      "#55db9b",
      "#a0ffd0"
    ];

    const particles = [];

    function addWord(x, y, color, size, delay, rotation) {
      particles.push({
        x: x,
        y: y,
        startX: Math.random() * 600,
        startY: Math.random() * 500,
        word: words[Math.floor(Math.random() * words.length)],
        color: color,
        size: size,
        delay: delay,
        rotation: rotation || 0,
        phase: Math.random() * Math.PI * 2
      });
    }

    // Лепестки розы
    function makePetal(angle, radius, length, width, layer) {
      const stepX = 34;
      const stepY = 12;

      for (let x = -length / 2; x <= length / 2; x += stepX) {
        for (let y = -width / 2; y <= width / 2; y += stepY) {
          const shape =
            (x * x) / (length * length / 4) +
            (y * y) / (width * width / 4);

          if (shape > 0.82) continue;

          const targetX =
            300 +
            Math.cos(angle) * (radius + x) -
            Math.sin(angle) * y;

          const targetY =
            175 +
            (Math.sin(angle) * (radius + x) +
            Math.cos(angle) * y) * 0.82;

          addWord(
            targetX,
            targetY,
            pinkColors[Math.floor(Math.random() * pinkColors.length)],
            7 + Math.random() * 1.5,
            layer * 350 + Math.random() * 500,
            angle * 0.25
          );
        }
      }
    }

    // Внутренние и внешние слои лепестков
    const layers = [
      { count: 6, radius: 5, length: 75, width: 35 },
      { count: 8, radius: 25, length: 95, width: 38 },
      { count: 10, radius: 48, length: 105, width: 35 },
      { count: 12, radius: 70, length: 100, width: 31 }
    ];

    layers.forEach(function (layer, index) {
      for (let i = 0; i < layer.count; i++) {
        const angle =
          (i / layer.count) * Math.PI * 2 + index * 0.22;

        makePetal(
          angle,
          layer.radius,
          layer.length,
          layer.width,
          index
        );
      }
    });

    // Внутренний бутон
    for (let i = 0; i < 32; i++) {
      const angle = i * 0.55;
      const radius = 5 + i * 1.1;

      addWord(
        300 + Math.cos(angle) * radius,
        175 + Math.sin(angle) * radius * 0.8,
        "#ffd4ff",
        8,
        100,
        angle
      );
    }

    // Стебель из слов
    for (let y = 0; y < 175; y += 14) {
      const x = 300 + Math.sin(y * 0.018) * 12;

      addWord(
        x,
        260 + y,
        greenColors[Math.floor(Math.random() * greenColors.length)],
        8,
        1200 + y * 2,
        -0.15
      );
    }

    // Листья из слов
    function makeLeaf(side) {
      for (let x = 0; x <= 75; x += 22) {
        for (let y = -22; y <= 22; y += 12) {
          const shape =
            (x * x) / (75 * 75) +
            (y * y) / (22 * 22);

          if (shape > 1) continue;

          addWord(
            300 + side * (x + 5),
            340 + x * 0.38 + y,
            greenColors[Math.floor(Math.random() * greenColors.length)],
            7.5,
            1800 + x * 3,
            side * 0.3
          );
        }
      }
    }

    makeLeaf(-1);
    makeLeaf(1);

    // Анимация формирования розы
    let startTime = null;

    function draw(timestamp) {
      if (!startTime) startTime = timestamp;

      const elapsed = timestamp - startTime;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Мягкое свечение за розой
      const glow = ctx.createRadialGradient(
        300, 180, 5,
        300, 180, 180
      );

      glow.addColorStop(0, "rgba(204, 100, 255, 0.18)");
      glow.addColorStop(0.55, "rgba(176, 65, 255, 0.08)");
      glow.addColorStop(1, "rgba(100, 20, 180, 0)");

      ctx.fillStyle = glow;
      ctx.fillRect(100, 0, 400, 420);

      const sway = Math.sin(elapsed * 0.0007) * 2;

      particles.forEach(function (p) {
        const localTime = elapsed - p.delay;
        const progress = Math.max(0, Math.min(1, localTime / 1600));

        if (progress <= 0) return;

        const eased = 1 - Math.pow(1 - progress, 3);

        const x =
          p.startX + (p.x - p.startX) * eased +
          Math.sin(elapsed * 0.0015 + p.phase) * 0.6;

        const y =
          p.startY + (p.y - p.startY) * eased;

        const shimmer =
          0.78 + Math.sin(elapsed * 0.002 + p.phase) * 0.22;

        ctx.save();
        ctx.translate(x + sway, y);
        ctx.rotate(p.rotation);

        ctx.globalAlpha = progress * shimmer;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 9;
        ctx.font = "bold " + p.size + "px Georgia";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(p.word, 0, 0);

        ctx.restore();
      });

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      // Летающие звёздочки
      for (let i = 0; i < 24; i++) {
        const angle = elapsed * 0.00025 + i * Math.PI * 2 / 24;
        const radius = 160 + Math.sin(elapsed * 0.001 + i) * 12;

        const x = 300 + Math.cos(angle) * radius;
        const y = 185 + Math.sin(angle) * radius * 0.75;

        ctx.beginPath();
        ctx.arc(x, y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = "#e9b5ff";
        ctx.shadowColor = "#d879ff";
        ctx.shadowBlur = 12;
        ctx.fill();
      }

      ctx.shadowBlur = 0;

      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
  }

  // Открытие фотографий на весь экран
  const gallery = document.querySelector(".photo-gallery");

  if (gallery) {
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
      if (event.target === viewer) closeViewer();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeViewer();
    });
  }
})();
