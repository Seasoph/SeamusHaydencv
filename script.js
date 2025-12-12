// Dark mode toggle with localStorage
const themeToggle = document.getElementById("themeToggle");

// On load: apply stored theme
const storedTheme = localStorage.getItem("theme");
if (storedTheme === "dark") {
  document.body.classList.add("dark-mode");
  if (themeToggle) themeToggle.textContent = "Light Mode";
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
  });
}

// Contact form: build mailto link instead of real backend
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("floatingName").value;
    const email = document.getElementById("floatingEmail").value;
    const message = document.getElementById("floatingTextarea").value;

    const subject = encodeURIComponent(`Portfolio Contact From ${name}`);
    const body = encodeURIComponent(`${message}\n\nReply to: ${email}`);

    window.location.href = `mailto:seamushayden5@gmail.com?subject=${subject}&body=${body}`;
  });
}

// Skills tab switching (custom JS, not Bootstrap)
const skillTabs = document.querySelectorAll(".skills-tab");
const skillPanels = document.querySelectorAll(".skills-panel");

skillTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    const targetId = tab.getAttribute("data-target");

    // update tab styles
    skillTabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    // show correct panel
    skillPanels.forEach(panel => {
      if (panel.id === targetId) {
        panel.classList.remove("d-none");
      } else {
        panel.classList.add("d-none");
      }
    });
  });
});

// Auto-slide every 4 seconds
const interestCarousel = document.querySelector("#interestCarousel");
if (interestCarousel) {
  const carousel = new bootstrap.Carousel(interestCarousel, {
    interval: 4000,
    ride: "carousel",
    pause: "hover"
  });
}
