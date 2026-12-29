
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

  // Звёздное небо
  const stars = document.getElementById("stars");

  for (let i = 0; i < 130; i++) {
    const star = document.createElement("div");
    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 3 + "s";
    stars.appendChild(star);
  }

  // Роза из слов любви
  const canvas = document.getElementById("roseCanvas");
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

  const colors = [
    "#ff72d2",
    "#e9a0ff",
    "#c77dff",
    "#ffb5ec",
    "#f04bba",
    "#d9a1ff"
  ];

  function createPetal(angle, radius, length, width, color, delay) {
    const points = [];

    for (let x = -length / 2; x <= length / 2; x += 38) {
      for (let y = -width / 2; y <= width / 2; y += 15) {
        const shape =
          (x * x) / (length * length / 4) +
          (y * y) / (width * width / 4);

        if (shape < 0.85) {
          points.push({
            x: x,
            y: y,
            word: words[Math.floor(Math.random() * words.length)]
          });
        }
      }
    }

    petals.push({
      angle,
      radius,
      points,
      color,
      delay
    });
  }

  const layers = [
    { count: 7, radius: 12, length: 95, width: 43 },
    { count: 9, radius: 28, length: 105, width: 39 },
    { count: 11, radius: 45, length: 110, width: 35 },
    { count: 13, radius: 58, length: 105, width: 30 }
  ];

  layers.forEach(function (layer, index) {
    for (let i = 0; i < layer.count; i++) {
      const angle = (i / layer.count) * Math.PI * 2 + index * 0.24;

      createPetal(
        angle,
        layer.radius,
        layer.length,
        layer.width,
        colors[(i + index) % colors.length],
        index * 0.13 + i * 0.012
      );
    }
  });

  // Стебель и листья
  const leaves = [];

  for (let i = 0; i < 40; i++) {
    leaves.push({
      x: (Math.random() - 0.5) * 55,
      y: 100 + Math.random() * 100,
      word: words[Math.floor(Math.random() * words.length)],
      color: Math.random() > 0.5 ? "#65efa6" : "#b2ffce"
    });
  }

  let startTime = null;

  function draw(timestamp) {
    if (!startTime) startTime = timestamp;

    const time = timestamp - startTime;
    const progress = Math.min(time / 6500, 1);

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    ctx.translate(300, 190);
    ctx.rotate(Math.sin(time * 0.0005) * 0.025);

    // Стебель
    ctx.beginPath();
    ctx.moveTo(0, 70);
    ctx.quadraticCurveTo(-15, 180, 0, 255);
    ctx.strokeStyle = "#35c982";
    ctx.lineWidth = 5;
    ctx.shadowColor = "#48ffa0";
    ctx.shadowBlur = 18;
    ctx.stroke();

    // Лепестки из слов
    petals.forEach(function (petal) {
      const visible = Math.max(
        0,
        Math.min(1, (progress - petal.delay) * 2.5)
      );

      if (visible <= 0) return;

      petal.points.forEach(function (point) {
        const x =
          Math.cos(petal.angle) * (petal.radius + point.x) -
          Math.sin(petal.angle) * point.y;

        const y =
          Math.sin(petal.angle) * (petal.radius + point.x) +
          Math.cos(petal.angle) * point.y;

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(petal.angle * 0.2);

        ctx.globalAlpha = visible;
        ctx.fillStyle = petal.color;
        ctx.shadowColor = petal.color;
        ctx.shadowBlur = 12;
        ctx.font = "bold 10px Georgia";
        ctx.textAlign = "center";
        ctx.fillText(point.word, 0, 0);

        ctx.restore();
      });
    });

    // Листья из слов
    leaves.forEach(function (leaf, i) {
      ctx.save();
      ctx.globalAlpha = progress;
      ctx.fillStyle = leaf.color;
      ctx.shadowColor = leaf.color;
      ctx.shadowBlur = 10;
      ctx.font = "bold 9px Georgia";
      ctx.textAlign = "center";

      const side = i % 2 === 0 ? -1 : 1;
      const x = side * (30 + Math.abs(leaf.x));
      const y = leaf.y;

      ctx.translate(x, y);
      ctx.rotate(side * -0.3);
      ctx.fillText(leaf.word, 0, 0);
      ctx.restore();
    });

    ctx.restore();

    // Светящиеся частицы вокруг розы
    for (let i = 0; i < 28; i++) {
      const angle = time * 0.0003 + i * 0.7;
      const radius = 130 + Math.sin(time * 0.001 + i) * 18;

      const x = 300 + Math.cos(angle) * radius;
      const y = 190 + Math.sin(angle) * radius * 0.8;

      ctx.beginPath();
      ctx.arc(x, y, 1.5 + Math.sin(time * 0.003 + i), 0, Math.PI * 2);
      ctx.fillStyle = "#e9a0ff";
      ctx.shadowColor = "#d879ff";
      ctx.shadowBlur = 15;
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

    requestAnimationFrame(draw);
  }

  draw();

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
