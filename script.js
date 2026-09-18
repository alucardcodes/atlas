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
  { name: "Vaquita", scientific: "Phocoena sinus", status: "Critically Endangered", population: "< 10 wild", location: "Gulf of California", icon: "◓", color: "#ef9e9e", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTza4Zcg8Q0-9A7zj_eXQHne8WKa6XqH48CS5NDhc781gxdKl3_klhUB54&s" },
  { name: "Māui dolphin", scientific: "Cephalorhynchus hectori maui", status: "Critically Endangered", population: "~63 wild", location: "North Island, New Zealand", icon: "≈", color: "#8fc9d8", image: "https://upload.wikimedia.org/wikipedia/commons/0/00/Hector%27s_Dolphin_%28Cephalorhynchus_hectori%29_-_Gregory_Slobirdr_Smith_-_brighter.jpg" },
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

const loginTrigger = document.querySelector(".login-trigger");
const loginPopover = document.querySelector("#login-popover");
loginTrigger.addEventListener("click", () => {
  const open = loginPopover.hidden;
  loginPopover.hidden = !open;
  loginTrigger.setAttribute("aria-expanded", String(open));
});

document.addEventListener("click", (event) => {
  if (loginPopover.hidden || loginPopover.contains(event.target) || loginTrigger.contains(event.target)) return;
  loginPopover.hidden = true;
  loginTrigger.setAttribute("aria-expanded", "false");
});

const loginStatus = document.querySelector(".login-status");
const loginSubmit = document.querySelector(".login-submit");
const loginIdentity = document.querySelector(".login-identity");
const loginPassword = document.querySelector(".login-password");

loginSubmit.addEventListener("click", () => {
  if (!loginIdentity.value.trim() || !loginPassword.value) {
    loginStatus.textContent = "Enter your email or phone and password to continue.";
    (!loginIdentity.value.trim() ? loginIdentity : loginPassword).focus();
    return;
  }
  loginStatus.textContent = "Login successful. Welcome back to Atlas.";
});

document.querySelectorAll(".social-login").forEach((button) => {
  button.addEventListener("click", () => {
    const provider = button.dataset.provider;
    window.location.href = `login.html?provider=${encodeURIComponent(provider)}`;
  });
});

const languageSelect = document.querySelector("#language-select");
languageSelect.addEventListener("change", () => {
  document.documentElement.lang = languageSelect.value;
});

const countries = [
  { name: "India", flag: "🇮🇳", continent: "Asia", region: "South Asia", capital: "New Delhi", population: "1.43B", area: "3.29M km²", currency: "Indian rupee", gdp: "$3.57T", coordinates: [20.59, 78.96] },
  { name: "France", flag: "🇫🇷", continent: "Europe", region: "Western Europe", capital: "Paris", population: "68.2M", area: "551.7K km²", currency: "Euro", gdp: "$3.03T", coordinates: [46.23, 2.21] },
  { name: "Kenya", flag: "🇰🇪", continent: "Africa", region: "East Africa", capital: "Nairobi", population: "55.1M", area: "580.4K km²", currency: "Kenyan shilling", gdp: "$113B", coordinates: [0.02, 37.91] },
  { name: "United States", flag: "🇺🇸", continent: "North America", region: "North America", capital: "Washington, D.C.", population: "334.9M", area: "9.83M km²", currency: "US dollar", gdp: "$27.36T", coordinates: [37.09, -95.71] },
  { name: "Brazil", flag: "🇧🇷", continent: "South America", region: "South America", capital: "Brasília", population: "216.4M", area: "8.52M km²", currency: "Brazilian real", gdp: "$2.17T", coordinates: [-14.24, -51.93] },
  { name: "Australia", flag: "🇦🇺", continent: "Oceania", region: "Oceania", capital: "Canberra", population: "26.6M", area: "7.69M km²", currency: "Australian dollar", gdp: "$1.72T", coordinates: [-25.27, 133.78] },
  { name: "Japan", flag: "🇯🇵", continent: "Asia", region: "East Asia", capital: "Tokyo", population: "124.5M", area: "377.9K km²", currency: "Japanese yen", gdp: "$4.21T", coordinates: [36.2, 138.25] },
  { name: "Canada", flag: "🇨🇦", continent: "North America", region: "North America", capital: "Ottawa", population: "40.1M", area: "9.98M km²", currency: "Canadian dollar", gdp: "$2.14T", coordinates: [56.13, -106.35] },
  { name: "Russia", flag: "🇷🇺", continent: "Europe / Asia", region: "Eastern Europe · Northern Asia", capital: "Moscow", population: "143.8M", area: "17.1M km²", currency: "Russian ruble", gdp: "$2.02T", coordinates: [61.52, 105.32] },
  { name: "Germany", flag: "🇩🇪", continent: "Europe", region: "Central Europe", capital: "Berlin", population: "84.4M", area: "357.6K km²", currency: "Euro", gdp: "$4.74T", coordinates: [51.17, 10.45] },
  { name: "Vatican City", flag: "🇻🇦", continent: "Europe", region: "Southern Europe", capital: "Vatican City", population: "~800", area: "0.49 km²", currency: "Euro", gdp: "—", coordinates: [41.9029, 12.4534] },
  { name: "South Africa", flag: "🇿🇦", continent: "Africa", region: "Southern Africa", capital: "Pretoria", population: "60.4M", area: "1.22M km²", currency: "South African rand", gdp: "$403B", coordinates: [-30.56, 22.94] },
  { name: "Mexico", flag: "🇲🇽", continent: "North America", region: "North America", capital: "Mexico City", population: "129.9M", area: "1.97M km²", currency: "Mexican peso", gdp: "$1.81T", coordinates: [23.63, -102.55] },
  { name: "Indonesia", flag: "🇮🇩", continent: "Asia", region: "Southeast Asia", capital: "Jakarta", population: "277.5M", area: "1.91M km²", currency: "Indonesian rupiah", gdp: "$1.42T", coordinates: [-0.79, 113.92] },
  { name: "Italy", flag: "🇮🇹", continent: "Europe", region: "Southern Europe", capital: "Rome", population: "58.9M", area: "301.3K km²", currency: "Euro", gdp: "$2.61T", coordinates: [41.87, 12.57] },
];
const allCountryNames = `Afghanistan, Albania, Algeria, Andorra, Angola, Antigua and Barbuda, Argentina, Armenia, Austria, Azerbaijan, Bahamas, Bahrain, Bangladesh, Barbados, Belarus, Belgium, Belize, Benin, Bhutan, Bolivia, Bosnia and Herzegovina, Botswana, Brunei, Bulgaria, Burkina Faso, Burundi, Cabo Verde, Cambodia, Cameroon, Central African Republic, Chad, Chile, China, Colombia, Comoros, Congo, Costa Rica, Croatia, Cuba, Cyprus, Czechia, Democratic Republic of the Congo, Denmark, Djibouti, Dominica, Dominican Republic, Ecuador, El Salvador, Equatorial Guinea, Eritrea, Estonia, Eswatini, Ethiopia, Fiji, Finland, Gabon, Gambia, Georgia, Ghana, Grenada, Guatemala, Guinea, Guinea-Bissau, Guyana, Haiti, Honduras, Hungary, Iceland, Iran, Iraq, Ireland, Israel, Jamaica, Jordan, Kazakhstan, Kiribati, Kuwait, Kyrgyzstan, Laos, Latvia, Lebanon, Lesotho, Liberia, Libya, Liechtenstein, Lithuania, Luxembourg, Madagascar, Malawi, Malaysia, Maldives, Mali, Malta, Marshall Islands, Mauritania, Mauritius, Micronesia, Moldova, Monaco, Mongolia, Montenegro, Morocco, Mozambique, Myanmar, Namibia, Nauru, Nepal, Netherlands, New Zealand, Nicaragua, Niger, Nigeria, North Korea, North Macedonia, Norway, Oman, Pakistan, Palau, Palestine, Panama, Papua New Guinea, Paraguay, Peru, Philippines, Poland, Portugal, Qatar, Romania, Rwanda, Saint Kitts and Nevis, Saint Lucia, Saint Vincent and the Grenadines, Samoa, San Marino, Sao Tome and Principe, Saudi Arabia, Senegal, Serbia, Seychelles, Sierra Leone, Singapore, Slovakia, Slovenia, Solomon Islands, Somalia, South Korea, South Sudan, Spain, Sri Lanka, Sudan, Suriname, Sweden, Switzerland, Syria, Tajikistan, Tanzania, Thailand, Timor-Leste, Togo, Tonga, Trinidad and Tobago, Tunisia, Turkey, Turkmenistan, Tuvalu, Uganda, Ukraine, United Arab Emirates, United Kingdom, Uruguay, Uzbekistan, Vanuatu, Venezuela, Vietnam, Yemen, Zambia, Zimbabwe, Kosovo, Taiwan`.split(", ");
const searchableCountries = [
  ...countries,
  ...allCountryNames
    .filter((name) => !countries.some((country) => country.name === name))
    .map((name) => ({ name, flag: "🌐", continent: "Country", region: "World", capital: "—", population: "—", area: "—", currency: "—", gdp: "—" })),
];

function getCountryProfile(countryName) {
  return countries.find((country) => country.name === countryName)
    ?? searchableCountries.find((country) => country.name === countryName)
    ?? { name: countryName, flag: "🌐", continent: "World", region: "World", capital: "—", population: "—", area: "—", currency: "—", gdp: "—" };
}

function shuffleArray(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const replacementIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[replacementIndex]] = [copy[replacementIndex], copy[index]];
  }
  return copy;
}

