const earth = document.querySelector(".earth");
const soundButton = document.querySelector(".sound-button");
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav-links");
const localTime = document.querySelector("#local-time");
const utcTime = document.querySelector("#utc-time");
const timeZone = document.querySelector("#time-zone");
const timeZoneOffset = document.querySelector("#time-zone-offset");
const calendarDate = document.querySelector("#calendar-date");
const calendarDay = document.querySelector("#calendar-day");
const localPeriod = document.querySelector("#local-period");
const liveDate = document.querySelector("#live-date");
const speciesGrid = document.querySelector("#species-grid");
const speciesEmpty = document.querySelector("#species-empty");
const speciesSearch = document.querySelector("#species-search");
const filterButtons = document.querySelectorAll(".filter-button");
const extinctGrid = document.querySelector("#extinct-grid");
const extinctEmpty = document.querySelector("#extinct-empty");
const extinctSearch = document.querySelector("#extinct-search");
const extinctCount = document.querySelector("#extinct-count");

let rotation = 0;
let isAmbient = false;
let selectedFilter = "all";

const species = [
  { name: "Amur leopard", scientific: "Panthera pardus orientalis", status: "Critically Endangered", population: "~120 wild", location: "Russian Far East", icon: "◒", color: "#edaa72" },
  { name: "Vaquita", scientific: "Phocoena sinus", status: "Critically Endangered", population: "< 10 wild", location: "Gulf of California", icon: "◓", color: "#ef9e9e" },
  { name: "Javan rhinoceros", scientific: "Rhinoceros sondaicus", status: "Critically Endangered", population: "~76 wild", location: "Java, Indonesia", icon: "◈", color: "#d1bd8b" },
  { name: "Hawksbill turtle", scientific: "Eretmochelys imbricata", status: "Critically Endangered", population: "~8,000 nesting females", location: "Tropical oceans", icon: "◉", color: "#8dd0a5" },
  { name: "Mountain gorilla", scientific: "Gorilla beringei beringei", status: "Endangered", population: "~1,063 wild", location: "Central Africa", icon: "●", color: "#bdc7d1" },
  { name: "Blue whale", scientific: "Balaenoptera musculus", status: "Endangered", population: "~10,000–25,000 wild", location: "Open oceans", icon: "≈", color: "#7bbfe2" },
  { name: "Asian elephant", scientific: "Elephas maximus", status: "Endangered", population: "~40,000–50,000 wild", location: "South & Southeast Asia", icon: "◐", color: "#c5ad91" },
  { name: "Polar bear", scientific: "Ursus maritimus", status: "Vulnerable", population: "~22,000–31,000 wild", location: "Arctic sea ice", icon: "✦", color: "#d5edf2" },
];
const extinctSpecies = [
  { name: "Dodo", scientific: "Raphus cucullatus", detail: "Extinct c. 1681", extinctYear: 1681, location: "Mauritius", icon: "◒", color: "#a98d7d", cause: "Hunting & introduced predators" },
  { name: "Passenger pigeon", scientific: "Ectopistes migratorius", detail: "Extinct 1914", extinctYear: 1914, location: "North America", icon: "◓", color: "#9b8790", cause: "Commercial hunting" },
  { name: "Thylacine", scientific: "Thylacinus cynocephalus", detail: "Extinct 1936", extinctYear: 1936, location: "Tasmania, Australia", icon: "◈", color: "#b48c73", cause: "Persecution & habitat loss" },
  { name: "Great auk", scientific: "Pinguinus impennis", detail: "Extinct 1844", extinctYear: 1844, location: "North Atlantic", icon: "●", color: "#718b91", cause: "Hunting & egg collecting" },
  { name: "Quagga", scientific: "Equus quagga quagga", detail: "Extinct 1883", extinctYear: 1883, location: "Southern Africa", icon: "≈", color: "#aa9478", cause: "Overhunting" },
  { name: "Western black rhino", scientific: "Diceros bicornis longipes", detail: "Extinct 2011", extinctYear: 2011, location: "Cameroon", icon: "◉", color: "#8c817b", cause: "Poaching" },
  { name: "Carolina parakeet", scientific: "Conuropsis carolinensis", detail: "Extinct 1939", extinctYear: 1939, location: "Eastern United States", icon: "✦", color: "#a48b76", cause: "Deforestation & hunting" },
  { name: "Pyrenean ibex", scientific: "Capra pyrenaica pyrenaica", detail: "Extinct 2000", extinctYear: 2000, location: "Pyrenees, Europe", icon: "◐", color: "#9c8b7e", cause: "Hunting & small population" },
];

