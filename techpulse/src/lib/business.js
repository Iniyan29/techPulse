export const BUSINESS = {
  name: "TechPulse",
  phoneDisplay: "+91 97901 67110",
  phoneHref: "tel:+919790167110",
  whatsappHref: "https://wa.me/919790167110",
  email: "support@techpulse.in",
  addressLines: ["118/A, Balakrishnapuram Main Road", "Gummidipundi, Tamil Nadu 601201"],
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("118/A Balakrishnapuram Main Road, Gummidipundi, Tamil Nadu 601201"),
  hoursLabel: "Mon–Sat · 9:00 AM – 7:30 PM",
};

const OPEN_MIN = 9 * 60;
const CLOSE_MIN = 19 * 60 + 30;

/** Store hours are in IST (UTC+5:30), regardless of the visitor's timezone. */
export function getOpenStatus(now = new Date()) {
  const ist = new Date(now.getTime() + (now.getTimezoneOffset() + 330) * 60000);
  const day = ist.getDay(); // 0 = Sunday
  const mins = ist.getHours() * 60 + ist.getMinutes();
  const workday = day !== 0;

  if (workday && mins >= OPEN_MIN && mins < CLOSE_MIN) {
    return { open: true, label: "Open now · until 7:30 PM" };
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