function buildQuizQuestions() {
  const allQuizCountries = [...new Set([...countries.map((country) => country.name), ...allCountryNames])];
  return allQuizCountries.map((countryName) => {
    const country = getCountryProfile(countryName);
    const clue = country.capital && country.capital !== "—"
      ? `This country is in ${country.continent}. Its capital city is ${country.capital}.`
      : `This country is in ${country.continent}. Can you identify it from this clue?`;
    const distractors = shuffleArray(allQuizCountries.filter((name) => name !== countryName)).slice(0, 3);
    return {
      country: countryName,
      clue,
      options: shuffleArray([countryName, ...distractors]),
    };
  });
}
const mountains = [
  ["Mount Everest", "Nepal / China", "8,849 m"], ["K2", "Pakistan / China", "8,611 m"],
  ["Kangchenjunga", "Nepal / India", "8,586 m"], ["Lhotse", "Nepal / China", "8,516 m"],
  ["Makalu", "Nepal / China", "8,485 m"], ["Cho Oyu", "Nepal / China", "8,188 m"],
  ["Dhaulagiri I", "Nepal", "8,167 m"], ["Manaslu", "Nepal", "8,163 m"],
  ["Nanga Parbat", "Pakistan", "8,126 m"], ["Annapurna I", "Nepal", "8,091 m"],
];
const rivers = [
  ["Nile", "Africa", "6,650 km"], ["Amazon", "South America", "6,400 km"],
  ["Yangtze", "China", "6,300 km"], ["Mississippi–Missouri", "United States", "6,275 km"],
  ["Yenisei–Angara", "Russia", "5,539 km"], ["Yellow River", "China", "5,464 km"],
  ["Ob–Irtysh", "Russia / Kazakhstan", "5,410 km"], ["Paraná", "South America", "4,880 km"],
  ["Congo", "Central Africa", "4,700 km"], ["Amur–Argun", "Russia / China", "4,444 km"],
];
const records = [
  ["↑", "Highest point", "Mount Everest", "8,849 m · Himalayas"], ["↗", "Longest river", "Nile", "6,650 km · Africa"],
  ["◆", "Largest country", "Russia", "17.1M km² · Europe / Asia"], ["·", "Smallest country", "Vatican City", "0.49 km² · Europe"],
  ["↓", "Deepest place", "Challenger Deep", "10,935 m · Pacific Ocean"],
];
const countrySearch = document.querySelector("#atlas-search");
const countrySearchResults = document.querySelector("#atlas-search-results");
const selectedCountry = document.querySelector("#country-name");
let activeCountry = countries[0];
let worldMap;
const countryMarkers = new Map();

