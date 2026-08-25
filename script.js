const ADMIN_WHATSAPP = "919457584526";

const modal = document.getElementById("bookingModal");
const form = document.getElementById("bookingForm");
const success = document.getElementById("successMessage");
const whatsappLink = document.getElementById("whatsappLink");
const closeModal = document.getElementById("closeModal");
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

document.querySelectorAll("[data-open-booking]").forEach(btn => {
  btn.addEventListener("click", () => {
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    success.classList.remove("show");
    form.style.display = "block";
    document.body.style.overflow = "hidden";
  });
});

function hideModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

closeModal.addEventListener("click", hideModal);

modal.addEventListener("click", (e) => {
  if (e.target === modal) hideModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") hideModal();
});

menuBtn.addEventListener("click", () => nav.classList.toggle("open"));

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const service = document.getElementById("service").value;

  if (!/^[6-9]\d{9}$/.test(phone)) {
    alert("Please enter a valid 10-digit Indian mobile number.");
    return;
  }

  const message =
`🔔 *NEW BOOKING - BLACK 4 REST*

👤 *Name:* ${name}
📞 *Phone:* ${phone}
💇 *Service:* ${service}

Please contact the customer to confirm the appointment.`;

  const whatsappURL = `https://wa.me/${ADMIN_WHATSAPP}?text=${encodeURIComponent(message)}`;

  whatsappLink.href = whatsappURL;
  form.style.display = "none";
  success.classList.add("show");

  // Open WhatsApp automatically. Browser settings may block popups;
  // the "Open WhatsApp" button remains available in that case.
  window.open(whatsappURL, "_blank");
});