function renderSpecies() {
  const query = speciesSearch.value.trim().toLowerCase();
  const visibleSpecies = species.filter((animal) => {
    const matchesFilter = selectedFilter === "all" || animal.status === selectedFilter;
    const matchesSearch = `${animal.name} ${animal.scientific} ${animal.location}`.toLowerCase().includes(query);
    return matchesFilter && matchesSearch;
  });
  speciesGrid.innerHTML = visibleSpecies.map((animal) => `
    <article class="species-card" style="--species-color: ${animal.color}">
      <div class="species-icon" aria-hidden="true">${animal.icon}</div>
      <h3>${animal.name}</h3>
      <div class="species-scientific">${animal.scientific}</div>
      <div class="species-meta">
        <span class="species-status">${animal.status}</span>
        <span class="species-location">${animal.location}</span>
      </div>
      <div class="species-population"><span>Estimated wild population</span><strong>${animal.population}</strong></div>
    </article>
  `).join("");
  speciesEmpty.hidden = visibleSpecies.length > 0;
}

renderSpecies();
speciesSearch.addEventListener("input", renderSpecies);
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    renderSpecies();
  });

  function renderExtinctSpecies() {
    const query = extinctSearch.value.trim().toLowerCase();
    const currentYear = new Date().getFullYear();
    const visibleSpecies = extinctSpecies.filter((animal) =>
      `${animal.name} ${animal.scientific} ${animal.location} ${animal.cause}`.toLowerCase().includes(query),
    );
    extinctGrid.innerHTML = visibleSpecies.map((animal) => `
      <article class="species-card" style="--species-color: ${animal.color}">
        <div class="species-icon" aria-hidden="true">${animal.icon}</div>
        <h3>${animal.name}</h3>
        <div class="species-scientific">${animal.scientific}</div>
        <div class="species-meta">
          <span class="species-status">${animal.detail}</span>
          <span class="species-location">${animal.location}</span>
        </div>
        <div class="extinct-age">Lost ${currentYear - animal.extinctYear} years ago</div>
        <div class="extinct-cause">${animal.cause}</div>
      </article>
    `).join("");
    extinctEmpty.hidden = visibleSpecies.length > 0;
    extinctCount.textContent = `${visibleSpecies.length} documented ${visibleSpecies.length === 1 ? "story" : "stories"}`;
  }

  renderExtinctSpecies();
  extinctSearch.addEventListener("input", renderExtinctSpecies);
});

const timeZoneName = Intl.DateTimeFormat().resolvedOptions().timeZone;
const localFormatter = new Intl.DateTimeFormat(undefined, {
  hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true,
});
const utcFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "UTC", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
});
const dateFormatter = new Intl.DateTimeFormat(undefined, {
  weekday: "long", month: "long", day: "numeric", year: "numeric",
});
const shortDateFormatter = new Intl.DateTimeFormat(undefined, {
  day: "2-digit", month: "short", year: "numeric",
});
function updateWorldTime() {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: timeZoneName, timeZoneName: "longOffset",
  }).formatToParts(now);
  const offset = parts.find((part) => part.type === "timeZoneName")?.value.replace("GMT", "UTC") ?? "UTC";
  localTime.textContent = localFormatter.format(now);
  utcTime.textContent = `${utcFormatter.format(now)} UTC`;
  timeZone.textContent = timeZoneName.replaceAll("_", " ");
  timeZoneOffset.textContent = offset === "UTC" ? "UTC +00:00" : offset;
  calendarDate.textContent = shortDateFormatter.format(now);
  calendarDay.textContent = dateFormatter.format(now);
  localPeriod.textContent = new Intl.DateTimeFormat(undefined, {
    timeZone: timeZoneName, timeZoneName: "short",
  }).formatToParts(now).find((part) => part.type === "timeZoneName")?.value ?? "Local time";
  liveDate.textContent = dateFormatter.format(now);
}

updateWorldTime();
setInterval(updateWorldTime, 1000);

soundButton.addEventListener("click", () => {
  isAmbient = !isAmbient;
  soundButton.setAttribute("aria-pressed", String(isAmbient));
  soundButton.innerHTML = isAmbient
    ? '<span class="sound-icon">◉</span> Ambient on'
    : '<span class="sound-icon">◌</span> Ambient mode';
  earth.style.boxShadow = isAmbient
    ? "inset -35px -24px 80px #020d1b, inset 18px 12px 34px rgba(144, 234, 237, .46), 0 0 75px rgba(201, 239, 155, .42)"
    : "";
});

earth.addEventListener("pointermove", (event) => {
  earth.classList.add("is-hovered");
  const bounds = earth.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  earth.style.transform = `rotateY(${x * 7}deg) rotateX(${y * -7}deg)`;
});

earth.addEventListener("pointerleave", () => {
  earth.classList.remove("is-hovered");
  earth.style.removeProperty("transform");
});

menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(open));
});
