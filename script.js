
(function () {
  let roseStart = null;

  // ПЕРЕКЛЮЧЕНИЕ СТРАНИЦ
  function showPage(number) {
    document.querySelectorAll(".page").forEach(function (page) {
      page.classList.remove("active");
    });

    const target = document.getElementById("page" + number);
    if (target) target.classList.add("active");

    updateSecretsVisibility();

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
      const letter = document.getElementById("letter");
      if (letter) letter.style.display = "block";
    });
  }

  // УПРАВЛЕНИЕ ВИДИМОСТЬЮ СЕКРЕТОВ
  function updateSecretsVisibility() {
    const gallery = document.getElementById("page5");
    const secret = document.getElementById("secretLove");
    const secondSecret = document.querySelector(
      '#page5 > button[onclick*="buildLoveHeart"]'
    );

    const isGalleryActive = gallery &&
      gallery.classList.contains("active");

    if (secret) {
      secret.style.setProperty(
        "display",
        isGalleryActive ? "block" : "none",
        "important"
      );
    }

    if (secondSecret) {
      secondSecret.style.setProperty(
        "display",
        isGalleryActive ? "inline-block" : "none",
        "important"
      );
    }
  }

  const pageObserver = new MutationObserver(updateSecretsVisibility);

  document.querySelectorAll(".page").forEach(function (page) {
    pageObserver.observe(page, {
      attributes: true,
      attributeFilter: ["class"]
    });
  });

  updateSecretsVisibility();

  // ЗВЁЗДНОЕ НЕБО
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

  // РОЗА ИЗ СЛОВ
  const canvas = document.getElementById("roseCanvas");

  if (canvas) {
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;

    const words = [
      "Я ТЕБЯ ЛЮБЛЮ",
      "I LOVE YOU",
      "JE T'AIME",
      "TE AMO",
      "TI AMO",
      "ICH LIEBE DICH",
      "사랑해",
      "愛してる",
      "EU TE AMO",
      "SUKI DA YO",
      "Я ЛЮБЛЮ ТЕБЯ"
    ];

    const palette = [
      ["#6e185e", "#c52b91", "#ff9cdd"],
      ["#76218e", "#bd56d9", "#f4baff"],
      ["#92245e", "#ee5aaf", "#ffd0ec"],
      ["#512477", "#a84fc9", "#e7aaff"]
    ];

    const petals = [];
    const particles = [];

    function clamp(v, a, b) {
      return Math.max(a, Math.min(b, v));
    }

    function smooth(v) {
      v = clamp(v, 0, 1);
      return v * v * (3 - 2 * v);
    }

    function petalPath(length, width) {
      ctx.beginPath();
      ctx.moveTo(0, 0);

      ctx.bezierCurveTo(
        -width * 0.55, -length * 0.20,
        -width * 1.05, -length * 0.75,
        -width * 0.15, -length
      );

      ctx.bezierCurveTo(
        width * 0.30, -length * 1.12,
        width * 0.90, -length * 0.72,
        width * 0.55, -length * 0.35
      );

      ctx.bezierCurveTo(
        width * 0.42, -length * 0.12,
        width * 0.20, -length * 0.03,
        0, 0
      );

      ctx.closePath();
    }

    const layers = [
      { count: 13, length: 155, width: 65, radius: 25, delay: 0 },
      { count: 11, length: 132, width: 61, radius: 15, delay: 1800 },
      { count: 9, length: 105, width: 54, radius: 8, delay: 3600 },
      { count: 7, length: 78, width: 47, radius: 3, delay: 5400 },
      { count: 6, length: 53, width: 37, radius: 0, delay: 7200 }
    ];

    layers.forEach(function (layer, layerIndex) {
      for (let i = 0; i < layer.count; i++) {
        const angle =
          i * Math.PI * 2 / layer.count +
          layerIndex * 0.43;

        petals.push({
          angle: angle,
          length: layer.length,
          width: layer.width,
          radius: layer.radius,
          delay: layer.delay + i * 95,
          color: palette[layerIndex % palette.length],
          index: i + layerIndex * 7,
          layer: layerIndex,
          twist: (Math.random() - 0.5) * 0.2
        });
      }
    });

    for (let i = 0; i < 100; i++) {
      particles.push({
        angle: Math.random() * Math.PI * 2,
        radius: 100 + Math.random() * 140,
        speed: 0.00005 + Math.random() * 0.0001,
        size: 0.5 + Math.random() * 1.5,
        phase: Math.random() * 10
      });
    }

    function drawWords(petal, length, width, progress, time) {
      ctx.save();
      petalPath(length, width);
      ctx.clip();

      ctx.globalAlpha = 0.35 + progress * 0.65;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const fontSize = 7.5;
      ctx.font = "bold " + fontSize + "px Georgia";

      const rows = Math.ceil(length / 11);

      for (let row = 1; row < rows; row++) {
        const y = -row * 10.5;
        const t = row / rows;

        const rowWidth =
          width * (0.25 + Math.sin(t * Math.PI) * 0.8);

        const word = words[
          (row + petal.index + petal.layer) % words.length
        ];

        const repeat = Math.max(1, Math.ceil(rowWidth / 38));

        for (let j = -repeat; j <= repeat; j++) {
          const x =
            j * 38 + Math.sin(row * 0.6 + time * 0.0002) * 2;

          if (Math.abs(x) < rowWidth) {
            ctx.fillStyle = j % 2 === 0
              ? "#fff0ff"
              : "#ffd0f0";

            ctx.shadowColor = "#ff8be5";
            ctx.shadowBlur = 7;

            ctx.fillText(word, x, y);
          }
        }
      }

      ctx.restore();
    }

    function drawPetal(petal, elapsed) {
      const progress = smooth(
        (elapsed - petal.delay) / 6500
      );

      if (progress <= 0) return;

      const open = 0.18 + progress * 0.82;
      const length = petal.length * open;
      const width = petal.width * open;

      const sway =
        Math.sin(elapsed * 0.0006 + petal.index) * 0.018;

      const radius = petal.radius * progress;
      const cx = 300 + Math.sin(petal.angle) * radius;
      const cy = 185 - Math.cos(petal.angle) * radius * 0.65;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(petal.angle + sway + petal.twist * (1 - progress));

      petalPath(length, width);

      const gradient = ctx.createLinearGradient(
        -width, -length, width, 0
      );

      gradient.addColorStop(0, petal.color[2]);
      gradient.addColorStop(0.35, petal.color[1]);
      gradient.addColorStop(1, petal.color[0]);

      ctx.fillStyle = gradient;
      ctx.shadowColor = petal.color[1];
      ctx.shadowBlur = 17;
      ctx.fill();

      ctx.shadowBlur = 0;
      ctx.strokeStyle = "rgba(255,225,255,0.65)";
      ctx.lineWidth = 1.1;
      ctx.stroke();

      drawWords(petal, length, width, progress, elapsed);

      ctx.beginPath();
      ctx.moveTo(0, -3);
      ctx.quadraticCurveTo(
        width * 0.06,
        -length * 0.48,
        width * 0.12,
        -length * 0.94
      );

      ctx.strokeStyle = "rgba(255,225,255,0.26)";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.restore();
    }

    function drawCenter(elapsed) {
      const progress = smooth((elapsed - 3000) / 9000);
      if (progress <= 0) return;

      ctx.save();
      ctx.translate(300, 185);

      const pulse = 1 + Math.sin(elapsed * 0.0014) * 0.035;
      ctx.scale(progress * pulse, progress * pulse);

      for (let i = 0; i < 5; i++) {
        const angle = i * Math.PI * 0.4;
        ctx.save();
        ctx.rotate(angle);

        ctx.beginPath();
        ctx.ellipse(
          0, -9 - i * 2,
          13 + i * 2,
          25 + i * 2,
          0, 0, Math.PI * 2
        );

        const g = ctx.createLinearGradient(0, -30, 0, 18);
        g.addColorStop(0, "#ffeaff");
        g.addColorStop(0.4, "#ed73d1");
        g.addColorStop(1, "#84236e");

        ctx.fillStyle = g;
        ctx.shadowColor = "#ff72dc";
        ctx.shadowBlur = 18;
        ctx.fill();

        ctx.restore();
      }

      ctx.save();
      ctx.rotate(elapsed * 0.00008);

      for (let i = 0; i < 6; i++) {
        const angle = i * Math.PI / 3;
        const x = Math.cos(angle) * 13;
        const y = Math.sin(angle) * 10;

        ctx.font = "bold 6px Georgia";
        ctx.textAlign = "center";
        ctx.fillStyle = "#fff6ff";
        ctx.shadowColor = "#ffffff";
        ctx.shadowBlur = 8;
        ctx.fillText("LOVE", x, y);
      }

      ctx.restore();
      ctx.restore();
    }

    function drawStem(elapsed) {
      const progress = smooth(elapsed / 6000);

      ctx.save();
      ctx.globalAlpha = progress;

      ctx.beginPath();
      ctx.moveTo(300, 245);
      ctx.bezierCurveTo(282, 325, 320, 390, 300, 465);

      const gradient = ctx.createLinearGradient(280, 260, 320, 460);
      gradient.addColorStop(0, "#a9ffd0");
      gradient.addColorStop(1, "#138a5c");

      ctx.strokeStyle = gradient;
      ctx.lineWidth = 7;
      ctx.lineCap = "round";
      ctx.shadowColor = "#49ffad";
      ctx.shadowBlur = 14;
      ctx.stroke();

      [-1, 1].forEach(function (side, index) {
        ctx.save();
        ctx.translate(300, 355 + index * 36);
        ctx.rotate(side * 0.65);

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(side * 55, -48, side * 95, -8);
        ctx.quadraticCurveTo(side * 55, 34, 0, 0);

        ctx.fillStyle = "#238c63";
        ctx.shadowColor = "#50ffae";
        ctx.shadowBlur = 12;
        ctx.fill();

        ctx.strokeStyle = "#c8ffe0";
        ctx.stroke();

        ctx.restore();
      });

      ctx.restore();
    }

    function drawMagic(elapsed) {
      particles.forEach(function (p) {
        const angle = p.angle + elapsed * p.speed;
        const radius =
          p.radius + Math.sin(elapsed * 0.001 + p.phase) * 9;

        const x = 300 + Math.cos(angle) * radius;
        const y = 185 + Math.sin(angle) * radius * 0.72;

        const alpha =
          0.4 + (Math.sin(elapsed * 0.002 + p.phase) + 1) * 0.3;

        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = "#ffd0ff";
        ctx.shadowColor = "#e98cff";
        ctx.shadowBlur = 12;
        ctx.fill();
      });

      ctx.globalAlpha = 1;
    }

    function draw(timestamp) {
      if (roseStart === null) roseStart = timestamp;

      const elapsed = timestamp - roseStart;

      ctx.clearRect(0, 0, W, H);

      const glow = ctx.createRadialGradient(
        300, 185, 5, 300, 185, 210
      );

      glow.addColorStop(0, "rgba(255,70,210,0.23)");
      glow.addColorStop(0.5, "rgba(150,55,255,0.12)");
      glow.addColorStop(1, "rgba(100,20,180,0)");

      ctx.fillStyle = glow;
      ctx.fillRect(70, 0, 460, 450);

      drawStem(elapsed);

      ctx.save();
      ctx.translate(300, 185);
      ctx.rotate(Math.sin(elapsed * 0.0005) * 0.014);
      ctx.translate(-300, -185);

      petals.forEach(function (petal) {
        drawPetal(petal, elapsed);
      });

      drawCenter(elapsed);
      ctx.restore();

      drawMagic(elapsed);

      if (elapsed > 18000) {
        const alpha = smooth((elapsed - 18000) / 2200);

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.textAlign = "center";
        ctx.font = "italic 17px Georgia";
        ctx.fillStyle = "#ffd0f4";
        ctx.shadowColor = "#ff54ce";
        ctx.shadowBlur = 16;

        ctx.fillText(
          "Моя любовь к тебе бесконечна, милая ❤️",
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

  // МУЗЫКА
  const music = document.getElementById("loveMusic");
  const musicButton = document.getElementById("musicButton");

  if (music && musicButton) {
    musicButton.addEventListener("click", async function () {
      if (music.paused) {
        try {
          await music.play();
          musicButton.textContent = "♫ ❤️";
          musicButton.setAttribute(
            "aria-label",
            "Поставить музыку на паузу"
          );
        } catch (error) {
          alert("Не удалось запустить музыку. Проверь файл love.mp3.");
        }
      } else {
        music.pause();
        musicButton.textContent = "♡ 🎵";
        musicButton.setAttribute(
          "aria-label",
          "Включить музыку"
        );
      }
    });
  }
})();


// ==================================================
// 100 ПРИЧИН, ПОЧЕМУ Я ТЕБЯ ЛЮБЛЮ ❤️
// ==================================================

const loveReasons = [
  "Потому что ты делаешь мой мир прекраснее.",
  "Потому что твоя улыбка способна растопить моё сердце.",
  "Потому что рядом с тобой я чувствую себя счастливым.",
  "Потому что ты особенная.",
  "Потому что мне нравится смотреть в твои глаза.",
  "Потому что твой голос для меня самый родной.",
  "Потому что даже обычный день с тобой становится особенным.",
  "Потому что ты умеешь поднимать мне настроение.",
  "Потому что я скучаю по тебе, даже когда мы недавно виделись.",
  "Потому что мне хочется делиться с тобой всем.",
  "Потому что ты заставляешь меня улыбаться без причины.",
  "Потому что мне нравится заботиться о тебе.",
  "Потому что ты вдохновляешь меня становиться лучше.",
  "Потому что с тобой я могу быть собой.",
  "Потому что твои объятия — моё любимое место.",
  "Потому что мне дорого каждое мгновение рядом с тобой.",
  "Потому что ты умеешь делать меня спокойнее.",
  "Потому что я люблю слушать твои истории.",
  "Потому что мне нравится твой смех.",
  "Потому что ты наполняешь мою жизнь теплом.",
  "Потому что я хочу узнавать тебя снова и снова.",
  "Потому что мне важны твои чувства.",
  "Потому что я хочу поддерживать тебя.",
  "Потому что ты делаешь меня счастливее.",
  "Потому что я люблю наши разговоры.",
  "Потому что мне нравится проводить с тобой время.",
  "Потому что ты прекрасна даже тогда, когда сама этого не замечаешь.",
  "Потому что я думаю о тебе перед сном.",
  "Потому что я хочу видеть твою улыбку каждое утро.",
  "Потому что ты стала важной частью моей жизни.",
  "Потому что мне хочется обнимать тебя бесконечно.",
  "Потому что с тобой даже тишина приятная.",
  "Потому что я ценю твою доброту.",
  "Потому что мне нравится твоя нежность.",
  "Потому что ты умеешь удивлять меня.",
  "Потому что я хочу создавать с тобой воспоминания.",
  "Потому что мне нравится твоя искренность.",
  "Потому что ты даришь мне вдохновение.",
  "Потому что я радуюсь каждому твоему сообщению.",
  "Потому что мне хочется быть рядом в трудные моменты.",
  "Потому что я люблю твои маленькие привычки.",
  "Потому что ты делаешь моё сердце теплее.",
  "Потому что мне нравится держать тебя за руку.",
  "Потому что я хочу путешествовать с тобой.",
  "Потому что ты умеешь быть самой собой.",
  "Потому что я горжусь тобой.",
  "Потому что мне важно твоё счастье.",
  "Потому что я хочу исполнять твои маленькие желания.",
  "Потому что ты делаешь мою жизнь ярче.",
  "Потому что я люблю твою улыбку по утрам.",
  "Потому что мне нравится мечтать о нашем будущем.",
  "Потому что ты мой любимый человек.",
  "Потому что я хочу встречать с тобой новые дни.",
  "Потому что рядом с тобой время летит незаметно.",
  "Потому что я люблю твои объятия.",
  "Потому что ты умеешь быть нежной.",
  "Потому что я хочу беречь тебя.",
  "Потому что ты заслуживаешь всего самого прекрасного.",
  "Потому что мне нравится смотреть на тебя.",
  "Потому что я люблю даже наши самые простые моменты.",
  "Потому что ты делаешь меня добрее.",
  "Потому что мне хочется смеяться вместе с тобой.",
  "Потому что я хочу быть твоей поддержкой.",
  "Потому что ты даришь мне чувство дома.",
  "Потому что я люблю твои неожиданные улыбки.",
  "Потому что мне нравится узнавать, что ты думаешь.",
  "Потому что я хочу разделять с тобой радость.",
  "Потому что я хочу вместе преодолевать трудности.",
  "Потому что ты очень дорога мне.",
  "Потому что я люблю твою индивидуальность.",
  "Потому что мне нравится заботиться о твоём комфорте.",
  "Потому что я хочу быть причиной твоей улыбки.",
  "Потому что ты делаешь даже дождливый день светлым.",
  "Потому что я люблю наши общие шутки.",
  "Потому что мне нравится просто быть рядом.",
  "Потому что я хочу узнавать новые места вместе с тобой.",
  "Потому что ты вдохновляешь меня мечтать.",
  "Потому что я ценю каждую минуту с тобой.",
  "Потому что мне нравится твоя улыбка, когда ты счастлива.",
  "Потому что я хочу поддерживать твои мечты.",
  "Потому что ты делаешь моё сердце счастливым.",
  "Потому что я люблю говорить тебе приятные слова.",
  "Потому что мне хочется делиться с тобой планами.",
  "Потому что ты мой самый дорогой человек.",
  "Потому что я хочу дарить тебе цветы без повода.",
  "Потому что мне нравится видеть, как ты радуешься.",
  "Потому что я хочу быть рядом не только в хорошие дни.",
  "Потому что ты наполняешь мою жизнь смыслом.",
  "Потому что я люблю твою нежную улыбку.",
  "Потому что мне нравится засыпать с мыслями о тебе.",
  "Потому что я хочу просыпаться рядом с тобой.",
  "Потому что ты делаешь моё будущее светлее.",
  "Потому что я хочу беречь наши отношения.",
  "Потому что ты — моё маленькое чудо.",
  "Потому что я выбираю тебя снова и снова.",
  "Потому что мне хочется пройти с тобой долгий путь.",
  "Потому что я люблю тебя такой, какая ты есть.",
  "Потому что с тобой я верю в самое прекрасное.",
  "Потому что ты — это ты, и этого уже достаточно.",
  "Потому что моя любовь к тебе не заканчивается на ста причинах."
];

let currentReason = 0;

function showReason(index) {
  currentReason = Math.max(
    0,
    Math.min(index, loveReasons.length - 1)
  );

  const number = document.getElementById("reasonNumber");
  const text = document.getElementById("reasonText");
  const button = document.getElementById("nextReason");

  if (number) {
    number.textContent = "Причина №" + (currentReason + 1);
  }

  if (text) {
    text.textContent = loveReasons[currentReason];
  }

  if (button) {
    button.textContent =
      currentReason === loveReasons.length - 1
        ? "Я люблю тебя, милая ❤️"
        : "Следующая причина 💕";
  }
}

function nextReason() {
  if (currentReason < loveReasons.length - 1) {
    showReason(currentReason + 1);
  } else {
    showReason(0);
  }
}

window.showReason = showReason;
window.nextReason = nextReason;


// ДОБАВЛЯЕМ КНОПКУ НА ПОСЛЕДНЮЮ СТРАНИЦУ
document.addEventListener("DOMContentLoaded", function () {
  const finalPage = document.getElementById("page4");

  if (!finalPage) return;

  if (document.getElementById("openReasonsButton")) return;

  const button = document.createElement("button");

  button.id = "openReasonsButton";
  button.className = "reasons-button";
  button.textContent = "Ещё 100 причин, почему я тебя люблю 💗";

  button.onclick = function () {
    if (typeof window.nextPage === "function") {
      window.nextPage(7);
      showReason(0);
    }
  };

  finalPage.appendChild(button);
});
