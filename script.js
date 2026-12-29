
(function () {
  function showPage(number) {
    document.querySelectorAll(".page").forEach(function (page) {
      page.classList.remove("active");
    });

    const target = document.getElementById("page" + number);
    if (target) target.classList.add("active");

    if (number === 3) roseStart = null;
  }

  window.nextPage = showPage;

  const startButton = document.getElementById("startButton");
  if (startButton) {
    startButton.addEventListener("click", function () {
      showPage(2);
    });
  }

  const envelope = document.getElementById("envelope");
  if (envelope) {
    envelope.addEventListener("click", function () {
      document.getElementById("letter").style.display = "block";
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

  // 🌹 РОЗА, КОТОРАЯ РАСКРЫВАЕТСЯ
  const canvas = document.getElementById("roseCanvas");

  let roseStart = null;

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

    const petals = [];

    const layers = [
      { count: 5, length: 60, width: 36, radius: 5, delay: 0 },
      { count: 7, length: 82, width: 43, radius: 12, delay: 350 },
      { count: 9, length: 105, width: 49, radius: 22, delay: 700 }
    ];

    layers.forEach(function (layer, layerIndex) {
      for (let i = 0; i < layer.count; i++) {
        petals.push({
          angle: i * Math.PI * 2 / layer.count +
            layerIndex * 0.24,
          length: layer.length,
          width: layer.width,
          radius: layer.radius,
          delay: layer.delay + i * 95,
          color: layerIndex
        });
      }
    });

    function ease(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    function petalPath(length, width) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(
        -width * 0.9, -length * 0.25,
        -width * 0.85, -length * 0.85,
        0, -length
      );
      ctx.bezierCurveTo(
        width * 0.85, -length * 0.85,
        width * 0.9, -length * 0.25,
        0, 0
      );
      ctx.closePath();
    }

    function drawPetal(petal, elapsed) {
      const progress = ease(Math.max(0, Math.min(
        1, (elapsed - petal.delay) / 1900
      )));

      if (progress <= 0) return;

      const length = petal.length * (0.12 + progress * 0.88);
      const width = petal.width * (0.12 + progress * 0.88);
      const radius = petal.radius * progress;
      const angle = petal.angle * progress;

      const cx = 300 + Math.cos(angle) * radius;
      const cy = 175 + Math.sin(angle) * radius * 0.72;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle + Math.PI / 2);
      ctx.scale(0.35 + progress * 0.65, 0.35 + progress * 0.65);

      petalPath(length, width);

      const gradient = ctx.createLinearGradient(0, 0, 0, -length);
      gradient.addColorStop(0, "#a52b91");
      gradient.addColorStop(0.35, "#e64ab9");
      gradient.addColorStop(0.75, "#ff9be8");
      gradient.addColorStop(1, "#ffe0ff");

      ctx.fillStyle = gradient;
      ctx.shadowColor = "#f34bdb";
      ctx.shadowBlur = 17;
      ctx.fill();

      ctx.shadowBlur = 0;
      ctx.strokeStyle = "rgba(255,220,255,0.65)";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Слова внутри каждого лепестка
      ctx.save();
      petalPath(length, width);
      ctx.clip();

      ctx.globalAlpha = progress * 0.9;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "bold 8px Georgia";
      ctx.fillStyle = "#fff0ff";

      for (let y = -14; y > -length + 8; y -= 13) {
        const word = words[
          Math.floor(Math.abs(y / 13 + petal.angle * 10)) % words.length
        ];

        ctx.fillText(word, 0, y);
      }

      ctx.restore();

      // Светлая прожилка лепестка
      ctx.beginPath();
      ctx.moveTo(0, -5);
      ctx.quadraticCurveTo(-3, -length * 0.5, 0, -length + 7);
      ctx.strokeStyle = "rgba(255,225,255,0.35)";
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.restore();
    }

    function drawStem(elapsed) {
      const progress = ease(Math.max(0, Math.min(1, (elapsed - 900) / 1800)));

      ctx.save();
      ctx.globalAlpha = progress;

      const gradient = ctx.createLinearGradient(290, 240, 310, 460);
      gradient.addColorStop(0, "#a0ffc8");
      gradient.addColorStop(1, "#168c60");

      ctx.beginPath();
      ctx.moveTo(300, 235);
      ctx.bezierCurveTo(280, 310, 320, 385, 300, 465);
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 7;
      ctx.lineCap = "round";
      ctx.shadowColor = "#47ffad";
      ctx.shadowBlur = 15;
      ctx.stroke();

      // Листья
      [-1, 1].forEach(function (side, index) {
        ctx.save();
        ctx.translate(300, 345 + index * 35);
        ctx.rotate(side * 0.65);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(side * 55, -45, side * 95, -8);
        ctx.quadraticCurveTo(side * 60, 35, 0, 0);

        const leafGradient = ctx.createLinearGradient(0, -25, 0, 25);
        leafGradient.addColorStop(0, "#a6ffd1");
        leafGradient.addColorStop(1, "#159f68");

        ctx.fillStyle = leafGradient;
        ctx.shadowColor = "#42ffad";
        ctx.shadowBlur = 15;
        ctx.fill();

        ctx.strokeStyle = "#c2ffdf";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      });

      ctx.restore();
    }

    function drawParticles(elapsed) {
      for (let i = 0; i < 35; i++) {
        const angle = elapsed * 0.00022 + i * 0.65;
        const radius = 145 + Math.sin(elapsed * 0.001 + i) * 20;

        const x = 300 + Math.cos(angle) * radius;
        const y = 175 + Math.sin(angle) * radius * 0.8;

        ctx.beginPath();
        ctx.arc(x, y, 1.2 + Math.sin(elapsed * 0.003 + i) * 0.7, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 ? "#ffb5f2" : "#c99aff";
        ctx.shadowColor = "#e879ff";
        ctx.shadowBlur = 15;
        ctx.fill();
      }
    }

    function draw(timestamp) {
      if (roseStart === null) roseStart = timestamp;

      const elapsed = timestamp - roseStart;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Космическое сияние за цветком
      const glow = ctx.createRadialGradient(300, 175, 5, 300, 175, 190);
      glow.addColorStop(0, "rgba(255,70,210,0.24)");
      glow.addColorStop(0.5, "rgba(160,60,255,0.12)");
      glow.addColorStop(1, "rgba(100,20,180,0)");

      ctx.fillStyle = glow;
      ctx.fillRect(90, 0, 420, 420);

      // Стебель и раскрывающиеся лепестки
      drawStem(elapsed);

      const sway = Math.sin(elapsed * 0.0008) * 0.025;

      ctx.save();
      ctx.translate(300, 175);
      ctx.rotate(sway);
      ctx.translate(-300, -175);

      petals.forEach(function (petal) {
        drawPetal(petal, elapsed);
      });

      // Сияющая сердцевина
      const centerProgress = ease(Math.max(0, Math.min(1, (elapsed - 1500) / 1200)));

      if (centerProgress > 0) {
        ctx.save();
        ctx.globalAlpha = centerProgress;
        ctx.beginPath();
        ctx.arc(300, 175, 13 + Math.sin(elapsed * 0.003) * 2, 0, Math.PI * 2);

        const center = ctx.createRadialGradient(296, 170, 1, 300, 175, 18);
        center.addColorStop(0, "#fff8ff");
        center.addColorStop(0.5, "#ff9be9");
        center.addColorStop(1, "#bd36c9");

        ctx.fillStyle = center;
        ctx.shadowColor = "#ff75e8";
        ctx.shadowBlur = 25;
        ctx.fill();
        ctx.restore();
      }

      ctx.restore();

      drawParticles(elapsed);

      // Финальная надпись
      if (elapsed > 5000) {
        const alpha = Math.min(1, (elapsed - 5000) / 1200);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.textAlign = "center";
        ctx.font = "italic 17px Georgia";
        ctx.fillStyle = "#ffd0f4";
        ctx.shadowColor = "#ff54ce";
        ctx.shadowBlur = 15;
        ctx.fillText("Моя любовь к тебе бесконечна ❤️", 300, 490);
        ctx.restore();
      }

      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
  }

  // Просмотр фотографий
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