function renderCountry(country) {
  if (!country) return;
  activeCountry = country;
  document.querySelector("#country-flag").textContent = country.flag;
  selectedCountry.textContent = country.name;
  document.querySelector("#country-continent").textContent = `${country.continent} · ${country.region}`;
  document.querySelector("#country-capital").textContent = country.capital;
  document.querySelector("#country-population").textContent = country.population;
  document.querySelector("#country-area").textContent = country.area;
  document.querySelector("#country-currency").textContent = country.currency;
}
function selectMapCountry(country) {
  if (!country) return;
  renderCountry(country);
  countrySearch.value = country.name;
  countrySearchResults.innerHTML = "";
  countrySearchResults.hidden = true;
  highlightMapCountries([country]);
  const marker = countryMarkers.get(country.name);
  if (marker && worldMap) worldMap.setView(marker.getLatLng(), 4, { animate: true });
}
function highlightMapCountries(matches) {
  const matchingNames = new Set(matches.map((country) => country.name));
  countryMarkers.forEach((marker, name) => {
    const isMatch = matchingNames.has(name);
    marker.setIcon(L.divIcon({
      className: isMatch ? "map-marker-icon is-match" : "map-marker-icon is-dimmed",
      html: `<span class="map-marker" aria-hidden="true">●</span>`,
      iconSize: isMatch ? [25, 25] : [19, 19],
      iconAnchor: isMatch ? [12, 12] : [9, 9],
    }));
  });
}
function initializeWorldMap() {
  if (typeof L === "undefined") return;
  worldMap = L.map("atlas-map", { worldCopyJump: true, minZoom: 2, maxZoom: 6 }).setView([18, 8], 2);
  worldMap.attributionControl.setPrefix("");
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 6,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>',
  }).addTo(worldMap);
  countries.forEach((country) => {
    const marker = L.marker(country.coordinates, {
      icon: L.divIcon({ className: "", html: '<span class="map-marker" aria-hidden="true">●</span>', iconSize: [19, 19], iconAnchor: [9, 9] }),
      title: `Explore ${country.name}`,
    }).addTo(worldMap);
    marker.bindTooltip(`${country.flag} ${country.name}`, { direction: "top", offset: [0, -8] });
    marker.on("click", () => selectMapCountry(country));
    countryMarkers.set(country.name, marker);
  });
  highlightMapCountries(countries);
  window.setTimeout(() => worldMap.invalidateSize(), 0);
}
initializeWorldMap();
function renderRankList(items, target, symbol) {
  document.querySelector(target).innerHTML = items.map((item, index) => `<div class="rank-row"><span class="rank-number">0${index + 1}</span><span>${symbol}</span><span><strong>${item[0]}</strong><small>${item[1]}</small></span><span class="rank-value">${item[2]}</span></div>`).join("");
}
renderRankList(mountains, "#mountain-list", "▲");
renderRankList(rivers, "#river-list", "≈");
function renderCountrySearchResults() {
  const term = countrySearch.value.trim().toLowerCase();
  if (!term) {
    countrySearchResults.innerHTML = "";
    countrySearchResults.hidden = true;
    highlightMapCountries(countries);
    return;
  }
  const matches = searchableCountries.filter((country) => country.name.toLowerCase().includes(term)).slice(0, 10);
  highlightMapCountries(matches);
  const mappedMatches = matches.filter((country) => country.coordinates);
  if (mappedMatches.length && worldMap) {
    worldMap.fitBounds(mappedMatches.map((country) => country.coordinates), { padding: [35, 35], maxZoom: mappedMatches.length === 1 ? 4 : 3, animate: true });
  }
  countrySearchResults.innerHTML = matches.map((country) => `<button class="atlas-search-result" type="button" role="option" data-country-name="${country.name}"><span>${country.flag}</span><span><strong>${country.name}</strong><small>${country.capital} · ${country.continent}</small></span></button>`).join("")
    || `<p class="atlas-search-empty">No country found.</p>`;
  countrySearchResults.hidden = false;
}
countrySearch.addEventListener("input", renderCountrySearchResults);
countrySearchResults.addEventListener("click", (event) => {
  const result = event.target.closest("[data-country-name]");
  if (!result) return;
  selectMapCountry(searchableCountries.find((country) => country.name === result.dataset.countryName));
});
countrySearch.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;
  const term = countrySearch.value.trim().toLowerCase();
  const firstMatch = countrySearchResults.querySelector("[data-country-name]");
  if (firstMatch) firstMatch.click();
});
document.addEventListener("click", (event) => {
  if (!countrySearchResults.hidden && !countrySearchResults.contains(event.target) && event.target !== countrySearch) {
    countrySearchResults.hidden = true;
  }
});
document.querySelector("#country-explore").addEventListener("click", () => document.querySelector("#compare").scrollIntoView({ behavior: "smooth" }));

