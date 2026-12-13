/* ==========================================================================
   SHELTRA — interactions
   Vanilla JS. No dependencies. Everything here is client-side only:
   the enquiry form validates but never sends anything.
   ========================================================================== */
(function () {
  "use strict";

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------
     Sticky header state
  ------------------------------------------------------------------ */
  var header = $(".site-header");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------
     Mobile navigation
  ------------------------------------------------------------------ */
  var navToggle = $(".nav-toggle");
  var nav = $("#primary-nav");

  function closeMenu() {
    if (!nav || !navToggle) return;
    nav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
    document.body.classList.remove("menu-open");
  }

  if (nav && navToggle) {
    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.classList.toggle("menu-open", open);
    });

    $$("a", nav).forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) closeMenu();
    });
  }

  /* ------------------------------------------------------------------
     Navigation highlighting is set per page in the markup
     (`class="active"` + aria-current), so no scroll observer is needed here.
  ------------------------------------------------------------------ */

  /* ------------------------------------------------------------------
     Reveal-on-scroll
  ------------------------------------------------------------------ */
  var revealEls = $$(".reveal");
  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ------------------------------------------------------------------
     Animated statistics
  ------------------------------------------------------------------ */
  var counters = $$("[data-count]");
  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

  function animateCounter(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (isNaN(target)) return;
    if (prefersReducedMotion) {
      el.textContent = target.toLocaleString("en-IN");
      return;
    }
    var duration = 1400;
    var start = null;

    function step(ts) {
      if (start === null) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      var value = Math.round(target * easeOutCubic(progress));
      el.textContent = value.toLocaleString("en-IN");
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toLocaleString("en-IN");
      }
    }
    requestAnimationFrame(step);
  }

  if (counters.length) {
    if (!prefersReducedMotion && "IntersectionObserver" in window) {
      var counterObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.6 }
      );
      counters.forEach(function (el) { counterObserver.observe(el); });
    } else {
      counters.forEach(animateCounter);
    }
  }

  /* ------------------------------------------------------------------
     Adoptable animals — prototype data
     Replace with a fetch() to the registry API later.
  ------------------------------------------------------------------ */
  var pets = [
    {
      name: "Biscuit",
      species: "dog",
      breed: "Indian Pariah mix",
      age: "2 yrs",
      sex: "Male",
      traits: ["Vaccinated", "Neutered"],
      status: "Ready to adopt",
      emoji: "\uD83D\uDC15",
      a: "#f6c9a8",
      b: "#e08a5c"
    },
    {
      name: "Clementine",
      species: "cat",
      breed: "Domestic shorthair",
      age: "1 yr",
      sex: "Female",
      traits: ["Vaccinated", "Spayed"],
      status: "Ready to adopt",
      emoji: "\uD83D\uDC08",
      a: "#f3d2dc",
      b: "#cf8fa6"
    },
    {
      name: "Pepper",
      species: "dog",
      breed: "Beagle mix",
      age: "4 yrs",
      sex: "Female",
      traits: ["Vaccinated", "Gentle"],
      status: "Foster needed",
      emoji: "\uD83D\uDC36",
      a: "#d9e6c7",
      b: "#96b573"
    },
    {
      name: "Mochi",
      species: "rabbit",
      breed: "Lionhead",
      age: "8 mos",
      sex: "Male",
      traits: ["Neutered", "Litter-trained"],
      status: "Ready to adopt",
      emoji: "\uD83D\uDC07",
      a: "#e6dcc9",
      b: "#bfa98a"
    },
    {
      name: "Sundari",
      species: "cat",
      breed: "Indie tortoiseshell",
      age: "3 yrs",
      sex: "Female",
      traits: ["Vaccinated", "Calm"],
      status: "Reserved",
      emoji: "\uD83D\uDC31",
      a: "#f0cfa8",
      b: "#c98f52"
    },
    {
      name: "Coco",
      species: "dog",
      breed: "Labrador retriever",
      age: "5 yrs",
      sex: "Male",
      traits: ["Vaccinated", "Special needs"],
      status: "Ready to adopt",
      emoji: "\uD83E\uDDAE",
      a: "#e9c6b4",
      b: "#c08768"
    }
  ];

  var petGrid = $("#pet-grid");

  function petCard(pet) {
    var traits = pet.traits
      .map(function (t) { return "<li>" + t + "</li>"; })
      .join("");

    return (
      '<article class="pet-card" data-species="' + pet.species + '">' +
        '<div class="pet-art" style="--a:' + pet.a + ";--b:" + pet.b + '">' +
          '<span class="pet-status">' + pet.status + "</span>" +
          '<span class="pet-emoji" aria-hidden="true">' + pet.emoji + "</span>" +
        "</div>" +
        '<div class="pet-body">' +
          "<h3>" + pet.name + "</h3>" +
          '<p class="pet-breed">' + pet.breed + " &middot; " + pet.age + "</p>" +
          '<ul class="pet-meta">' + traits + "</ul>" +
          '<a class="pet-link" href="contact.html">Meet ' + pet.name + " &rarr;</a>" +
        "</div>" +
      "</article>"
    );
  }

  function renderPets(filter, grid) {
    if (!grid) return;
    var list = filter === "all"
      ? pets
      : pets.filter(function (p) { return p.species === filter; });

    grid.innerHTML = list.length
      ? list.map(petCard).join("")
      : '<p class="pet-empty">No companions in this category right now — check back soon.</p>';
  }

  // Full, filterable catalogue (adopt.html)
  if (petGrid) {
    renderPets("all", petGrid);

    $$(".filter-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var filter = btn.getAttribute("data-filter");
        $$(".filter-btn").forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        renderPets(filter, petGrid);
      });
    });
  }

  // Featured strip on the home page
  var featuredGrid = $("#featured-grid");
  if (featuredGrid) {
    featuredGrid.innerHTML = pets.slice(0, 3).map(petCard).join("");
  }

  /* ------------------------------------------------------------------
     Enquiry form — validation only, no network request
  ------------------------------------------------------------------ */
  var form = $("#enquiry-form");
  var status = $("#form-status");

  function isBad(field) {
    if (field.type === "checkbox") return !field.checked;
    var value = (field.value || "").trim();
    if (!value) return true;
    if (field.type === "email") return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    return false;
  }

  if (form) {
    // Clear the error state as soon as the user fixes a field.
    $$("input, select, textarea", form).forEach(function (field) {
      var evt = field.type === "checkbox" || field.tagName === "SELECT" ? "change" : "input";
      field.addEventListener(evt, function () {
        field.classList.remove("invalid");
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!status) return;

      var required = $$("[required]", form);
      var firstBad = null;

      required.forEach(function (field) {
        var bad = isBad(field);
        field.classList.toggle("invalid", bad);
        if (bad && !firstBad) firstBad = field;
      });

      status.classList.remove("is-ok", "is-error");

      if (firstBad) {
        status.textContent = "Please complete the highlighted fields.";
        status.classList.add("show", "is-error");
        firstBad.focus();
        return;
      }

      form.reset();
      $$(".invalid", form).forEach(function (el) { el.classList.remove("invalid"); });
      status.textContent =
        "Thanks — your enquiry looks good. This is a prototype, so nothing was actually sent.";
      status.classList.add("show", "is-ok");
    });
  }

  /* ------------------------------------------------------------------
     Footer year
  ------------------------------------------------------------------ */
  var year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
