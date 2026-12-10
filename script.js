"use strict";

// Replace with the company's WhatsApp number in international format, digits only (e.g. 2348012345678).
const WHATSAPP_NUMBER = "+2348020763080";
const FORMSPREE_URL = "https://formspree.io/f/xkjboelk";

// Demonstration listings only. Every detail below is fictional sample data.
// To use a real photo, add an `image` field, e.g. image: "images/bodija-duplex.jpg".
const properties = [
  { id: 1, title: "Four-bedroom detached duplex", type: "Duplex", purpose: "sale",
  location: "Bodija, Ibadan", price: 85000000, beds: 4, baths: 5, size: "420 m²",
  featured: true, tint: "#27406b",
  image: "imagesbodija-duplex.jpg",
  description: "..." },

  { id: 2, title: "Three-bedroom apartment", type: "Apartment", purpose: "rent",
  location: "Jericho, Ibadan", price: 2800000, beds: 3, baths: 3, size: "165 m²",
  featured: true, tint: "#8a7352",
  image: "imagesjericho-apartment.jpg",
  description: "Sample listing: a self-contained flat on the first floor..." },
  { id: 3, title: "Residential plot, 600 m²", type: "Land", purpose: "sale", location: "Akobo, Ibadan", price: 12000000, beds: 0, baths: 0, size: "600 m²", featured: true, tint: "#5a6b4e", image: "akoboplot.jpg", description: "Sample listing: a dry, fenced plot in a developing residential area. Title documents would be shown at inspection." },
  { id: 4, title: "Two-bedroom bungalow", type: "House", purpose: "sale", location: "Egbeda, Ibadan", price: 28000000, beds: 2, baths: 2, size: "180 m²", featured: false, tint: "#6d5a4a", image: "egbedabungalow.jpg", description: "Sample listing: a compact bungalow suited to a small family or first-time buyer." },
  { id: 5, title: "Mini flat", type: "Apartment", purpose: "rent", location: "Challenge, Ibadan", price: 750000, beds: 1, baths: 1, size: "60 m²", featured: false, tint: "#3d4f73", image: "challengeflat.jpg", description: "Sample listing: a tidy one-bedroom flat close to main roads and shops." },
  { id: 6, title: "Five-bedroom terraced duplex", type: "Duplex", purpose: "sale", location: "Ring Road, Ibadan", price: 120000000, beds: 5, baths: 6, size: "510 m²", featured: false, tint: "#1d2d52", image: "ringroadduplex.jpg", description: "Sample listing: a large family home with a study, boys' quarters and a gated driveway." },
  { id: 7, title: "Three-bedroom bungalow", type: "House", purpose: "rent", location: "Agodi GRA, Ibadan", price: 4500000, beds: 3, baths: 3, size: "210 m²", featured: false, tint: "#7c6a55", image: "agodibungalow.jpg", description: "Sample listing: a quiet bungalow in a gated estate with 24-hour security." },
  { id: 8, title: "Corner-piece plot, 900 m²", type: "Land", purpose: "sale", location: "Apete, Ibadan", price: 6500000, beds: 0, baths: 0, size: "900 m²", featured: false, tint: "#56654a", image: "apeteplot.jpg", description: "Sample listing: a larger corner plot suitable for a family home or small development." },
  { id: 9, title: "Two-bedroom apartment", type: "Apartment", purpose: "rent", location: "Bodija, Ibadan", price: 1800000, beds: 2, baths: 2, size: "110 m²", featured: false, tint: "#34507f", image: "bodijaapartment.jpg", description: "Sample listing: a modern flat with tiled floors, water supply and an allocated parking space." }
];
  

const $ = (selector) => document.querySelector(selector);

function formatPrice(property) {
  const amount = "₦" + property.price.toLocaleString("en-NG");
  return property.purpose === "rent" ? `${amount} <small>per year</small>` : amount;
}

function describeRooms(property) {
  if (property.type === "Land") return property.size;
  return `${property.beds} bed · ${property.baths} bath · ${property.size}`;
}

// Stand-in artwork until real photos are supplied.
function placeholderImage(tint) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="${tint}"/><rect y="230" width="400" height="70" fill="rgba(0,0,0,.25)"/><path d="M110 230V140l90-60 90 60v90z" fill="#efe7da"/><path d="M95 145l105-72 105 72" fill="none" stroke="#c9a96a" stroke-width="6"/><rect x="178" y="170" width="44" height="60" fill="${tint}"/></svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

function photoMarkup(property) {
  const source = property.image || placeholderImage(property.tint);
  return `<div class="photo"><img src="${source}" alt="${property.title} in ${property.location} (sample listing)" loading="lazy"></div>`;
}

function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// ---------- Rendering ----------
function listingCard(property) {
  return `<article class="listing">
    <button type="button" class="card-open" data-id="${property.id}">
      ${photoMarkup(property)}
      <span class="badge">${property.purpose === "rent" ? "To rent" : "For sale"}</span>
      <h3>${property.title}</h3>
      <p class="location">${property.location}</p>
      <p class="price">${formatPrice(property)}</p>
      <p class="meta">${describeRooms(property)}</p>
    </button>
  </article>`;
}

function featureCard(property) {
  return `<article class="feature">
    <button type="button" class="card-open" data-id="${property.id}">
      ${photoMarkup(property)}
      <div class="feature-info">
        <h3>${property.title}</h3>
        <p class="location">${property.location}</p>
        <p class="price">${formatPrice(property)}</p>
        <p class="meta">${describeRooms(property)}</p>
      </div>
    </button>
  </article>`;
}