document.querySelector("#record-grid").innerHTML = records.map((record) => `<article class="record-card"><div class="record-icon">${record[0]}</div><h3>${record[1]}</h3><strong>${record[2]}</strong><small>${record[3]}</small></article>`).join("");

const compareA = document.querySelector("#compare-a");
const compareB = document.querySelector("#compare-b");
const compareSearchA = document.querySelector("#compare-search-a");
const compareSearchB = document.querySelector("#compare-search-b");
function populateCompareSelect(select, searchInput) {
  const currentValue = select.value;
  const term = searchInput.value.trim().toLowerCase();
  const matches = searchableCountries.filter((country) => `${country.name} ${country.capital} ${country.continent}`.toLowerCase().includes(term));
  select.innerHTML = matches.map((country) => `<option value="${country.name}">${country.flag} ${country.name}</option>`).join("");
  if (matches.some((country) => country.name === currentValue)) select.value = currentValue;
  else if (matches[0]) select.value = matches[0].name;
  select.disabled = !matches.length;
}
[ [compareA, compareSearchA], [compareB, compareSearchB] ].forEach(([select, searchInput]) => {
  populateCompareSelect(select, searchInput);
  searchInput.addEventListener("input", () => { populateCompareSelect(select, searchInput); renderComparison(); });
});
compareA.value = "India"; compareB.value = "France";
function renderComparison() {
  const first = getCountryProfile(compareA.value);
  const second = getCountryProfile(compareB.value);
  if (!first || !second) {
    document.querySelector("#compare-table").innerHTML = `<p class="species-empty">Choose a matching country in both search fields.</p>`;
    return;
  }
  document.querySelector("#compare-table").innerHTML = [["Population", first.population, second.population], ["Area", first.area, second.area], ["GDP", first.gdp, second.gdp], ["Capital", first.capital, second.capital], ["Currency", first.currency, second.currency]].map((row) => `<div class="compare-row"><div>${row[1]}</div><div class="compare-label">${row[0]}</div><div>${row[2]}</div></div>`).join("");
}
compareA.addEventListener("change", renderComparison); compareB.addEventListener("change", renderComparison); renderComparison();

