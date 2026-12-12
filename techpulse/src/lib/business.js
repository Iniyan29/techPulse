export const BUSINESS = {
  name: "TechPulse",
  phoneDisplay: "+91 78670 70803",
  phoneHref: "tel:+917867070803",
  whatsappHref: "https://wa.me/917867070803",
  email: "elshadaaitech@gmail.com",
  addressLines: ["118/A, Balakrishnapuram Main Road", "Gummidipundi, Tamil Nadu 601201"],
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("118/A Balakrishnapuram Main Road, Gummidipundi, Tamil Nadu 601201"),
  hoursLabel: "Mon–Sat · 9:00 AM – 6:00 PM",
};

/** WhatsApp chat link with a pre-typed message. */
export const whatsappLink = (text) => `${BUSINESS.whatsappHref}?text=${encodeURIComponent(text)}`;

const OPEN_MIN = 9 * 60;
const CLOSE_MIN = 18 * 60;

/** Store hours are in IST (UTC+5:30), regardless of the visitor's timezone. */
export function getOpenStatus(now = new Date()) {
  const ist = new Date(now.getTime() + (now.getTimezoneOffset() + 330) * 60000);
  const day = ist.getDay(); // 0 = Sunday
  const mins = ist.getHours() * 60 + ist.getMinutes();
  const workday = day !== 0;

  if (workday && mins >= OPEN_MIN && mins < CLOSE_MIN) {
    return { open: true, label: "Open now · until 6:00 PM" };
  }
  if (workday && mins < OPEN_MIN) return { open: false, label: "Closed · opens 9:00 AM" };
  if (day === 6 || day === 0) return { open: false, label: "Closed · opens Mon 9:00 AM" };
  return { open: false, label: "Closed · opens tomorrow 9:00 AM" };
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Pre-fill the contact form from anywhere on the page (e.g. "Enquire" on a product)
 * and bring the visitor to it.
 */
export function requestEnquiry({ service, message }) {
  window.dispatchEvent(new CustomEvent("tp:enquire", { detail: { service, message } }));
  document
    .getElementById("contact")
    ?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
}
