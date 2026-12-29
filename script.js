
(function () {
  // ПЕРЕКЛЮЧЕНИЕ СТРАНИЦ
  let roseStart = null;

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

  // ЗВЁЗДЫ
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

  // РОЗА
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

    const colors = [
      ["#a92783", "#ed5ab9", "#ffb5e9"],
      ["#9b35b9", "#d879ef", "#f7c5ff"],
      ["#c52d91", "#ff75c9", "#ffe0f4"],
      ["#7835a9", "#c77dff", "#f1c5ff"]
    ];

    const petals = [];

    function ease(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    // ФОРМА ОДНОГО ЛЕПЕСТКА
    function drawPetalShape(length, width) {
      ctx.beginPath();
      ctx.moveTo(0, 0);

      ctx.bezierCurveTo(
        -width * 0.8, -length * 0.22,
        -width * 0.95, -length * 0.72,
        -width * 0.25, -length * 0.96
      );

      ctx.quadraticCurveTo(
        0, -length * 1.12,
        width * 0.25, -length * 0.96
      );

      ctx.bezierCurveTo(
        width * 0.95, -length * 0.72,
        width * 0.8, -length * 0.22,
        0, 0
      );

      ctx.closePath();
    }

    // СОЗДАЁМ СЛОИ ЛЕПЕСТКОВ
    const layers = [
      { count: 10, length: 118, width: 68, radius: 15, delay: 0 },
      { count: 9, length: 99, width: 62, radius: 10, delay: 2600 },
      { count: 7, length: 76, width: 53, radius: 5, delay: 5200 },
      { count: 5, length: 54, width: 43, radius: 2, delay: 7800 }
    ];

    layers.forEach(function (layer, layerIndex) {
      for (let i = 0; i < layer.count; i++) {
        petals.push({
          angle: i * Math.PI * 2 / layer.count +
            layerIndex * 0.31,
          length: layer.length,
          width: layer.width,
          radius: layer.radius,
          delay: layer.delay + i * 120,
          color: colors[layerIndex % colors.length],
          index: i
        });
      }
    });

    // РИСУЕМ ЛЕПЕСТОК
    function drawPetal(petal, elapsed) {
      const progress = ease(Math.max(0, Math.min(
        1, (elapsed - petal.delay) / 4800
      )));

      if (progress <= 0) return;

      const length = petal.length * (0.18 + progress * 0.82);
      const width = petal.width * (0.18 + progress * 0.82);
      const radius = petal.radius * progress;

      const cx = 300 + Math.sin(petal.angle) * radius;
      const cy = 185 - Math.cos(petal.angle) * radius * 0.78;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(petal.angle);

      // Мягкое раскрытие
      ctx.scale(0.65 + progress * 0.35, 0.65 + progress * 0.35);

      drawPetalShape(length, width);

      const gradient = ctx.createLinearGradient(
        -width * 0.4, -length,
        width * 0.5, 0
      );

      gradient.addColorStop(0, petal.color[2]);
      gradient.addColorStop(0.35, petal.color[1]);
      gradient.addColorStop(1, petal.color[0]);

      ctx.fillStyle = gradient;
      ctx.shadowColor = petal.color[1];
      ctx.shadowBlur = 18;
      ctx.fill();

      ctx.shadowBlur = 0;
      ctx.lineWidth = 1.3;
      ctx.strokeStyle = "rgba(255,225,255,0.55)";
      ctx.stroke();

      // СЛОВА ВНУТРИ ЛЕПЕСТКОВ
      ctx.save();
      drawPetalShape(length, width);
      ctx.clip();

      ctx.globalAlpha = progress * 0.85;
      ctx.font = "bold 8px Georgia";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#fff2ff";

      for (let y = -18; y > -length + 10; y -= 15) {
        const wordIndex = Math.abs(
          Math.floor(y / 15) + petal.index
        ) % words.length;

        ctx.fillText(words[wordIndex], 0, y);
      }

      ctx.restore();

      // ПРОЖИЛКА
      ctx.beginPath();
      ctx.moveTo(0, -4);
      ctx.quadraticCurveTo(
        -4, -length * 0.48,
        0, -length + 8
      );

      ctx.strokeStyle = "rgba(255,235,255,0.3)";
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.restore();
    }

    // ЦЕНТРАЛЬНЫЙ ЗАКРУЧЕННЫЙ БУТОН
    function drawCenter(elapsed) {
      const progress = ease(Math.max(0, Math.min(
        1, (elapsed - 2500) / 8500
      )));

      if (progress <= 0) return;

      ctx.save();
      ctx.translate(300, 185);

      const pulse = 1 + Math.sin(elapsed * 0.0015) * 0.035;
      ctx.scale(progress * pulse, progress * pulse);

      const gradient = ctx.createRadialGradient(
        -5, -8, 2, 0, 0, 37
      );

      gradient.addColorStop(0, "#ffe4ff");
      gradient.addColorStop(0.35, "#ff9be8");
      gradient.addColorStop(0.75, "#d83fae");
      gradient.addColorStop(1, "#84236e");

      ctx.beginPath();
      ctx.arc(0, 0, 32, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.shadowColor = "#ff69dd";
      ctx.shadowBlur = 24;
      ctx.fill();

      // Спираль сердцевины
      ctx.beginPath();

      for (let i = 0; i < 100; i++) {
        const t = i / 99;
        const angle = t * Math.PI * 4.2;
        const radius = 2 + t * 24;

        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius * 0.78;

        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      ctx.strokeStyle = "#fff0ff";
      ctx.lineWidth = 3;
      ctx.shadowColor = "#ffffff";
      ctx.shadowBlur = 12;
      ctx.stroke();

      ctx.restore();
    }

    // СТЕБЕЛЬ И ЛИСТЬЯ
    function drawStem(elapsed) {
      const progress = ease(Math.max(0, Math.min(
        1, elapsed / 5500
      )));

      ctx.save();
      ctx.globalAlpha = progress;

      ctx.beginPath();
      ctx.moveTo(300, 255);
      ctx.bezierCurveTo(282, 325, 320, 390, 300, 465);

      const stemGradient = ctx.createLinearGradient(
        280, 260, 320, 460
      );

      stemGradient.addColorStop(0, "#a9ffd0");
      stemGradient.addColorStop(1, "#138a5c");

      ctx.strokeStyle = stemGradient;
      ctx.lineWidth = 7;
      ctx.lineCap = "round";
      ctx.shadowColor = "#49ffad";
      ctx.shadowBlur = 15;
      ctx.stroke();

      [-1, 1].forEach(function (side, index) {
        ctx.save();
        ctx.translate(300, 355 + index * 36);
        ctx.rotate(side * 0.65);

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(side * 55, -48, side * 95, -8);
        ctx.quadraticCurveTo(side * 55, 34, 0, 0);

        const leaf = ctx.createLinearGradient(0, -30, 0, 30);
        leaf.addColorStop(0, "#a9ffd0");
        leaf.addColorStop(1, "#168b5c");

        ctx.fillStyle = leaf;
        ctx.shadowColor = "#50ffae";
        ctx.shadowBlur = 13;
        ctx.fill();

        ctx.strokeStyle = "#c8ffe0";
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.restore();
      });

      ctx.restore();
    }

    // МАГИЧЕСКИЕ ЧАСТИЦЫ
    function drawMagic(elapsed) {
      for (let i = 0; i < 36; i++) {
        const angle = elapsed * 0.00017 + i * Math.PI * 2 / 36;
        const radius = 155 + Math.sin(elapsed * 0.0008 + i) * 18;

        const x = 300 + Math.cos(angle) * radius;
        const y = 185 + Math.sin(angle) * radius * 0.72;

        ctx.beginPath();
        ctx.arc(
          x, y,
          1.2 + Math.sin(elapsed * 0.002 + i) * 0.7,
          0, Math.PI * 2
        );

        ctx.fillStyle = i % 2 ? "#ffc3f3" : "#c99aff";
        ctx.shadowColor = "#ed8cff";
        ctx.shadowBlur = 14;
        ctx.fill();
      }
    }

    function draw(timestamp) {
      if (roseStart === null) roseStart = timestamp;

      const elapsed = timestamp - roseStart;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // ФОНОВОЕ СИЯНИЕ
      const glow = ctx.createRadialGradient(
        300, 185, 5, 300, 185, 205
      );

      glow.addColorStop(0, "rgba(255,70,210,0.22)");
      glow.addColorStop(0.5, "rgba(150,55,255,0.11)");
      glow.addColorStop(1, "rgba(100,20,180,0)");

      ctx.fillStyle = glow;
      ctx.fillRect(70, 0, 460, 450);

      drawStem(elapsed);

      // ЛЁГКОЕ ПОКАЧИВАНИЕ
      ctx.save();
      ctx.translate(300, 185);
      ctx.rotate(Math.sin(elapsed * 0.00055) * 0.018);
      ctx.translate(-300, -185);

      // Сначала внешние лепестки, затем внутренние
      petals.forEach(function (petal) {
        drawPetal(petal, elapsed);
      });

      drawCenter(elapsed);

      ctx.restore();

      drawMagic(elapsed);

      // ФИНАЛЬНОЕ ПРИЗНАНИЕ
      if (elapsed > 14500) {
        const alpha = Math.min(1, (elapsed - 14500) / 2500);

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.textAlign = "center";
        ctx.font = "italic 17px Georgia";
        ctx.fillStyle = "#ffd0f4";
        ctx.shadowColor = "#ff54ce";
        ctx.shadowBlur = 16;
        ctx.fillText(
          "Моя любовь к тебе бесконечна ❤️",
          300, 490
        );
        ctx.restore();
      }

      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
  }

  // ПРОСМОТР ФОТОГРАФИЙ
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