function renderFeatured() {
  $("#featured-grid").innerHTML = properties.filter((p) => p.featured).map(featureCard).join("");
}

function renderListings(list) {
  $("#listing-grid").innerHTML = list.map(listingCard).join("");
  $("#empty-state").hidden = list.length > 0;
  $("#result-count").textContent = `${list.length} of ${properties.length} sample properties shown`;
}

// ---------- Search and filtering ----------
function getFilteredProperties() {
  const location = $("#filter-location").value.trim().toLowerCase();
  const type = $("#filter-type").value;
  const purpose = $("#filter-purpose").value;
  const minBeds = Number($("#filter-beds").value);
  const maxPrice = Number($("#filter-price").value);

  return properties.filter((p) =>
    (!location || p.location.toLowerCase().includes(location) || p.title.toLowerCase().includes(location)) &&
    (!type || p.type === type) &&
    (!purpose || p.purpose === purpose) &&
    p.beds >= minBeds &&
    (!maxPrice || p.price <= maxPrice)
  );
}

function applyFilters() {
  renderListings(getFilteredProperties());
}

function resetFilters() {
  $("#search-form").reset();
  applyFilters();
}

// ---------- Property details dialog ----------
const dialog = $("#property-dialog");

function openDetails(id) {
  const property = properties.find((p) => p.id === id);
  if (!property) return;
  const enquiry = `Hello Temmie Homes and Properties, I'm interested in the ${property.title} in ${property.location} (sample listing #${property.id}). Is something similar available?`;
  $("#dialog-body").innerHTML = `
    <div class="dialog-photo">${photoMarkup(property)}</div>
    <div class="dialog-content">
      <span class="badge">${property.purpose === "rent" ? "To rent" : "For sale"}</span>
      <h2 id="dialog-title">${property.title}</h2>
      <p class="location">${property.location}</p>
      <p class="price">${formatPrice(property)}</p>
      <p class="meta">${describeRooms(property)}</p>
      <p>${property.description}</p>
      <p class="demo-note">Demonstration listing. Not an actual property or price.</p>
      <a class="btn btn-navy" href="${whatsappLink(enquiry)}" target="_blank" rel="noopener">Enquire on WhatsApp</a>
    </div>`;
  dialog.showModal();
}

function handleCardClick(event) {
  const card = event.target.closest(".card-open");
  if (card) openDetails(Number(card.dataset.id));
}

// ---------- Navigation ----------
function setupNavigation() {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = $("#main-nav");

  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };

  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  nav.addEventListener("click", (event) => { if (event.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") setMenu(false); });
  window.addEventListener("scroll", () => header.classList.toggle("is-scrolled", window.scrollY > 10), { passive: true });
}

// ---------- Contact form ----------
const validators = {
  "contact-name": (value) => (value.trim().length >= 2 ? "" : "Enter your full name."),
  "contact-phone": (value) => (/^\+?[0-9\s-]{10,15}$/.test(value.trim()) ? "" : "Enter a valid phone number, e.g. 08012345678."),
  "contact-email": (value) => (!value.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? "" : "Enter a valid email address or leave it blank."),
  "contact-message": (value) => (value.trim().length >= 10 ? "" : "Tell us a little more (at least 10 characters).")
};

function validateField(id) {
  const input = document.getElementById(id);
  const message = validators[id](input.value);
  document.querySelector(`[data-error-for="${id}"]`).textContent = message;
  input.classList.toggle("is-invalid", Boolean(message));
  input.setAttribute("aria-invalid", String(Boolean(message)));
  return !message;
}

async function handleContactSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const status = $("#form-status");
  const allValid = Object.keys(validators).map(validateField).every(Boolean);
  if (!allValid) {
    status.textContent = "Please fix the highlighted fields.";
    return;
  }

  const button = form.querySelector("button[type=submit]");
  button.disabled = true;
  status.textContent = "Sending...";

  try {
    const response = await fetch(FORMSPREE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name: $("#contact-name").value.trim(),
        phone: $("#contact-phone").value.trim(),
        email: $("#contact-email").value.trim(),
        message: $("#contact-message").value.trim()
      })
    });
    if (!response.ok) throw new Error("Request failed");
    status.textContent = "Thank you. Your message has been sent and we will get back to you soon.";
    form.reset();
  } catch (error) {
    status.textContent = "Sorry, your message could not be sent. Please use the WhatsApp button instead.";
  } finally {
    button.disabled = false;
  }
}

// ---------- Setup ----------
function init() {
  $("#year").textContent = new Date().getFullYear();
  $("#whatsapp-float").href = whatsappLink("Hello Temmies Homes and Properties, I'd like to ask about a property.");

  renderFeatured();
  renderListings(properties);
  setupNavigation();

  document.addEventListener("click", handleCardClick);
  $("#search-form").addEventListener("submit", (event) => {
    event.preventDefault();
    applyFilters();
    $("#listings").scrollIntoView();
  });
  ["#filter-type", "#filter-purpose", "#filter-beds", "#filter-price"].forEach((id) => $(id).addEventListener("change", applyFilters));
  $("#filter-location").addEventListener("input", applyFilters);
  $("#reset-filters").addEventListener("click", resetFilters);

  $("#dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });

  const form = $("#contact-form");
  form.addEventListener("submit", handleContactSubmit);
  Object.keys(validators).forEach((id) => document.getElementById(id).addEventListener("blur", () => validateField(id)));
}

init();