const quizQuestions = buildQuizQuestions();
let quizIndex = 0; let quizScore = 0; let filteredQuizQuestions = quizQuestions;
function renderQuiz() {
  const question = filteredQuizQuestions[quizIndex];
  const clue = document.querySelector("#quiz-clue");
  const feedback = document.querySelector("#quiz-feedback");
  const nextButton = document.querySelector("#quiz-next");
  const options = document.querySelector("#quiz-options");
  if (!clue || !feedback || !nextButton || !options || !question) return;
  clue.textContent = question.clue;
  feedback.textContent = "";
  feedback.className = "quiz-feedback";
  nextButton.hidden = true;
  options.innerHTML = question.options.map((option) => `<button class="quiz-option" type="button" data-answer="${option}">${option}</button>`).join("");
}
document.querySelector("#quiz-options").addEventListener("click", (event) => {
  const option = event.target.closest("[data-answer]");
  if (!option) return;
  const question = filteredQuizQuestions[quizIndex];
  document.querySelectorAll(".quiz-option").forEach((button) => { button.disabled = true; if (button.dataset.answer === question.country) button.classList.add("is-correct"); });
  if (option.dataset.answer === question.country) { quizScore += 1; document.querySelector("#quiz-feedback").textContent = "Correct. Your compass is working."; } else { option.classList.add("is-wrong"); document.querySelector("#quiz-feedback").textContent = `Not quite — it was ${question.country}.`; document.querySelector("#quiz-feedback").classList.add("is-wrong"); }
  document.querySelector("#quiz-score").textContent = `${quizScore} correct`;
  document.querySelector("#quiz-next").hidden = false;
});
document.querySelector("#quiz-next").addEventListener("click", () => { quizIndex = (quizIndex + 1) % filteredQuizQuestions.length; renderQuiz(); });
renderQuiz();

const reviewForm = document.querySelector(".review-form");
const reviewGrid = document.querySelector("#review-grid");
const reviewStatus = document.querySelector(".review-status");
const reactionButtons = document.querySelectorAll(".reaction-button");
let selectedReaction = "";

reactionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedReaction = button.dataset.reaction;
    reactionButtons.forEach((reactionButton) => {
      reactionButton.setAttribute("aria-pressed", String(reactionButton === button));
    });
  });
});

reviewForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!selectedReaction) {
    reviewStatus.textContent = "Choose a reaction before posting.";
    return;
  }

  const formData = new FormData(reviewForm);
  const name = String(formData.get("name")).trim();
  const message = String(formData.get("message")).trim();
  const reaction = document.querySelector(`[data-reaction="${selectedReaction}"] span`).textContent;
  const card = document.createElement("article");
  card.className = "review-card";
  card.innerHTML = `<div class="review-reaction" aria-label="${selectedReaction} reaction">${reaction}</div><p>“${message.replace(/[<>&"]/g, (character) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "\"": "&quot;" }[character]))}”</p><strong>— ${name.replace(/[<>&"]/g, (character) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "\"": "&quot;" }[character]))}</strong>`;
  reviewGrid.prepend(card);
  reviewForm.reset();
  selectedReaction = "";
  reactionButtons.forEach((button) => button.setAttribute("aria-pressed", "false"));
  reviewStatus.textContent = "Thanks for sharing your perspective.";
});
