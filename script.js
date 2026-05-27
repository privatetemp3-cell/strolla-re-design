const menuData = {
  morning: [
    {
      tag: "From 07:00",
      title: "Bootlegger Coffee",
      text: "Fast, familiar coffee for promenade walkers, runners, and early meetings."
    },
    {
      tag: "Breakfast",
      title: "Croissants & Morning Plates",
      text: "Light bites and relaxed breakfast staples before the day properly starts."
    },
    {
      tag: "Work-friendly",
      title: "Wi-Fi Tables",
      text: "A calm place to check in, catch up, and stay close to the sea."
    }
  ],
  lunch: [
    {
      tag: "Fresh",
      title: "Sushi & Seafood",
      text: "A cleaner, sharper menu story for the plates people already associate with Strolla."
    },
    {
      tag: "Easy",
      title: "Burgers, Pizza & Salads",
      text: "Comfortable options for groups who all want something different."
    },
    {
      tag: "Promenade",
      title: "Long Lunch Energy",
      text: "Simple, sophisticated food that does not make lunch feel like admin."
    }
  ],
  sunset: [
    {
      tag: "Deck",
      title: "Classy Cocktails",
      text: "Built around the view: cold, bright, unfussy drinks for golden hour."
    },
    {
      tag: "Dinner",
      title: "Sea-Air Suppers",
      text: "Casual dinners that work for hotel guests, locals, and spontaneous plans."
    },
    {
      tag: "Late",
      title: "Open Until 23:00",
      text: "Enough time for one more round without turning the night into a production."
    }
  ],
  kids: [
    {
      tag: "Families",
      title: "Kids Facilities",
      text: "A practical reason families choose Strolla and stay longer."
    },
    {
      tag: "Under 10",
      title: "Kids Area",
      text: "Clearer expectations for parents, including the indemnity note."
    },
    {
      tag: "Parents",
      title: "Adult-Friendly Setting",
      text: "The family message stays warm without making the restaurant feel childish."
    }
  ]
};

const board = document.querySelector("[data-menu-board]");
const tabs = document.querySelectorAll("[data-menu]");
const header = document.querySelector("[data-header]");
const progress = document.querySelector("[data-scroll-progress]");
const motionOkay = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function renderMenu(category) {
  board.innerHTML = menuData[category]
    .map(
      (item) => `
        <article class="menu-item">
          <span>${item.tag}</span>
          <h3>${item.title}</h3>
          <p>${item.text}</p>
        </article>
      `
    )
    .join("");

  board.querySelectorAll(".menu-item").forEach((item, index) => {
    item.classList.add("reveal");
    item.style.transitionDelay = `${index * 70}ms`;
    requestAnimationFrame(() => item.classList.add("is-visible"));
  });
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    if (tab.classList.contains("is-active")) {
      return;
    }
    tabs.forEach((button) => {
      button.classList.remove("is-active");
      button.setAttribute("aria-selected", "false");
    });
    tab.classList.add("is-active");
    tab.setAttribute("aria-selected", "true");
    board.classList.add("is-switching");
    window.setTimeout(() => {
      renderMenu(tab.dataset.menu);
      board.classList.remove("is-switching");
    }, motionOkay ? 120 : 0);
  });
});

function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 16);
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const percent = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  progress.style.transform = `scaleX(${percent})`;

  if (motionOkay) {
    document.documentElement.style.setProperty("--hero-parallax", `${Math.min(window.scrollY * 0.12, 80)}px`);
    document.documentElement.style.setProperty("--feature-parallax", `${Math.min(window.scrollY * -0.015, 0)}px`);
  }
}

function setupReveals() {
  const revealTargets = [
    ".intro-copy",
    ".intro-grid article",
    ".split-feature .feature-image",
    ".feature-copy",
    ".section-heading",
    ".band > *",
    ".experience-card",
    ".visit-panel",
    ".map-card"
  ].flatMap((selector) => Array.from(document.querySelectorAll(selector)));

  revealTargets.forEach((element, index) => {
    element.classList.add("reveal", `reveal-delay-${index % 3}`);
  });

  if (!motionOkay || !("IntersectionObserver" in window)) {
    revealTargets.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.16 }
  );

  revealTargets.forEach((element) => observer.observe(element));
}

setupReveals();
renderMenu("morning");
updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });
window.addEventListener("resize", updateHeader);
