const now = new Date();
document.getElementById("year").textContent = now.getFullYear();
document.getElementById("editionDate").textContent =
  now.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

const revealItems = document.querySelectorAll(
  ".hero-copy, .portrait, .about-copy, .degree-card, .skills-grid article, " +
  ".project-feature, .certificate-grid article, .publication-feature, .contact-grid"
);

revealItems.forEach((item) => item.classList.add("reveal"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealItems.forEach((item) => observer.observe(item));
