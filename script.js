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
const plantGrid = document.querySelector("#plant-grid");
const extinctPlantGrid = document.querySelector("#extinct-plant-grid");


let isAmbient = false;
let selectedFilter = "all";

const species = [
  { name: "Amur leopard", scientific: "Panthera pardus orientalis", status: "Critically Endangered", population: "~120 wild", location: "Russian Far East", icon: "◒", color: "#edaa72", image: "https://upload.wikimedia.org/wikipedia/commons/4/45/Panthera_pardus_orientalis_Colchester_Zoo_%281%29.jpg" },
  { name: "Vaquita", scientific: "Phocoena sinus", status: "Critically Endangered", population: "< 10 wild", location: "Gulf of California", icon: "◓", color: "#ef9e9e", image: "https://upload.wikimedia.org/wikipedia/commons/2/25/Vaquita_size.svg" },
  { name: "Javan rhinoceros", scientific: "Rhinoceros sondaicus", status: "Critically Endangered", population: "~76 wild", location: "Java, Indonesia", icon: "◈", color: "#d1bd8b", image: "https://upload.wikimedia.org/wikipedia/commons/c/ce/Rhinoceros_sondaicus_in_London_Zoo.jpg" },
  { name: "Hawksbill turtle", scientific: "Eretmochelys imbricata", status: "Critically Endangered", population: "~8,000 nesting females", location: "Tropical oceans", icon: "◉", color: "#8dd0a5", image: "https://upload.wikimedia.org/wikipedia/commons/b/b0/Eretmochelys-imbricata-K%C3%A9lonia-2.JPG" },
  { name: "Mountain gorilla", scientific: "Gorilla beringei beringei", status: "Endangered", population: "~1,063 wild", location: "Central Africa", icon: "●", color: "#bdc7d1", image: "https://upload.wikimedia.org/wikipedia/commons/a/a0/Susa_group%2C_mountain_gorilla.jpg" },
  { name: "Blue whale", scientific: "Balaenoptera musculus", status: "Endangered", population: "~10,000–25,000 wild", location: "Open oceans", icon: "≈", color: "#7bbfe2", image: "https://upload.wikimedia.org/wikipedia/commons/1/1c/Anim1754_-_Flickr_-_NOAA_Photo_Library.jpg" },
  { name: "Asian elephant", scientific: "Elephas maximus", status: "Endangered", population: "~40,000–50,000 wild", location: "South & Southeast Asia", icon: "◐", color: "#c5ad91", image: "https://upload.wikimedia.org/wikipedia/commons/9/98/Elephas_maximus_%28Bandipur%29.jpg" },
  { name: "Polar bear", scientific: "Ursus maritimus", status: "Vulnerable", population: "~22,000–31,000 wild", location: "Arctic sea ice", icon: "✦", color: "#d5edf2", image: "https://upload.wikimedia.org/wikipedia/commons/6/66/Polar_Bear_-_Alaska_%28cropped%29.jpg" },
];
const extinctSpecies = [
  { name: "Dodo", scientific: "Raphus cucullatus", detail: "Extinct c. 1681", extinctYear: 1681, location: "Mauritius", icon: "◒", color: "#a98d7d", cause: "Hunting & introduced predators", image: "https://upload.wikimedia.org/wikipedia/commons/5/50/Oxford_Dodo_display.jpg" },
  { name: "Passenger pigeon", scientific: "Ectopistes migratorius", detail: "Extinct 1914", extinctYear: 1914, location: "North America", icon: "◓", color: "#9b8790", cause: "Commercial hunting", image: "https://upload.wikimedia.org/wikipedia/commons/0/03/Bird_lore_%281913%29_%2814562557107%29.jpg" },
  { name: "Thylacine", scientific: "Thylacinus cynocephalus", detail: "Extinct 1936", extinctYear: 1936, location: "Tasmania, Australia", icon: "◈", color: "#b48c73", cause: "Persecution & habitat loss", image: "https://upload.wikimedia.org/wikipedia/commons/e/ed/Thylacinus_cropped.png" },
  { name: "Great auk", scientific: "Pinguinus impennis", detail: "Extinct 1844", extinctYear: 1844, location: "North Atlantic", icon: "●", color: "#718b91", cause: "Hunting & egg collecting", image: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Great_Auk_%28Pinguinis_impennis%29_specimen%2C_Kelvingrove%2C_Glasgow_-_geograph.org.uk_-_1108249.jpg" },
  { name: "Quagga", scientific: "Equus quagga quagga", detail: "Extinct 1883", extinctYear: 1883, location: "Southern Africa", icon: "≈", color: "#aa9478", cause: "Overhunting", image: "https://upload.wikimedia.org/wikipedia/commons/d/d2/Quagga_photo.jpg" },
  { name: "Western black rhino", scientific: "Diceros bicornis longipes", detail: "Extinct 2011", extinctYear: 2011, location: "Cameroon", icon: "◉", color: "#8c817b", cause: "Poaching", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8ACIvlDbXh00pyi9j5NU12X4Kn1RI0hXe2EMbxcNhTEAfaP4bE3rwbNH7XruJegbCSiWn_YTC0I6ohWLXNvaaTnrDMEMVvjF2kpeFCgda&s=10" },
  { name: "Carolina parakeet", scientific: "Conuropsis carolinensis", detail: "Extinct 1939", extinctYear: 1939, location: "Eastern United States", icon: "✦", color: "#a48b76", cause: "Deforestation & hunting", image: "https://upload.wikimedia.org/wikipedia/commons/f/f6/Naturalis_Biodiversity_Center_-_ZMA.AVES.3159_-_Conuropsis_carolinensis_Linnaeus%2C_1758_-_Psittacidae_-_skin_specimen.jpeg" },
  { name: "Pyrenean ibex", scientific: "Capra pyrenaica pyrenaica", detail: "Extinct 2000", extinctYear: 2000, location: "Pyrenees, Europe", icon: "◐", color: "#9c8b7e", cause: "Hunting & small population", image: "https://images.unsplash.com/photo-1557008075-7f2c5efa4cfd?auto=format&fit=crop&w=900&q=80" },
];
const plants = [
  { name: "Wollemi pine", scientific: "Wollemia nobilis", status: "Critically Endangered", population: "< 100 wild", location: "New South Wales", color: "#8fbd81", image: "https://upload.wikimedia.org/wikipedia/commons/7/70/Wakehurst_Place_woodland_Wollemi_pine.jpg" },
  { name: "Baobab", scientific: "Adansonia grandidieri", status: "Endangered", population: "Declining", location: "Madagascar", color: "#c5ad91", image: "https://upload.wikimedia.org/wikipedia/commons/3/36/Baobab_Adansonia_digitata.jpg" },
  { name: "Monkey puzzle tree", scientific: "Araucaria araucana", status: "Endangered", population: "Fragmented forests", location: "Chile & Argentina", color: "#7bbf9a", image: "https://upload.wikimedia.org/wikipedia/commons/b/bb/Araucaria_en_Parque_Nacional_Conguillio.jpg" },
  { name: "Ghost orchid", scientific: "Dendrophylax lindenii", status: "Critically Endangered", population: "Rare in the wild", location: "Florida & Cuba", color: "#d7e8d2", image: "https://upload.wikimedia.org/wikipedia/commons/9/98/Dendrophylax_lindenii_cultivated_by_Jeff_Hale.JPG" },
];
const extinctPlants = [
  { name: "St Helena olive", scientific: "Nesiota elliptica", detail: "Extinct 2003", extinctYear: 2003, location: "Saint Helena", cause: "Habitat loss & disease", color: "#9c8b7e", image: "https://upload.wikimedia.org/wikipedia/commons/f/fc/Nesiota_elliptica.jpg" },
  { name: "Franklin tree", scientific: "Franklinia alatamaha", detail: "Extinct in the wild", extinctYear: 1803, location: "Georgia, USA", cause: "Habitat change", color: "#b48c73", image: "https://upload.wikimedia.org/wikipedia/commons/b/b4/Franklinia_alatamaha.jpg" },
  { name: "Wood's cycad", scientific: "Encephalartos woodii", detail: "Extinct in the wild", extinctYear: 1916, location: "South Africa", cause: "Collection & habitat loss", color: "#718b91", image: "https://upload.wikimedia.org/wikipedia/commons/6/68/Encephalartos_woodii_original_stem_Durban_Botanic_Gardens_04_09_2010.JPG" },
  { name: "Toromiro tree", scientific: "Sophora toromiro", detail: "Extinct in the wild", extinctYear: 1960, location: "Easter Island", cause: "Deforestation & grazing", color: "#aa9478", image: "https://upload.wikimedia.org/wikipedia/commons/4/41/Toromiroadultog2.jpg" },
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
      <img class="species-image" src="${animal.image}" alt="${animal.name}" loading="eager" />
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
        <img class="species-image" src="${animal.image}" alt="${animal.name}" loading="eager" />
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

function renderPlantCards(items, target) {
  target.innerHTML = items.map((plant) => `
    <article class="species-card plant-card" style="--species-color: ${plant.color}">
      <img class="species-image" src="${plant.image}" alt="${plant.name}" loading="eager" />
      <div class="species-icon" aria-hidden="true">✿</div>
      <h3>${plant.name}</h3>
      <div class="species-scientific">${plant.scientific}</div>
      <div class="species-meta">
        <span class="species-status">${plant.status ?? plant.detail}</span>
        <span class="species-location">${plant.location}</span>
      </div>
      ${plant.population
    ? `<div class="species-population"><span>Wild status</span><strong>${plant.population}</strong></div>`
    : `<div class="extinct-cause">${plant.cause}</div>`}
    </article>
  `).join("");
}

renderPlantCards(plants, plantGrid);
renderPlantCards(extinctPlants, extinctPlantGrid);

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

const pointers = new Map();
let yaw = 0;
let pitch = 0;
let zoom = 1;
let lastPinchDistance = null;

function updateEarthTransform() {
  const textureOffset = ((yaw % 360) + 360) % 360 / 3.6;
  earth.style.transform = `scale(${zoom})`;
  earth.style.setProperty("--earth-offset", `${textureOffset}%`);
}

function getPinchDistance() {
  const [first, second] = [...pointers.values()];
  return Math.hypot(second.clientX - first.clientX, second.clientY - first.clientY);
}

earth.addEventListener("pointerdown", (event) => {
  pointers.set(event.pointerId, event);
  earth.setPointerCapture(event.pointerId);
  earth.classList.add("is-dragging");
  if (pointers.size === 2) {
    lastPinchDistance = getPinchDistance();
  }
});

earth.addEventListener("pointermove", (event) => {
  if (!pointers.has(event.pointerId)) return;
  const previous = pointers.get(event.pointerId);
  pointers.set(event.pointerId, event);

  if (pointers.size === 1) {
    yaw += (event.clientX - previous.clientX) * 0.45;
    pitch = Math.max(-75, Math.min(75, pitch - (event.clientY - previous.clientY) * 0.35));
  } else if (pointers.size === 2) {
    const distance = getPinchDistance();
    if (lastPinchDistance) {
      zoom = Math.max(0.72, Math.min(1.8, zoom * (distance / lastPinchDistance)));
    }
    lastPinchDistance = distance;
  }
  updateEarthTransform();
});

function stopPointer(event) {
  pointers.delete(event.pointerId);
  if (pointers.size < 2) lastPinchDistance = null;
  if (pointers.size === 0) earth.classList.remove("is-dragging");
}

earth.addEventListener("pointerup", stopPointer);
earth.addEventListener("pointercancel", stopPointer);
earth.addEventListener("wheel", (event) => {
  event.preventDefault();
  zoom = Math.max(0.72, Math.min(1.8, zoom - event.deltaY * 0.001));
  updateEarthTransform();
}, { passive: false });

menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(open));
});
