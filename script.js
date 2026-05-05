const header = document.querySelector('[data-header]');
const revealItems = document.querySelectorAll('.reveal');

function updateHeader() {
  if (!header) return;
  header.classList.toggle('is-scrolled', window.scrollY > 12);
}

updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

revealItems.forEach((item) => observer.observe(item));

document.querySelectorAll(".mailto-form").forEach((form) => {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = new FormData(form);

    const type = form.dataset.formType || "Gymnal Message";
    const name = String(data.get("name") || "Not provided").trim();
    const email = String(data.get("email") || "Not provided").trim();
    const category = String(data.get("category") || "Not provided").trim();
    const subject = String(data.get("subject") || "No subject").trim();
    const message = String(data.get("message") || "").trim();

    const emailSubject = `Gymnal ${type}: ${subject}`;

    const emailBody = [
      `Type: ${type}`,
      ``,
      `Name: ${name}`,
      ``,
      `Email: ${email}`,
      ``,
      `Category: ${category}`,
      ``,
      `Subject: ${subject}`,
      ``,
      `Message:`,
      message
    ].join("\n");

    const mailtoUrl =
      `mailto:admin@gymnalapp.com` +
      `?subject=${encodeURIComponent(emailSubject)}` +
      `&body=${encodeURIComponent(emailBody)}`;

    const link = document.createElement("a");
    link.href = mailtoUrl;
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    link.remove();
  });
});
