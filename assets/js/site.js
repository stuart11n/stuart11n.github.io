(function () {
  var heroPool = [
    "/assets/images/fc1.jpg",
    "/assets/images/fc-plus.jpg",
    "/assets/images/IMG_2121.jpg",
    "/assets/images/IMG_2035.JPG",
    "/assets/images/32bb0f70-5cc1-479b-a1b6-6b0a85d70dbe.jpg",
    "/assets/images/69d98f47-a2a2-4eeb-af7e-f937f299e673-1775774499992-3.jpg",
    "/assets/images/IMG_2030.JPG",
    "/assets/images/IMG_2010.webp",
    "/assets/images/1-1776213814761-1.JPG"
  ];

  var main = document.getElementById("hero-img-main");
  var floatImg = document.getElementById("hero-img-float");
  if (main && floatImg && heroPool.length >= 2) {
    var pool = heroPool.slice();
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = pool[i];
      pool[i] = pool[j];
      pool[j] = tmp;
    }
    main.src = pool[0];
    floatImg.src = pool[1];
  }

  var cards = Array.prototype.slice.call(document.querySelectorAll(".project-card"));
  var filterLinks = Array.prototype.slice.call(document.querySelectorAll(".filter-link"));
  var emptyMsg = document.querySelector(".project-filter-empty");
  var validFilters = { product: true, project: true, audio: true, software: true, aviasim: true };

  function currentFilter() {
    try {
      var params = new URLSearchParams(window.location.search);
      var filter = params.get("filter");
      return validFilters[filter] ? filter : null;
    } catch (e) {
      return null;
    }
  }

  function revealCards(list) {
    list.forEach(function (card, i) {
      card.classList.remove("is-visible");
      if (card.hidden) return;
      card.style.transitionDelay = Math.min(i * 0.05, 0.25) + "s";
      requestAnimationFrame(function () {
        card.classList.add("is-visible");
      });
    });
  }

  function applyFilter(filter, updateUrl) {
    var visibleCount = 0;
    cards.forEach(function (card) {
      var tags = (card.getAttribute("data-tags") || "").split(/\s+/);
      var show = !filter || tags.indexOf(filter) !== -1;
      card.hidden = !show;
      if (show) visibleCount += 1;
    });
    filterLinks.forEach(function (link) {
      link.classList.toggle("is-active", link.getAttribute("data-filter") === filter);
    });
    if (emptyMsg) emptyMsg.hidden = visibleCount > 0;

    if (updateUrl && window.history && window.history.replaceState) {
      var url = window.location.pathname;
      if (filter) url += "?filter=" + encodeURIComponent(filter);
      window.history.replaceState({}, "", url);
    }

    if (cards.length) {
      revealCards(cards.filter(function (card) { return !card.hidden; }));
    }
  }

  // On homepage, intercept nav filter clicks so we don't full-reload
  if (cards.length) {
    filterLinks.forEach(function (link) {
      link.addEventListener("click", function (event) {
        var filter = link.getAttribute("data-filter");
        if (!filter || !validFilters[filter]) return;
        event.preventDefault();
        applyFilter(filter, true);
        // No page load happens here, so close the mobile menu ourselves.
        var navToggle = document.getElementById("nav-trigger");
        if (navToggle) navToggle.checked = false;
        var anchor = document.getElementById("projects");
        if (anchor) {
          anchor.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    applyFilter(currentFilter(), false);

    if (!("IntersectionObserver" in window)) {
      revealCards(cards.filter(function (card) { return !card.hidden; }));
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    cards.forEach(function (card, i) {
      if (card.hidden) return;
      card.style.transitionDelay = Math.min(i * 0.05, 0.25) + "s";
      observer.observe(card);
    });
  } else {
    // Mark active filter link when on other pages after navigating back isn't needed;
    // highlight if URL somehow has filter (won't on about). No-op.
    var filter = currentFilter();
    filterLinks.forEach(function (link) {
      link.classList.toggle("is-active", link.getAttribute("data-filter") === filter);
    });
  }

  // Underline tabs (.tabs / .tabs__list / .tabs__tab / .tabs__panel)
  Array.prototype.forEach.call(document.querySelectorAll(".tabs"), function (root) {
    var list = root.querySelector(".tabs__list");
    if (!list) return;
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
    var panels = tabs.map(function (tab) {
      return document.getElementById(tab.getAttribute("aria-controls"));
    });

    var tiles = root.classList.contains("tabs--tiles");
    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function tileFullyVisible(tab) {
      var listRect = list.getBoundingClientRect();
      var tabRect = tab.getBoundingClientRect();
      return tabRect.left >= listRect.left - 1 && tabRect.right <= listRect.right + 1;
    }

    function tileScrollStart(tab) {
      var listRect = list.getBoundingClientRect();
      var tabRect = tab.getBoundingClientRect();
      return tabRect.left - listRect.left + list.scrollLeft;
    }

    function scrollTileIntoView(tab) {
      if (tileFullyVisible(tab)) return;
      var listRect = list.getBoundingClientRect();
      var tabRect = tab.getBoundingClientRect();
      var maxScroll = Math.max(0, list.scrollWidth - list.clientWidth);
      var snaps = tabs.map(tileScrollStart);
      snaps.push(maxScroll);
      var next = list.scrollLeft;
      if (tabRect.right > listRect.right + 1) {
        var needRight = list.scrollLeft + (tabRect.right - listRect.right);
        next = maxScroll;
        snaps.forEach(function (pos) {
          if (pos + 1 >= needRight && pos < next) next = pos;
        });
      } else if (tabRect.left < listRect.left - 1) {
        var needLeft = list.scrollLeft - (listRect.left - tabRect.left);
        next = 0;
        snaps.forEach(function (pos) {
          if (pos - 1 <= needLeft && pos > next) next = pos;
        });
      }
      next = Math.max(0, Math.min(maxScroll, next));
      if (list.scrollTo) {
        list.scrollTo({ left: next, behavior: reduceMotion ? "auto" : "smooth" });
      } else {
        list.scrollLeft = next;
      }
    }

    function tabSlug(tab) {
      var explicit = tab.getAttribute("data-tab");
      if (explicit) return explicit.toLowerCase();
      var id = tab.id || "";
      var match = id.match(/-tab-(.+)$/);
      return (match ? match[1] : id).toLowerCase();
    }

    function tabKeys(tab) {
      var keys = [tabSlug(tab)];
      var alias = tab.getAttribute("data-tab-alias");
      if (alias) {
        alias.split(/\s+/).forEach(function (item) {
          if (item) keys.push(item.toLowerCase());
        });
      }
      return keys;
    }

    function indexFromHash(raw) {
      var key = (raw || "").replace(/^#/, "").trim().toLowerCase();
      if (!key) return -1;
      for (var i = 0; i < tabs.length; i++) {
        if (tabKeys(tabs[i]).indexOf(key) !== -1) return i;
        if ((tabs[i].id || "").toLowerCase() === key) return i;
        if (panels[i] && (panels[i].id || "").toLowerCase() === key) return i;
      }
      return -1;
    }

    function activate(index, focusTab, revealTile, updateHash) {
      tabs.forEach(function (tab, i) {
        var on = i === index;
        tab.setAttribute("aria-selected", on ? "true" : "false");
        tab.tabIndex = on ? 0 : -1;
        if (panels[i]) panels[i].hidden = !on;
      });
      if (focusTab) tabs[index].focus();
      if (tiles && revealTile) scrollTileIntoView(tabs[index]);
      if (updateHash && window.history && window.history.replaceState) {
        var slug = tabSlug(tabs[index]);
        if (slug) {
          try {
            window.history.replaceState(null, "", "#" + slug);
          } catch (e) {}
        }
      }
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () {
        activate(i, false, true, true);
      });
      tab.addEventListener("keydown", function (event) {
        var next = i;
        if (event.key === "ArrowRight" || event.key === "ArrowDown") {
          next = (i + 1) % tabs.length;
        } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
          next = (i - 1 + tabs.length) % tabs.length;
        } else if (event.key === "Home") {
          next = 0;
        } else if (event.key === "End") {
          next = tabs.length - 1;
        } else {
          return;
        }
        event.preventDefault();
        activate(next, true, true, true);
      });
    });

    function syncFromHash(smooth) {
      var idx = indexFromHash(window.location.hash);
      if (idx !== -1) {
        activate(idx, false, true, false);
        if (root.scrollIntoView) {
          root.scrollIntoView({
            behavior: smooth && !reduceMotion ? "smooth" : "auto",
            block: "start"
          });
        }
      }
    }
    syncFromHash(false);
    window.addEventListener("hashchange", function () {
      syncFromHash(true);
    });

    if (tiles) {
      var dragging = false;
      var moved = false;
      var startX = 0;
      var startScroll = 0;

      list.addEventListener("pointerdown", function (event) {
        if (event.pointerType !== "mouse" || event.button !== 0) return;
        dragging = true;
        moved = false;
        startX = event.clientX;
        startScroll = list.scrollLeft;
      });
      list.addEventListener("pointermove", function (event) {
        if (!dragging) return;
        var dx = event.clientX - startX;
        if (!moved && Math.abs(dx) < 8) return;
        if (!moved) {
          moved = true;
          list.classList.add("is-dragging");
          if (list.setPointerCapture) list.setPointerCapture(event.pointerId);
        }
        list.scrollLeft = startScroll - dx;
      });
      function endDrag() {
        dragging = false;
        list.classList.remove("is-dragging");
      }
      list.addEventListener("pointerup", endDrag);
      list.addEventListener("pointercancel", endDrag);
      list.addEventListener("click", function (event) {
        if (!moved) return;
        event.preventDefault();
        event.stopPropagation();
        moved = false;
      }, true);
    }

    var selected = tabs.findIndex(function (tab) {
      return tab.getAttribute("aria-selected") === "true";
    });
    activate(selected >= 0 ? selected : 0, false, false);
  });

  // Image carousels (.carousel / .carousel__track / .carousel__slide)
  Array.prototype.forEach.call(document.querySelectorAll("[data-carousel]"), function (root) {
    var track = root.querySelector(".carousel__track");
    var slides = Array.prototype.slice.call(root.querySelectorAll(".carousel__slide"));
    var prev = root.querySelector("[data-carousel-prev]");
    var next = root.querySelector("[data-carousel-next]");
    var dotsWrap = root.querySelector(".carousel__dots");
    var caption = root.querySelector(".carousel__caption");
    if (!track || slides.length === 0) return;

    var index = 0;
    var dots = [];
    if (dotsWrap) {
      slides.forEach(function (_, i) {
        var dot = document.createElement("button");
        dot.type = "button";
        dot.className = "carousel__dot";
        dot.setAttribute("aria-label", "Show slide " + (i + 1) + " of " + slides.length);
        dot.addEventListener("click", function () { go(i); });
        dotsWrap.appendChild(dot);
        dots.push(dot);
      });
    }

    var timer = null;
    var paused = false;
    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var intervalMs = parseInt(root.getAttribute("data-carousel-interval"), 10) || 3000;

    function stopAuto() {
      if (timer !== null) {
        clearInterval(timer);
        timer = null;
      }
    }

    function startAuto() {
      stopAuto();
      if (paused || reduceMotion || slides.length < 2) return;
      timer = setInterval(function () {
        if (!document.hidden && root.offsetParent !== null) {
          go(index + 1, false);
        }
      }, intervalMs);
    }

    function go(i, resetTimer) {
      index = ((i % slides.length) + slides.length) % slides.length;
      track.style.transform = "translateX(-" + (index * 100) + "%)";
      slides.forEach(function (slide, si) {
        slide.setAttribute("aria-hidden", si === index ? "false" : "true");
      });
      dots.forEach(function (dot, di) {
        if (di === index) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
      if (caption) {
        caption.textContent = slides[index].getAttribute("data-caption") || "";
      }
      if (resetTimer !== false) startAuto();
    }

    root.addEventListener("mouseenter", function () { paused = true; stopAuto(); });
    root.addEventListener("mouseleave", function () { paused = false; startAuto(); });
    root.addEventListener("focusin", function () { paused = true; stopAuto(); });
    root.addEventListener("focusout", function (event) {
      if (!root.contains(event.relatedTarget)) {
        paused = false;
        startAuto();
      }
    });

    if (prev) prev.addEventListener("click", function () { go(index - 1); });
    if (next) next.addEventListener("click", function () { go(index + 1); });

    root.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        go(index - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        go(index + 1);
      }
    });

    var touchStartX = null;
    track.addEventListener("touchstart", function (event) {
      if (event.touches.length === 1) touchStartX = event.touches[0].clientX;
    }, { passive: true });
    track.addEventListener("touchend", function (event) {
      if (touchStartX === null || !event.changedTouches.length) return;
      var dx = event.changedTouches[0].clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(dx) > 40) go(dx < 0 ? index + 1 : index - 1);
    }, { passive: true });

    go(0);
  });
})();
