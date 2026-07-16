(function () {
  "use strict";

  const navToggleButton = document.querySelector(".nav-toggle");
  const navLinksList = document.querySelector(".nav-links");
  if (navToggleButton && navLinksList) {
    navToggleButton.addEventListener("click", function () {
      const menuIsOpen = navLinksList.classList.toggle("open");
      navToggleButton.setAttribute("aria-expanded", String(menuIsOpen));
    });
    navLinksList.querySelectorAll("a").forEach(function (navLink) {
      navLink.addEventListener("click", () =>
        navLinksList.classList.remove("open"),
      );
    });
  }

  const themeToggleButton = document.querySelector(".theme-toggle");
  const documentRoot = document.documentElement;

  function applyTheme(themeName) {
    documentRoot.setAttribute("data-theme", themeName);
    if (themeToggleButton) {
      themeToggleButton.textContent = themeName === "dark" ? "☀️" : "🌙";
    }
  }
  applyTheme(localStorage.getItem("theme") || "dark");

  if (themeToggleButton) {
    themeToggleButton.addEventListener("click", function () {
      const currentTheme = documentRoot.getAttribute("data-theme");
      const nextTheme = currentTheme === "dark" ? "light" : "dark";
      localStorage.setItem("theme", nextTheme);
      applyTheme(nextTheme);
    });
  }

  const currentPageFile = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(function (navLink) {
    if (navLink.getAttribute("href") === currentPageFile) {
      navLink.classList.add("active");
    }
  });

  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      function (observerEntries) {
        observerEntries.forEach(function (observerEntry) {
          if (!observerEntry.isIntersecting) return;
          observerEntry.target.classList.add("visible");
          observerEntry.target
            .querySelectorAll(".skill .bar > span")
            .forEach(function (skillBarFill) {
              skillBarFill.style.width =
                (skillBarFill.dataset.level || "0") + "%";
            });
          revealObserver.unobserve(observerEntry.target);
        });
      },
      { threshold: 0.15 },
    );
    revealElements.forEach((revealElement) =>
      revealObserver.observe(revealElement),
    );
  } else {
    revealElements.forEach((revealElement) =>
      revealElement.classList.add("visible"),
    );
  }

  const footerYearElement = document.getElementById("year");
  if (footerYearElement) {
    footerYearElement.textContent = new Date().getFullYear();
  }
})();
