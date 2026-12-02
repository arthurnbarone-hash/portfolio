(function () {
  const line1 = "Olá, eu sou";
  const line2 = "Arthur Barone!";
  const emojis = [
    "https://cdn.jsdelivr.net/npm/apple-color-emoji@1.0.1/images/d83d-dcf2.png",
    "https://cdn.jsdelivr.net/npm/apple-color-emoji@1.0.1/images/270d-d83c-dffb.png",
    "https://cdn.jsdelivr.net/npm/apple-color-emoji@1.0.1/images/d83c-dfaf.png",
    "https://cdn.jsdelivr.net/npm/apple-color-emoji@1.0.1/images/d83d-dcca.png",
    "https://cdn.jsdelivr.net/npm/apple-color-emoji@1.0.1/images/d83d-dca1.png",
    "https://cdn.jsdelivr.net/npm/apple-color-emoji@1.0.1/images/d83d-dd0d.png"
  ];
  const el = document.getElementById("typewriter");
  let i = 0, j = 0, k = 0;
  let phase = 0;

  function cursor() {
    return '<span class="cursor">|</span>';
  }

  function render(emojiImg) {
    let html;
    if (phase === 0) {
      html = '<span class="line-regular">' + line1.slice(0, i) + cursor() + '</span>';
    } else if (phase === 1) {
      html = '<span class="line-regular">' + line1 + '</span><br>' +
        '<span class="line-bold">' + line2.slice(0, j) + cursor() + '</span>';
    } else {
      html = '<span class="line-regular">' + line1 + '</span><br>' +
        '<span class="line-bold">' + line2 + '</span><br>' +
        '<span class="line-emoji">' + (emojiImg ? '<img src="' + emojiImg + '" alt="">' : '') + cursor() + '</span>';
    }
    el.innerHTML = html;
  }

  function type() {
    if (phase === 0) {
      if (i < line1.length) {
        render();
        i++;
        setTimeout(type, 60);
      } else {
        render();
        phase = 1;
        setTimeout(type, 400);
      }
    } else if (phase === 1) {
      if (j < line2.length) {
        render();
        j++;
        setTimeout(type, 60);
      } else {
        render();
        phase = 2;
        setTimeout(type, 500);
      }
    } else {
      render(emojis[k]);
      k++;
      if (k >= emojis.length) k = 0;
      setTimeout(function () {
        render();
        setTimeout(type, 500);
      }, 1400);
    }
  }

  if (el) type();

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
