(function () {
  const line1 = "Olá, eu sou";
  const line2 = "Arthur Barone!";
  const el = document.getElementById("typewriter");
  let i = 0, j = 0;

  function cursor() {
    return '<span class="cursor">|</span>';
  }

  function render() {
    if (i <= line1.length && j === 0) {
      el.innerHTML = '<span class="line-regular">' + line1.slice(0, i) + cursor() + '</span>';
    } else {
      el.innerHTML = '<span class="line-regular">' + line1 + '</span><br>' +
        '<span class="line-bold">' + line2.slice(0, j) + cursor() + '</span>';
    }
  }

  function type() {
    if (i < line1.length) {
      i++;
      render();
      setTimeout(type, 60);
    } else if (j < line2.length) {
      j++;
      render();
      setTimeout(type, j === 1 ? 400 : 60);
    }
  }

  if (el) {
    render();
    type();
  }

  // Ícone do fundo do hero: segue o mouse e a rolagem
  var heroMark = document.querySelector(".hero-mark-wrap");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (heroMark && !reduceMotion) {
    var mx = 0, my = 0, cx = 0, cy = 0, sy = 0;
    window.addEventListener("mousemove", function (e) {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });
    (function loop() {
      cx += (mx - cx) * 0.06;
      cy += (my - cy) * 0.06;
      sy = Math.min(window.scrollY, window.innerHeight);
      heroMark.style.transform =
        "translate3d(" + (cx * -40) + "px," + (cy * -30 + sy * 0.25) + "px,0) rotate(" + (sy * 0.08) + "deg)";
      requestAnimationFrame(loop);
    })();
  }

  // Header: fundo ao rolar
  var header = document.querySelector(".site-header");
  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 20);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Menu mobile
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  function setMenu(open) {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    document.body.classList.toggle("menu-open", open);
  }
  toggle.addEventListener("click", function () {
    setMenu(!nav.classList.contains("open"));
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });

  // Rolagem suave para todos os links internos
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        setMenu(false);
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Link ativo conforme a seção visível
  var navLinks = Array.prototype.slice.call(nav.querySelectorAll("a"));
  if ("IntersectionObserver" in window) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = "#" + entry.target.id;
        navLinks.forEach(function (a) {
          a.classList.toggle("active", a.getAttribute("href") === id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (sec) {
      sectionObserver.observe(sec);
    });

    // Animação de entrada
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el, idx) {
      if (el.parentElement.classList.contains("servicos")) {
        el.style.transitionDelay = (Array.prototype.indexOf.call(el.parentElement.children, el) * 50) + "ms";
      }
      revealObserver.observe(el);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("visible");
    });
  }

  // Slider de identidades visuais: avança sozinho quando visível, pausa com o cursor
  document.querySelectorAll(".slider").forEach(function (slider) {
    var track = slider.querySelector(".slider-track");
    var items = Array.prototype.slice.call(track.children);
    var dotsBox = slider.querySelector(".slider-dots");
    var delay = parseInt(slider.getAttribute("data-autoplay"), 10) || 3500;
    var index = 0, maxIndex = 0, dots = [];
    var visible = false, hovered = false, elapsed = 0, last = null;

    function perView() {
      var vw = slider.querySelector(".slider-viewport").clientWidth;
      return Math.max(1, Math.round(vw / items[0].offsetWidth));
    }

    function buildDots() {
      maxIndex = Math.max(0, items.length - perView());
      dotsBox.innerHTML = "";
      dots = [];
      for (var d = 0; d <= maxIndex; d++) {
        var b = document.createElement("button");
        b.type = "button";
        b.setAttribute("aria-label", "Ir para o projeto " + (d + 1));
        b.addEventListener("click", (function (n) { return function () { go(n); }; })(d));
        dotsBox.appendChild(b);
        dots.push(b);
      }
      go(Math.min(index, maxIndex));
    }

    function go(n) {
      index = n > maxIndex ? 0 : n < 0 ? maxIndex : n;
      track.style.transform = "translateX(" + (-items[index].offsetLeft) + "px)";
      dots.forEach(function (b, k) { b.classList.toggle("active", k === index); });
      elapsed = 0;
    }

    slider.querySelector(".slider-btn.prev").addEventListener("click", function () { go(index - 1); });
    slider.querySelector(".slider-btn.next").addEventListener("click", function () { go(index + 1); });
    slider.addEventListener("mouseenter", function () { hovered = true; });
    slider.addEventListener("mouseleave", function () { hovered = false; });
    slider.addEventListener("focusin", function () { hovered = true; });
    slider.addEventListener("focusout", function () { hovered = false; });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
      }, { threshold: 0.35 }).observe(slider);
    } else {
      visible = true;
    }

    function tick(t) {
      var dt = last === null ? 0 : t - last;
      last = t;
      var playing = visible && !hovered && !reduceMotion;
      if (playing) {
        elapsed += dt;
        if (elapsed >= delay) go(index + 1);
      }
      var active = dots[index];
      if (active) {
        active.classList.toggle("playing", playing);
        active.style.setProperty("--p", Math.min(100, (elapsed / delay) * 100) + "%");
      }
      requestAnimationFrame(tick);
    }

    window.addEventListener("resize", buildDots);
    buildDots();
    requestAnimationFrame(tick);
  });

  var carousel = document.getElementById("sobre-carousel");
  if (carousel) {
    var images = Array.prototype.slice.call(
      carousel.querySelectorAll(".carousel-img")
    );
    var dots = Array.prototype.slice.call(
      carousel.querySelectorAll(".carousel-dot")
    );
    var prev = carousel.querySelector(".carousel-btn.prev");
    var next = carousel.querySelector(".carousel-btn.next");
    var current = 0;

    function goTo(index) {
      current = (index + images.length) % images.length;
      images.forEach(function (img, i) {
        img.classList.toggle("active", i === current);
      });
      dots.forEach(function (dot, i) {
        dot.classList.toggle("active", i === current);
      });
    }

    prev.addEventListener("click", function () {
      goTo(current - 1);
    });
    next.addEventListener("click", function () {
      goTo(current + 1);
    });
    dots.forEach(function (dot, i) {
      dot.addEventListener("click", function () {
        goTo(i);
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") goTo(current - 1);
      if (e.key === "ArrowRight") goTo(current + 1);
    });
  }
})();
