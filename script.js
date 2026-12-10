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

const certificateTrack = document.getElementById("certificateTrack");
const previousCertificateButton = document.querySelector("[data-certificate-previous]");
const nextCertificateButton = document.querySelector("[data-certificate-next]");

const updateCertificateControls = () => {
  const maxScroll = certificateTrack.scrollWidth - certificateTrack.clientWidth;
  previousCertificateButton.disabled = certificateTrack.scrollLeft <= 1;
  nextCertificateButton.disabled = certificateTrack.scrollLeft >= maxScroll - 1;
};

previousCertificateButton.addEventListener("click", () => {
  const card = certificateTrack.querySelector("article");
  certificateTrack.scrollBy({ left: -card.getBoundingClientRect().width, behavior: "smooth" });
});

nextCertificateButton.addEventListener("click", () => {
  const card = certificateTrack.querySelector("article");
  certificateTrack.scrollBy({ left: card.getBoundingClientRect().width, behavior: "smooth" });
});

certificateTrack.addEventListener("scroll", updateCertificateControls, { passive: true });
window.addEventListener("resize", updateCertificateControls);
updateCertificateControls();
