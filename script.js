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
const extinctionBook = document.querySelector("#extinction-book");
const bookImage = document.querySelector("#book-image");
const bookTitle = document.querySelector("#book-title");
const bookScientific = document.querySelector("#book-scientific");
const bookLabel = document.querySelector("#book-label");
const bookStory = document.querySelector("#book-story");
const bookDetails = document.querySelector("#book-details");
const bookRecordLabel = document.querySelector("#book-record-label");
const bookRecord = document.querySelector("#book-record");
const bookLocationLabel = document.querySelector("#book-location-label");
const bookLocation = document.querySelector("#book-location");
const bookCauseLabel = document.querySelector("#book-cause-label");
const bookCause = document.querySelector("#book-cause");


let isAmbient = false;
let selectedFilter = "all";
let currentLanguage = localStorage.getItem("atlas-language") === "hi" ? "hi" : "en";
let activeWorldBook = null;
let worldBookImageRequest = 0;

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
    const matchesSearch = matchesLanguageQuery(query, animal.name, animal.scientific, animal.location, animal.status);
    return matchesFilter && matchesSearch;
  });
  speciesGrid.innerHTML = visibleSpecies.map((animal) => `
    <article class="species-card field-book-card" style="--species-color: ${animal.color}" tabindex="0" role="button" aria-label="Open field book: ${animal.name}" data-book-kind="living-animal" data-book-name="${animal.name}">
      <img class="species-image" src="${animal.image}" alt="${animal.name}" loading="eager" />
      <div class="species-icon" aria-hidden="true">${animal.icon}</div>
      <h3>${animal.name}</h3>
      <div class="species-scientific">${animal.scientific}</div>
      <div class="species-meta">
        <span class="species-status">${animal.status}</span>
        <span class="species-location">${animal.location}</span>
      </div>
      <div class="species-population"><span>Estimated wild population</span><strong>${animal.population}</strong></div>
      <span class="book-card-hint" aria-hidden="true">Open field book <span>↗</span></span>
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
      matchesLanguageQuery(query, animal.name, animal.scientific, animal.location, animal.cause, animal.detail),
    );
    extinctGrid.innerHTML = visibleSpecies.map((animal) => `
      <article class="species-card field-book-card extinct-book-card" style="--species-color: ${animal.color}" tabindex="0" role="button" aria-label="Open field book: ${animal.name}" data-book-kind="extinct-animal" data-book-name="${animal.name}">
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
        <span class="book-card-hint" aria-hidden="true">Open field book <span>↗</span></span>
      </article>
    `).join("");
    extinctEmpty.hidden = visibleSpecies.length > 0;
    extinctCount.textContent = `${visibleSpecies.length} documented ${visibleSpecies.length === 1 ? "story" : "stories"}`;
  }

  renderExtinctSpecies();
  extinctSearch.addEventListener("input", renderExtinctSpecies);
});

function renderPlantCards(items, target) {
  const isExtinct = target === extinctPlantGrid;
  target.innerHTML = items.map((plant) => `
    <article class="species-card plant-card${isExtinct ? " field-book-card extinct-book-card" : " field-book-card"}" style="--species-color: ${plant.color}" tabindex="0" role="button" aria-label="Open field book: ${plant.name}" data-book-kind="${isExtinct ? "extinct-plant" : "living-plant"}" data-book-name="${plant.name}">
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
      <span class="book-card-hint" aria-hidden="true">Open field book <span>↗</span></span>
    </article>
  `).join("");
}

renderPlantCards(plants, plantGrid);
renderPlantCards(extinctPlants, extinctPlantGrid);

function openFieldBook(card) {
  activeWorldBook = null;
  worldBookImageRequest += 1;
  const kind = card.dataset.bookKind;
  const isExtinct = kind.startsWith("extinct-");
  const isAnimal = kind.endsWith("animal");
  const collection = isAnimal
    ? (isExtinct ? extinctSpecies : species)
    : (isExtinct ? extinctPlants : plants);
  const entry = collection.find((item) => item.name === card.dataset.bookName);
  if (!entry) return;

  const record = isExtinct ? entry.detail : entry.status;
  const finalFact = isExtinct ? entry.cause : entry.population;
  bookImage.src = entry.image;
  bookImage.alt = entry.name;
  bookTitle.textContent = entry.name;
  bookScientific.textContent = entry.scientific;
  bookLabel.textContent = isExtinct ? "From the extinct archive" : "From the living atlas";
  bookRecordLabel.textContent = isExtinct ? "Record" : "Conservation status";
  bookRecord.textContent = record;
  bookLocationLabel.textContent = isExtinct ? "Last known range" : "Known range";
  bookLocation.textContent = entry.location;
  bookCauseLabel.textContent = isExtinct ? "Recorded cause" : "Estimated wild population";
  bookCause.textContent = finalFact;
  bookStory.textContent = isExtinct
    ? `Known from ${entry.location}, the ${entry.name} is remembered through a record of ${entry.cause.toLowerCase()}. Its story is part of the changing history of life on Earth.`
    : `Found in ${entry.location}, the ${entry.name} is currently listed as ${entry.status.toLowerCase()}. The estimated wild population is ${entry.population.toLowerCase()}. Its future depends on the habitats and conservation efforts that protect it.`;
  extinctionBook.showModal();
}

[speciesGrid, extinctGrid, plantGrid, extinctPlantGrid].forEach((grid) => {
  grid.addEventListener("click", (event) => {
    const card = event.target.closest(".field-book-card");
    if (card && grid.contains(card)) openFieldBook(card);
  });
  grid.addEventListener("keydown", (event) => {
    if (event.target.matches(".field-book-card") && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      openFieldBook(event.target);
    }
  });
});

extinctionBook.querySelector(".book-close").addEventListener("click", () => extinctionBook.close());
extinctionBook.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    extinctionBook.close();
  }
});
extinctionBook.addEventListener("click", (event) => {
  if (event.target === extinctionBook) extinctionBook.close();
});

const timeZoneName = Intl.DateTimeFormat().resolvedOptions().timeZone;
function updateWorldTime() {
  const now = new Date();
  const locale = currentLanguage === "hi" ? "hi-IN" : undefined;
  const currentLocalFormatter = new Intl.DateTimeFormat(locale, {
    hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true,
  });
  const currentUtcFormatter = new Intl.DateTimeFormat(currentLanguage === "hi" ? "hi-IN" : "en-GB", {
    timeZone: "UTC", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
  });
  const currentDateFormatter = new Intl.DateTimeFormat(locale, {
    weekday: "long", month: "long", day: "numeric", year: "numeric",
  });
  const currentShortDateFormatter = new Intl.DateTimeFormat(locale, {
    day: "2-digit", month: "short", year: "numeric",
  });
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: timeZoneName, timeZoneName: "longOffset",
  }).formatToParts(now);
  const offset = parts.find((part) => part.type === "timeZoneName")?.value.replace("GMT", "UTC") ?? "UTC";
  const formattedOffset = offset === "UTC" ? "UTC +00:00" : offset;
  localTime.textContent = currentLocalFormatter.format(now);
  utcTime.textContent = `${currentUtcFormatter.format(now)} ${currentLanguage === "hi" ? "यूटीसी" : "UTC"}`;
  timeZone.textContent = timeZoneName.replaceAll("_", " ");
  timeZoneOffset.textContent = currentLanguage === "hi" ? formattedOffset.replace(/^UTC/, "यूटीसी") : formattedOffset;
  calendarDate.textContent = currentShortDateFormatter.format(now);
  calendarDay.textContent = currentDateFormatter.format(now);
  localPeriod.textContent = new Intl.DateTimeFormat(locale, {
    timeZone: timeZoneName, timeZoneName: "short",
  }).formatToParts(now).find((part) => part.type === "timeZoneName")?.value ?? "Local time";
  liveDate.textContent = currentDateFormatter.format(now);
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

const languageSelect = document.querySelector("#language-select");
const hindiTranslations = {
  "Atlas — The living planet": "एटलस — जीवित ग्रह",
  "Atlas home": "एटलस होम",
  "Language": "भाषा",
  "English": "अंग्रेज़ी",
  "Select language": "भाषा चुनें",
  "Open navigation menu": "नेविगेशन मेनू खोलें",
  "Explore": "अन्वेषण करें",
  "Geography": "भूगोल",
  "Records": "रिकॉर्ड",
  "Compare": "तुलना",
  "Quiz": "प्रश्नोत्तरी",
  "Live": "लाइव",
  "Species": "प्रजातियाँ",
  "Plants": "पौधे",
  "Reviews": "समीक्षाएँ",
  "Our mission": "हमारा उद्देश्य",
  "Live data": "लाइव जानकारी",
  "One planet. Shared home.": "एक ग्रह। हमारा साझा घर।",
  "An ever-changing blue planet, viewed from a little farther away. Explore our home in all its quiet, cosmic beauty.": "दूर से दिखाई देता, लगातार बदलता नीला ग्रह। हमारे घर की शांत, ब्रह्मांडीय सुंदरता को जानें।",
  "Meet the": "आइए,",
  "whole": "पूरी पृथ्वी को",
  "Earth.": "जानें।",
  "An ever-changing blue planet, viewed from a little farther away.": "दूर से दिखाई देता, लगातार बदलता नीला ग्रह।",
  "Explore our home in all its quiet, cosmic beauty.": "हमारे घर की शांत, ब्रह्मांडीय सुंदरता को जानें।",
  "Explore the planet": "ग्रह का अन्वेषण करें",
  "Ambient mode": "परिवेश मोड",
  "Ambient on": "परिवेश मोड चालू",
  "Equator": "भूमध्य रेखा",
  "Pacific ocean": "प्रशांत महासागर",
  "Drag to rotate · Scroll to zoom": "घुमाने के लिए खींचें · ज़ूम करने के लिए स्क्रॉल करें",
  "Our home, in numbers": "आँकड़ों में हमारा घर",
  "A world in motion.": "गतिमान दुनिया।",
  "years old": "वर्ष पुरानी",
  "covered in water": "जल से ढकी",
  "estimated living species": "अनुमानित जीवित प्रजातियाँ",
  "Live from Earth": "पृथ्वी से लाइव",
  "The world, mapped": "नक्शे पर दुनिया",
  "Go anywhere.": "कहीं भी जाएँ।",
  "Know more.": "और जानें।",
  "Explore countries, landmarks and world records in one living atlas. Search by place or switch between the sections below.": "एक ही एटलस में देशों, दर्शनीय स्थलों और विश्व रिकॉर्ड का अन्वेषण करें। जगह खोजें या नीचे दिए गए अनुभाग चुनें।",
  "Search a country on the map...": "नक्शे पर देश खोजें...",
  "Search countries on the map": "नक्शे पर देश खोजें",
  "Matching countries": "मिलते-जुलते देश",
  "Interactive world map": "इंटरैक्टिव विश्व मानचित्र",
  "Live explorer": "लाइव एक्सप्लोरर",
  "Interactive world map showing countries to explore": "अन्वेषण के लिए देशों वाला इंटरैक्टिव विश्व मानचित्र",
  "Click a glowing point to inspect a country": "देश देखने के लिए चमकते बिंदु पर क्लिक करें",
  "Last updated just now": "अभी-अभी अपडेट किया गया",
  "Selected country": "चुना हुआ देश",
  "Capital": "राजधानी",
  "Population": "जनसंख्या",
  "Area": "क्षेत्रफल",
  "Currency": "मुद्रा",
  "Explore this country": "इस देश का अन्वेषण करें",
  "Highest mountains": "सबसे ऊँचे पर्वत",
  "Above the clouds": "बादलों के ऊपर",
  "Longest rivers": "सबसे लंबी नदियाँ",
  "Follow the flow": "धारा के साथ चलें",
  "TOP 10": "शीर्ष 10",
  "The big picture": "बड़ी तस्वीर",
  "World": "विश्व",
  "records.": "रिकॉर्ड।",
  "From the highest summit to the deepest ocean trench, these are the extremes that shape our planet.": "सबसे ऊँची चोटी से समुद्र की सबसे गहरी खाई तक—ये चरम सीमाएँ हमारे ग्रह को आकार देती हैं।",
  "Side by side": "आमने-सामने",
  "Compare": "तुलना करें",
  "countries.": "देशों की।",
  "Pick two countries and see how their scale, people and economies line up.": "दो देश चुनें और उनके आकार, आबादी तथा अर्थव्यवस्था की तुलना करें।",
  "Country one": "पहला देश",
  "Country two": "दूसरा देश",
  "Search all countries...": "सभी देश खोजें...",
  "Search first country": "पहला देश खोजें",
  "Search second country": "दूसरा देश खोजें",
  "Test your compass": "अपनी दिशा-समझ जाँचें",
  "Can you guess": "क्या आप पहचान सकते हैं",
  "it?": "इसे?",
  "Countries, capitals, continents and currencies. Four choices.": "देश, राजधानियाँ, महाद्वीप और मुद्राएँ। चार विकल्प।",
  "0 correct": "0 सही",
  "Correct. Your compass is working.": "सही जवाब। आपकी दिशा-समझ कमाल की है।",
  "Next question": "अगला सवाल",
  "Right now, where you are": "अभी, आप जहाँ हैं",
  "Your window onto Earth.": "पृथ्वी की ओर आपकी खिड़की।",
  "Time and date are detected from this device. No location data is stored or sent anywhere.": "समय और तारीख इस डिवाइस से ली जाती है। स्थान की कोई जानकारी सहेजी या कहीं भेजी नहीं जाती।",
  "Local time": "स्थानीय समय",
  "Loading": "लोड हो रहा है",
  "Time zone": "समय क्षेत्र",
  "Detecting...": "पता लगाया जा रहा है...",
  "UTC": "यूटीसी",
  "Universal time": "समन्वित विश्व समय",
  "UTC / Coordinated Universal Time": "यूटीसी / समन्वित विश्व समय",
  "Today": "आज",
  "Life on Earth": "पृथ्वी पर जीवन",
  "A living world,": "एक जीवंत दुनिया,",
  "mostly unseen.": "जिसका अधिकांश हिस्सा अनदेखा है।",
  "Scientists estimate that around 8.7 million species live on Earth. Most have not yet been formally identified or described.": "वैज्ञानिकों का अनुमान है कि पृथ्वी पर लगभग 87 लाख प्रजातियाँ रहती हैं। इनमें से अधिकांश की अभी औपचारिक पहचान या जानकारी दर्ज नहीं हुई है।",
  "estimated species alive": "अनुमानित जीवित प्रजातियाँ",
  "species formally described": "औपचारिक रूप से दर्ज प्रजातियाँ",
  "still waiting to be discovered": "जिनकी खोज अभी बाकी है",
  "Estimates vary by study and usually refer to eukaryotic species — animals, plants, fungi and protists. Microbial life is not fully counted.": "अध्ययन के अनुसार अनुमान अलग-अलग होते हैं और आमतौर पर यूकैरियोटिक प्रजातियों—जानवरों, पौधों, कवकों और प्रोटिस्ट—के लिए होते हैं। सूक्ष्मजीवों की पूरी गणना नहीं हुई है।",
  "Keepers of the wild": "वन्यजीवन के रक्षक",
  "Species at the edge.": "संकट के कगार पर प्रजातियाँ।",
  "Explore a small window into the animals currently facing the greatest risk. Conservation status follows the IUCN Red List categories.": "उन जानवरों की झलक देखें जो इस समय सबसे बड़े खतरे का सामना कर रहे हैं। संरक्षण स्थिति आईयूसीएन की लाल सूची की श्रेणियों पर आधारित है।",
  "Search a species": "प्रजाति खोजें",
  "Search endangered species": "संकटग्रस्त प्रजातियाँ खोजें",
  "Filter by conservation status": "संरक्षण स्थिति के अनुसार छाँटें",
  "All": "सभी",
  "Critical": "अति संकटग्रस्त",
  "Endangered": "संकटग्रस्त",
  "Vulnerable": "असुरक्षित",
  "No species match that search.": "इस खोज से कोई प्रजाति मेल नहीं खाती।",
  "Population figures are approximate wild estimates and can vary by source or year. This is a curated educational snapshot, not a complete list. Learn more at": "जंगली आबादी के आँकड़े अनुमानित हैं और स्रोत या वर्ष के अनुसार बदल सकते हैं। यह शैक्षिक चयन है, पूरी सूची नहीं। अधिक जानें:",
  "IUCN Red List ↗": "आईयूसीएन लाल सूची ↗",
  "Echoes of the wild": "वन्यजीवन की गूँज",
  "Gone, but not forgotten.": "लुप्त, पर भुलाए नहीं गए।",
  "A record of remarkable species lost forever, and a reminder of what conservation works to protect.": "हमेशा के लिए लुप्त हुई अद्भुत प्रजातियों का लेखा-जोखा और उन जीवों की याद, जिन्हें संरक्षण बचा सकता है।",
  "Search extinct species": "विलुप्त प्रजातियाँ खोजें",
  "No extinct species match that search.": "इस खोज से कोई विलुप्त प्रजाति मेल नहीं खाती।",
  "Extinction dates are approximate where historical records are uncertain. This educational list is not exhaustive. Sources include": "जहाँ ऐतिहासिक अभिलेख अनिश्चित हैं, वहाँ विलुप्ति की तारीखें अनुमानित हैं। यह शैक्षिक सूची पूरी नहीं है। स्रोत:",
  "Encyclopaedia Britannica ↗": "एनसाइक्लोपीडिया ब्रिटानिका ↗",
  "Forests at risk": "खतरे में वन",
  "Plants at the edge.": "संकट के कगार पर पौधे।",
  "Plants and trees that are threatened today, with images to help us see the living worlds worth protecting.": "आज खतरे में पड़े पौधे और पेड़—उन जीवंत संसारों की तस्वीरें जिन्हें बचाना ज़रूरी है।",
  "Lost forests": "लुप्त वन",
  "Plants that are gone.": "लुप्त हो चुके पौधे।",
  "A small visual record of plants and trees that have disappeared, and the habitats we can no longer restore.": "गायब हो चुके पौधों और पेड़ों तथा उन आवासों का छोटा-सा दृश्य अभिलेख, जिन्हें अब लौटाया नहीं जा सकता।",
  "Atlas · Field notes": "एटलस · क्षेत्रीय टिप्पणियाँ",
  "From the extinct archive": "विलुप्त जीवों के अभिलेख से",
  "From the living atlas": "जीवित एटलस से",
  "Record": "अभिलेख",
  "Last known range": "अंतिम ज्ञात क्षेत्र",
  "Recorded cause": "दर्ज कारण",
  "Conservation status": "संरक्षण स्थिति",
  "Known range": "ज्ञात क्षेत्र",
  "Estimated wild population": "जंगली आबादी का अनुमान",
  "wild": "जंगली",
  "nesting females": "घोंसला बनाने वाली मादाएँ",
  "Declining": "घटती हुई",
  "Fragmented forests": "खंडित वन",
  "Rare in the wild": "जंगल में दुर्लभ",
  "Open field book": "प्रकृति-पुस्तक खोलें",
  "Close field book": "प्रकृति-पुस्तक बंद करें",
  "Reader reviews": "पाठकों की समीक्षाएँ",
  "What people": "लोग क्या",
  "say.": "कहते हैं।",
  "Curious minds from around the world share what they love about exploring Earth through Atlas.": "दुनिया भर के जिज्ञासु लोग बताते हैं कि एटलस के ज़रिए पृथ्वी को जानना उन्हें क्यों पसंद है।",
  "Write a review": "समीक्षा लिखें",
  "How did Atlas make you feel?": "एटलस का अनुभव कैसा रहा?",
  "Choose a reaction": "अपनी प्रतिक्रिया चुनें",
  "Happy": "खुश",
  "Sad": "उदास",
  "Like": "पसंद",
  "Dislike": "नापसंद",
  "Your name": "आपका नाम",
  "Your review": "आपकी समीक्षा",
  "Tell us what you think...": "अपनी राय बताएँ...",
  "Post review": "समीक्षा भेजें",
  "“The Earth is the only world known so far to harbor life.”": "“अब तक ज्ञात पृथ्वी ही एकमात्र ऐसी दुनिया है जहाँ जीवन है।”",
  "— Carl Sagan, Pale Blue Dot": "— कार्ल सेगन, पेल ब्लू डॉट",
  "Atlas / A small window onto a big world": "एटलस / विशाल दुनिया की एक छोटी खिड़की",
  "Made for curious minds": "जिज्ञासु मन के लिए बनाया गया",
  "Created by Mayank": "मयंक द्वारा निर्मित",
  "Highest point": "सबसे ऊँचा स्थान",
  "Longest river": "सबसे लंबी नदी",
  "Largest country": "सबसे बड़ा देश",
  "Smallest country": "सबसे छोटा देश",
  "Deepest place": "सबसे गहरा स्थान",
  "Estimated wild population": "जंगली आबादी का अनुमान",
  "Wild status": "जंगली स्थिति",
  "Extinct in the wild": "जंगल में विलुप्त",
  "Extinct c. 1681": "लगभग 1681 में विलुप्त",
  "Extinct 1914": "1914 में विलुप्त",
  "Extinct 1936": "1936 में विलुप्त",
  "Extinct 1844": "1844 में विलुप्त",
  "Extinct 1883": "1883 में विलुप्त",
  "Extinct 2011": "2011 में विलुप्त",
  "Extinct 1939": "1939 में विलुप्त",
  "Extinct 2000": "2000 में विलुप्त",
  "Extinct 2003": "2003 में विलुप्त",
  "Commercial hunting": "व्यावसायिक शिकार",
  "Persecution & habitat loss": "उत्पीड़न और आवास का नुकसान",
  "Hunting & egg collecting": "शिकार और अंडों का संग्रह",
  "Overhunting": "अत्यधिक शिकार",
  "Poaching": "अवैध शिकार",
  "Deforestation & hunting": "वनों की कटाई और शिकार",
  "Hunting & small population": "शिकार और छोटी आबादी",
  "Habitat loss & disease": "आवास का नुकसान और बीमारी",
  "Habitat change": "आवास में बदलाव",
  "Collection & habitat loss": "संग्रह और आवास का नुकसान",
  "Deforestation & grazing": "वनों की कटाई और चराई",
  "Critically Endangered": "गंभीर रूप से संकटग्रस्त",
  "Endangered": "संकटग्रस्त",
  "Russian Far East": "रूस का सुदूर पूर्व",
  "Gulf of California": "कैलिफ़ोर्निया की खाड़ी",
  "North Island, New Zealand": "न्यूज़ीलैंड का उत्तरी द्वीप",
  "Java, Indonesia": "जावा, इंडोनेशिया",
  "Tropical oceans": "उष्णकटिबंधीय महासागर",
  "Central Africa": "मध्य अफ्रीका",
  "Open oceans": "खुले महासागर",
  "South & Southeast Asia": "दक्षिण और दक्षिण-पूर्व एशिया",
  "South Asia": "दक्षिण एशिया",
  "Arctic sea ice": "आर्कटिक की समुद्री बर्फ",
  "Mauritius": "मॉरीशस",
  "North America": "उत्तरी अमेरिका",
  "Europe / Asia": "यूरोप / एशिया",
  "Tasmania, Australia": "तस्मानिया, ऑस्ट्रेलिया",
  "North Atlantic": "उत्तरी अटलांटिक",
  "Southern Africa": "दक्षिणी अफ्रीका",
  "Cameroon": "कैमरून",
  "Eastern United States": "पूर्वी संयुक्त राज्य",
  "Pyrenees, Europe": "पिरेनीज़, यूरोप",
  "Saint Helena": "सेंट हेलेना",
  "Georgia, USA": "जॉर्जिया, अमेरिका",
  "South Africa": "दक्षिण अफ्रीका",
  "Easter Island": "ईस्टर द्वीप",
  "New South Wales": "न्यू साउथ वेल्स",
  "Madagascar": "मेडागास्कर",
  "Chile & Argentina": "चिली और अर्जेंटीना",
  "Florida & Cuba": "फ़्लोरिडा और क्यूबा",
  "Amur leopard": "अमूर तेंदुआ",
  "Vaquita": "वाक्विता",
  "Māui dolphin": "माउई डॉल्फ़िन",
  "Javan rhinoceros": "जावाई गैंडा",
  "Hawksbill turtle": "हॉक्सबिल कछुआ",
  "Mountain gorilla": "पर्वतीय गोरिल्ला",
  "Blue whale": "नीली व्हेल",
  "Asian elephant": "एशियाई हाथी",
  "Polar bear": "ध्रुवीय भालू",
  "Dodo": "डोडो",
  "Passenger pigeon": "यात्री कबूतर",
  "Thylacine": "थाइलेसिन",
  "Great auk": "ग्रेट ऑक",
  "Quagga": "क्वाग्गा",
  "Western black rhino": "पश्चिमी काला गैंडा",
  "Carolina parakeet": "कैरोलाइना तोता",
  "Pyrenean ibex": "पिरेनीज़ आइबेक्स",
  "Wollemi pine": "वोलेमी चीड़",
  "Baobab": "बाओबाब",
  "Monkey puzzle tree": "मंकी पज़ल वृक्ष",
  "Ghost orchid": "भूत ऑर्किड",
  "St Helena olive": "सेंट हेलेना जैतून",
  "Franklin tree": "फ्रैंकलिन वृक्ष",
  "Wood's cycad": "वुड्स साइकैड",
  "Toromiro tree": "टोरोमिरो वृक्ष",
  "India": "भारत",
  "France": "फ़्रांस",
  "Kenya": "केन्या",
  "United States": "संयुक्त राज्य",
  "Antigua and Barbuda": "एंटीगुआ और बारबुडा",
  "Bosnia and Herzegovina": "बोस्निया और हर्ज़ेगोविना",
  "Cabo Verde": "केप वर्डे",
  "Democratic Republic of the Congo": "कांगो लोकतांत्रिक गणराज्य",
  "Myanmar": "म्यांमार",
  "Saint Kitts and Nevis": "सेंट किट्स और नेविस",
  "Saint Lucia": "सेंट लूसिया",
  "Saint Vincent and the Grenadines": "सेंट विंसेंट और ग्रेनेडाइंस",
  "Sao Tome and Principe": "साओ टोमे और प्रिंसिपे",
  "Trinidad and Tobago": "त्रिनिदाद और टोबैगो",
  "Turkey": "तुर्किये",
  "Brazil": "ब्राज़ील",
  "Australia": "ऑस्ट्रेलिया",
  "Japan": "जापान",
  "Canada": "कनाडा",
  "Russia": "रूस",
  "Germany": "जर्मनी",
  "Vatican City": "वेटिकन सिटी",
  "Mexico": "मेक्सिको",
  "Indonesia": "इंडोनेशिया",
  "Italy": "इटली",
  "Asia": "एशिया",
  "Europe": "यूरोप",
  "Africa": "अफ्रीका",
  "South America": "दक्षिण अमेरिका",
  "Oceania": "ओशिनिया",
  "Country": "देश",
  "GDP": "जीडीपी",
  "This country is in": "यह देश",
  "Its capital city is": "इसकी राजधानी है",
  "Can you identify it from this clue?": "क्या आप इस संकेत से देश पहचान सकते हैं?",
  "No country found.": "कोई देश नहीं मिला।",
  "Choose a matching country in both search fields.": "दोनों खोज फ़ील्ड में से एक देश चुनें।",
  "Correct. Your compass is working.": "सही जवाब! आपकी दिशा-पहचान कमाल की है।",
  "Not quite — it was": "सही नहीं — जवाब था",
  "Choose a reaction before posting.": "पोस्ट करने से पहले अपनी प्रतिक्रिया चुनें।",
  "Thanks for sharing your perspective.": "अपनी राय साझा करने के लिए धन्यवाद।",
  "Atlas field notes": "एटलस · फील्ड नोट्स",
  "Location": "स्थान",
  "Elevation": "ऊँचाई",
  "Length": "लंबाई",
  "World record": "विश्व रिकॉर्ड",
  "Record type": "रिकॉर्ड का प्रकार",
  "Rank": "स्थान",
  "Mountain": "पर्वत",
  "River": "नदी",
  "and the": "और",
  "Lost": "लुप्त हुए",
  "years ago": "वर्ष पहले",
  "documented": "दर्ज",
  "story": "विवरण",
  "stories": "विवरण",
  "correct": "सही",
  "Aconcagua": "अकोंकागुआ",
  "Denali": "डेनाली",
  "Kilimanjaro": "किलिमंजारो",
  "Elbrus": "एल्ब्रुस",
  "Vinson Massif": "विन्सन मैसिफ़",
  "Carstensz Pyramid": "कार्स्टेन्स पिरामिड",
  "Everest": "एवरेस्ट",
  "K2": "के2",
  "Kangchenjunga": "कंचनजंगा",
  "Lhotse": "ल्होत्से",
  "Makalu": "मकालू",
  "Cho Oyu": "चो ओयू",
  "Nanga Parbat": "नंगा पर्वत",
  "Annapurna I": "अन्नपूर्णा 1",
  "Dhaulagiri I": "धौलागिरि 1",
  "Manaslu": "मनास्लु",
  "Nile": "नील नदी",
  "Amazon": "अमेज़न",
  "Yangtze": "यांग्त्से",
  "Mississippi–Missouri": "मिसिसिपी–मिसौरी",
  "Yenisei–Angara": "येनिसेई–अंगारा",
  "Yellow River": "पीली नदी",
  "Ob–Irtysh": "ओब–इरतीश",
  "Paraná": "पराना",
  "Congo": "कांगो",
  "Amur–Argun": "अमूर–अर्गुन",
  "Mount Everest": "माउंट एवरेस्ट",
  "Challenger Deep": "चैलेंजर डीप",
  "New Delhi": "नई दिल्ली",
  "Washington, D.C.": "वॉशिंगटन, डी.सी.",
  "Brasília": "ब्रासीलिया",
  "Canberra": "कैनबरा",
  "Tokyo": "टोक्यो",
  "Ottawa": "ओटावा",
  "Moscow": "मॉस्को",
  "Berlin": "बर्लिन",
  "Pretoria": "प्रिटोरिया",
  "Mexico City": "मेक्सिको सिटी",
  "Jakarta": "जकार्ता",
  "Rome": "रोम",
  "Paris": "पेरिस",
  "Nairobi": "नैरोबी",
  "Indian rupee": "भारतीय रुपया",
  "Euro": "यूरो",
  "Kenyan shilling": "केन्याई शिलिंग",
  "US dollar": "अमेरिकी डॉलर",
  "Brazilian real": "ब्राज़ीलियाई रियाल",
  "Australian dollar": "ऑस्ट्रेलियाई डॉलर",
  "Japanese yen": "जापानी येन",
  "Canadian dollar": "कनाडाई डॉलर",
  "Russian ruble": "रूसी रूबल",
  "South African rand": "दक्षिण अफ़्रीकी रैंड",
  "Mexican peso": "मैक्सिकन पेसो",
  "Indonesian rupiah": "इंडोनेशियाई रुपिया",
  "critically endangered": "गंभीर रूप से संकटग्रस्त",
  "endangered": "संकटग्रस्त",
  "vulnerable": "असुरक्षित",
  "declining": "घटती हुई",
  "fragmented forests": "खंडित वन",
  "rare in the wild": "जंगल में दुर्लभ",
  "Hunting & introduced predators": "शिकार और बाहरी शिकारी",
  "habitat loss & disease": "आवास का नुकसान और बीमारी",
  "habitat change": "आवास में बदलाव",
  "collection & habitat loss": "संग्रह और आवास का नुकसान",
  "deforestation & grazing": "वनों की कटाई और चराई",
  "Western Europe": "पश्चिमी यूरोप",
  "East Africa": "पूर्वी अफ्रीका",
  "Central Europe": "मध्य यूरोप",
  "Southern Europe": "दक्षिणी यूरोप",
  "Southeast Asia": "दक्षिण-पूर्व एशिया",
  "Pacific Ocean": "प्रशांत महासागर",
  "years": "वर्ष",
  "b": "अरब",
  "m": "मिलियन",
  "km": "किमी",
  "Nepal": "नेपाल",
  "China": "चीन",
  "Pakistan": "पाकिस्तान",
  "Himalayas": "हिमालय",
  "Nepal / China": "नेपाल / चीन",
  "Pakistan / China": "पाकिस्तान / चीन",
  "Nepal / India": "नेपाल / भारत",
  "Russia / Kazakhstan": "रूस / कज़ाख़स्तान",
  "Russia / China": "रूस / चीन",
  "UTC +00:00": "यूटीसी +00:00",
  "UTC+00:00": "यूटीसी +00:00",
};
const reverseHindiTranslations = new Map(
  Object.entries(hindiTranslations).reduce((translations, [english, hindi]) => {
    if (!translations.has(hindi)) translations.set(hindi, english);
    return translations;
  }, new Map()),
);
function translateText(value) {
  const text = value.replace(/\s+/g, " ").trim();
  const originalEnglish = reverseHindiTranslations.get(text);
  const english = originalEnglish ?? text;
  let translated = hindiTranslations[english];
  const leadingSpace = value.match(/^\s*/)?.[0] ?? "";
  const trailingSpace = value.match(/\s*$/)?.[0] ?? "";

  if (!translated) {
    let match = english.match(/^Lost (\d+) years ago$/);
    if (match) translated = `${match[1]} वर्ष पहले लुप्त`;
    match = english.match(/^(\d+) documented (story|stories)$/);
    if (match) translated = `${match[1]} दर्ज विवरण`;
    match = english.match(/^(\d+) correct$/);
    if (match) translated = `${match[1]} सही`;
    match = english.match(/^This country is in (.+)\. Its capital city is (.+)\.$/);
    if (match) translated = `यह देश ${hindiTranslations[match[1]] ?? match[1]} में है। इसकी राजधानी ${hindiTranslations[match[2]] ?? match[2]} है।`;
    match = english.match(/^This country is in (.+)\. Can you identify it from this clue\?$/);
    if (match) translated = `यह देश ${hindiTranslations[match[1]] ?? match[1]} में है। क्या आप इस संकेत से देश पहचान सकते हैं?`;
    match = english.match(/^What is the capital of (.+)\?$/);
    if (match) translated = `${hindiTranslations[match[1]] ?? match[1]} की राजधानी क्या है?`;
    match = english.match(/^Which continent is (.+) in\?$/);
    if (match) translated = `${hindiTranslations[match[1]] ?? match[1]} किस महाद्वीप में है?`;
    match = english.match(/^Which currency is used in (.+)\?$/);
    if (match) translated = `${hindiTranslations[match[1]] ?? match[1]} में कौन-सी मुद्रा इस्तेमाल होती है?`;
    match = english.match(/^(.+) · (.+)$/);
    if (match) translated = `${hindiTranslations[match[1]] ?? match[1]} · ${hindiTranslations[match[2]] ?? match[2]}`;
    match = english.match(/^Not quite — it was (.+)\.$/);
    if (match) translated = `सही नहीं — जवाब था ${hindiTranslations[match[1]] ?? match[1]}।`;
    match = english.match(/^Explore (.+)$/);
    if (match) translated = `${hindiTranslations[match[1]] ?? match[1]} का अन्वेषण करें`;
    match = english.match(/^Open field book: (.+)$/);
    if (match) translated = `प्रकृति-पुस्तक खोलें: ${hindiTranslations[match[1]] ?? match[1]}`;
    match = english.match(/^([~<]?) ?([\d,]+(?:[–-][\d,]+)?) wild$/);
    if (match) translated = `${match[1] === "~" ? "लगभग " : ""}${match[1] === "<" ? `${match[2]} से कम` : match[2]} जंगली`;
    match = english.match(/^~([\d,]+) nesting females$/);
    if (match) translated = `लगभग ${match[1]} घोंसला बनाने वाली मादाएँ`;
    match = english.match(/^Known from (.+), the (.+) is remembered through a record of (.+)\. Its story is part of the changing history of life on Earth\.$/);
    if (match) translated = `${hindiTranslations[match[2]] ?? match[2]} ${hindiTranslations[match[1]] ?? match[1]} में पाया जाता था। ${hindiTranslations[match[3]] ?? hindiTranslations[match[3].toLowerCase()] ?? match[3]} के कारण इसकी कहानी पृथ्वी पर जीवन के बदलते इतिहास का हिस्सा है।`;
    match = english.match(/^Found in (.+), the (.+) is currently listed as (.+)\. The estimated wild population is (.+)\. Its future depends on the habitats and conservation efforts that protect it\.$/);
    if (match) translated = `${hindiTranslations[match[2]] ?? match[2]} ${hindiTranslations[match[1]] ?? match[1]} में पाया जाता है और इसकी स्थिति ${hindiTranslations[match[3]] ?? hindiTranslations[match[3].toLowerCase()] ?? match[3]} है। जंगली आबादी ${translateText(match[4]).replace(/ जंगली$/, "")} है। इसका भविष्य आवास और संरक्षण प्रयासों पर निर्भर है।`;
    match = english.match(/^([\d,.]+)(M|K)? (m|km|km²) · (.+)$/);
    if (match) {
      const unit = match[3] === "km²" ? "वर्ग किमी" : match[3] === "km" ? "किमी" : "मीटर";
      const scale = match[2] === "M" ? " मिलियन" : match[2] === "K" ? " हज़ार" : "";
      translated = `${match[1]}${scale} ${unit} · ${hindiTranslations[match[4]] ?? match[4]}`;
    }
    match = english.match(/^([\d,.]+) (m|km|km²)$/);
    if (match) translated = `${match[1]} ${match[2] === "km²" ? "वर्ग किमी" : match[2] === "km" ? "किमी" : "मीटर"}`;
    match = english.match(/^(\$?[\d,.]+)([BMKT])$/);
    if (match) {
      const scale = { B: "अरब", M: "मिलियन", K: "हज़ार", T: "ट्रिलियन" }[match[2]];
      translated = `${match[1]} ${scale}`;
    }
  }

  if (currentLanguage === "en") {
    return originalEnglish || translated ? `${leadingSpace}${english}${trailingSpace}` : value;
  }
  if (!translated) return value;
  return `${leadingSpace}${translated}${trailingSpace}`;
}

function matchesLanguageQuery(query, ...values) {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  if (!normalizedQuery) return true;
  return values.some((value) => {
    const english = String(value);
    const hindi = hindiTranslations[reverseHindiTranslations.get(english) ?? english] ?? english;
    return `${english} ${hindi}`.toLocaleLowerCase().includes(normalizedQuery);
  });
}

function applyLanguage() {
  document.documentElement.lang = currentLanguage;
  languageSelect.value = currentLanguage;
  document.title = translateText(document.title);

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let textNode = walker.nextNode();
  while (textNode) {
    const translated = translateText(textNode.nodeValue);
    if (translated !== textNode.nodeValue) textNode.nodeValue = translated;
    textNode = walker.nextNode();
  }

  document.querySelectorAll("[placeholder], [aria-label], [title]").forEach((element) => {
    for (const attribute of ["placeholder", "aria-label", "title"]) {
      if (element.hasAttribute(attribute)) {
        const value = element.getAttribute(attribute);
        const translated = translateText(value);
        if (translated !== value) element.setAttribute(attribute, translated);
      }
    }
  });

  countryMarkers.forEach((marker, name) => {
    marker.options.title = translateText(`Explore ${name}`);
    marker.getTooltip()?.setContent(`${countries.find((country) => country.name === name)?.flag ?? ""} ${translateText(name)}`);
  });
}

languageSelect.value = currentLanguage;
languageSelect.addEventListener("change", () => {
  currentLanguage = languageSelect.value === "hi" ? "hi" : "en";
  localStorage.setItem("atlas-language", currentLanguage);
  applyLanguage();
  if (activeWorldBook && extinctionBook.open) renderWorldBook(activeWorldBook);
  populateCompareSelect(compareA, compareSearchA);
  populateCompareSelect(compareB, compareSearchB);
  renderComparison();
  renderQuiz();
  updateWorldTime();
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
const englishRegionNames = new Intl.DisplayNames(["en"], { type: "region" });
const hindiRegionNames = new Intl.DisplayNames(["hi"], { type: "region" });
for (let first = 65; first <= 90; first += 1) {
  for (let second = 65; second <= 90; second += 1) {
    const code = String.fromCharCode(first, second);
    const englishName = englishRegionNames.of(code);
    if (allCountryNames.includes(englishName) && !hindiTranslations[englishName]) {
      hindiTranslations[englishName] = hindiRegionNames.of(code);
      if (!reverseHindiTranslations.has(hindiTranslations[englishName])) {
        reverseHindiTranslations.set(hindiTranslations[englishName], englishName);
      }
    }
  }
}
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
  const knownCountries = countries.filter((country) => country.capital !== "—" && country.currency !== "—");
  const questions = [];
  const makeQuestion = (answer, clue, answerPool) => {
    const distractors = shuffleArray([...new Set(answerPool)].filter((option) => option !== answer)).slice(0, 3);
    if (distractors.length === 3) {
      questions.push({ answer, clue, options: shuffleArray([answer, ...distractors]) });
    }
  };
  const capitals = knownCountries.map((country) => country.capital);
  const continents = knownCountries.map((country) => country.continent);
  const currencies = knownCountries.map((country) => country.currency);

  knownCountries.forEach((country) => {
    const countryOptions = knownCountries.map((option) => option.name);
    makeQuestion(country.name, `This country is in ${country.continent}. Its capital city is ${country.capital}.`, countryOptions);
    makeQuestion(country.capital, `What is the capital of ${country.name}?`, capitals);
    makeQuestion(country.continent, `Which continent is ${country.name} in?`, continents);
    makeQuestion(country.currency, `Which currency is used in ${country.name}?`, currencies);
  });

  return shuffleArray(questions);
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
  ["↑", "Highest point", "Mount Everest", "8,849 m · Himalayas", [
    { en: "Earth's highest summit above sea level.", hi: "समुद्र तल से पृथ्वी की सबसे ऊँची चोटी।" },
    { en: "It stands in the Himalayas on the Nepal–China border.", hi: "यह नेपाल–चीन सीमा पर हिमालय में स्थित है।" },
    { en: "Its official height is rounded to 8,849 metres.", hi: "इसकी आधिकारिक ऊँचाई को 8,849 मीटर तक पूर्णांकित किया जाता है।" },
    { en: "The mountain continues to rise as tectonic plates push together.", hi: "टेक्टोनिक प्लेटों के टकराने से यह पर्वत धीरे-धीरे ऊपर उठ रहा है।" },
    { en: "Snow, ice and weather can cause small changes in measurements.", hi: "बर्फ़, हिम और मौसम के कारण माप में थोड़ा अंतर हो सकता है।" },
  ]],
  ["↗", "Longest river", "Nile", "6,650 km · Africa", [
    { en: "The Nile is traditionally listed as the world's longest river.", hi: "नील नदी को परंपरागत रूप से दुनिया की सबसे लंबी नदी माना जाता है।" },
    { en: "Its commonly cited length is about 6,650 kilometres.", hi: "इसकी आम तौर पर बताई जाने वाली लंबाई लगभग 6,650 किलोमीटर है।" },
    { en: "The White Nile and Blue Nile meet at Khartoum in Sudan.", hi: "सूडान के खार्तूम में श्वेत नील और नीली नील मिलती हैं।" },
    { en: "It flows north through northeastern Africa toward Egypt.", hi: "यह उत्तर-पूर्वी अफ्रीका से होकर मिस्र की ओर उत्तर बहती है।" },
    { en: "It empties into the Mediterranean Sea; exact river lengths vary by method.", hi: "यह भूमध्य सागर में मिलती है; मापने के तरीकों से लंबाई के आँकड़े बदल सकते हैं।" },
  ]],
  ["◆", "Largest country", "Russia", "17.1M km² · Europe / Asia", [
    { en: "Russia is the world's largest country by total area.", hi: "कुल क्षेत्रफल के अनुसार रूस दुनिया का सबसे बड़ा देश है।" },
    { en: "It covers about 17.1 million square kilometres.", hi: "इसका क्षेत्रफल लगभग 1.71 करोड़ वर्ग किलोमीटर है।" },
    { en: "Its territory stretches across Europe and northern Asia.", hi: "इसका भूभाग यूरोप और उत्तरी एशिया में फैला है।" },
    { en: "The Ural Mountains are often used as the boundary between these regions.", hi: "यूराल पर्वत को अक्सर इन दोनों क्षेत्रों की सीमा माना जाता है।" },
    { en: "Russia spans 11 time zones from west to east.", hi: "रूस का विस्तार पश्चिम से पूर्व तक 11 समय क्षेत्रों में है।" },
  ]],
  ["·", "Smallest country", "Vatican City", "0.49 km² · Europe", [
    { en: "Vatican City is the world's smallest sovereign state by area.", hi: "क्षेत्रफल के अनुसार वेटिकन सिटी दुनिया का सबसे छोटा संप्रभु राज्य है।" },
    { en: "It covers about 0.49 square kilometres.", hi: "इसका क्षेत्रफल लगभग 0.49 वर्ग किलोमीटर है।" },
    { en: "The independent city-state is surrounded by the city of Rome, Italy.", hi: "यह स्वतंत्र नगर-राज्य इटली के रोम शहर से घिरा है।" },
    { en: "It is the headquarters of the Roman Catholic Church.", hi: "यह रोमन कैथोलिक चर्च का मुख्यालय है।" },
    { en: "Its small territory includes St Peter's Basilica and the Vatican Museums.", hi: "इसके छोटे भूभाग में सेंट पीटर बेसिलिका और वेटिकन संग्रहालय शामिल हैं।" },
  ]],
  ["↓", "Deepest place", "Challenger Deep", "10,935 m · Pacific Ocean", [
    { en: "Challenger Deep is the deepest known point in Earth's oceans.", hi: "चैलेंजर डीप पृथ्वी के महासागरों का सबसे गहरा ज्ञात स्थान है।" },
    { en: "It lies in the Mariana Trench in the western Pacific Ocean.", hi: "यह पश्चिमी प्रशांत महासागर की मारियाना गर्त में स्थित है।" },
    { en: "Its depth is often reported at roughly 10,935 metres.", hi: "इसकी गहराई अक्सर लगभग 10,935 मीटर बताई जाती है।" },
    { en: "Survey methods produce slightly different depth measurements.", hi: "सर्वेक्षण के तरीकों से इसकी गहराई के माप में थोड़ा अंतर आता है।" },
    { en: "The water pressure there is more than a thousand times surface pressure.", hi: "वहाँ पानी का दबाव सतह के दबाव से एक हज़ार गुना से भी अधिक है।" },
  ]],
];
const riverImageDetails = new Map([
  ["Nile", { imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Nile_R02.jpg/1280px-Nile_R02.jpg" }],
  ["Amazon", { imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Amazon_River_-_2018.jpg/1280px-Amazon_River_-_2018.jpg" }],
  ["Yangtze", { imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Qutang_Gorge_on_Changjiang.jpg/1280px-Qutang_Gorge_on_Changjiang.jpg" }],
  ["Mississippi–Missouri", { imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Meandering_Mississippi_%285182095595%29.jpg/1280px-Meandering_Mississippi_%285182095595%29.jpg" }],
  ["Yenisei–Angara", { imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Krasnoyarsk%2C_View_of_Yenisey_River%2C_Russia.jpg/1280px-Krasnoyarsk%2C_View_of_Yenisey_River%2C_Russia.jpg" }],
  ["Yellow River", { imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Yellow_River_-_panoramio.jpg/1280px-Yellow_River_-_panoramio.jpg" }],
  ["Ob–Irtysh", { imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/March_evening._The_sun_fell_across_the_Ob_river.jpg/1280px-March_evening._The_sun_fell_across_the_Ob_river.jpg" }],
  ["Paraná", { imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Autumn_along_the_Paran%C3%A1_River_%28MODIS_2021-05-06%29.jpg/1280px-Autumn_along_the_Paran%C3%A1_River_%28MODIS_2021-05-06%29.jpg" }],
  ["Congo", { imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Aerial_view_of_the_Congo_River_near_Kisangani.jpg/1280px-Aerial_view_of_the_Congo_River_near_Kisangani.jpg" }],
  ["Amur–Argun", { imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Amur_River.JPG/1280px-Amur_River.JPG" }],
]);
const worldBookEntries = new Map();
mountains.forEach((item, index) => {
  worldBookEntries.set(`mountain:${item[0]}`, {
    title: item[0], category: "Elevation", kind: "mountain", location: item[1],
    value: item[2], rank: `${String(index + 1).padStart(2, "0")} / 10`, imageTitle: item[0],
  });
});
rivers.forEach((item, index) => {
  const imageDetails = riverImageDetails.get(item[0]);
  worldBookEntries.set(`river:${item[0]}`, {
    title: item[0], category: "Length", kind: "river", location: item[1],
    value: item[2], rank: `${String(index + 1).padStart(2, "0")} / 10`,
    imageUrl: imageDetails.imageUrl,
  });
});
records.forEach((item) => {
  const [value, location = ""] = item[3].split(" · ");
  worldBookEntries.set(`record:${item[2]}`, {
    title: item[2], category: item[1], kind: "record", location,
    value, rank: "World record", imageTitle: item[2], details: item[4],
  });
});

function renderWorldBook(entry) {
  activeWorldBook = entry;
  const requestId = ++worldBookImageRequest;
  const isHindi = currentLanguage === "hi";
  const location = translateText(entry.location);
  const title = translateText(entry.title);
  const value = translateText(entry.value);
  const category = translateText(entry.category);
  const rank = translateText(entry.rank);
  const fallbackImage = entry.kind === "river"
    ? "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1400&q=85"
    : "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=85";

  bookImage.src = entry.imageUrl ?? fallbackImage;
  bookImage.alt = title;
  bookTitle.textContent = title;
  bookScientific.textContent = `${category} · ${translateText(entry.kind === "mountain" ? "Mountain" : entry.kind === "river" ? "River" : "World record")}`;
  bookLabel.textContent = translateText("Atlas field notes");
  bookRecordLabel.textContent = category;
  bookRecord.textContent = value;
  bookLocationLabel.textContent = translateText("Location");
  bookLocation.textContent = location || "—";
  bookCauseLabel.textContent = translateText(entry.kind === "record" ? "Record type" : "Rank");
  bookCause.textContent = entry.kind === "record" ? category : rank;
  bookDetails.hidden = entry.kind !== "record";
  bookDetails.replaceChildren();

  if (entry.kind === "mountain") {
    bookStory.textContent = isHindi
      ? `यह शिखर ${location} में स्थित है और समुद्र तल से इसकी ऊँचाई ${value} है। यह दुनिया के दस सबसे ऊँचे पर्वतों में शामिल है।`
      : `Rising ${value} above sea level, ${entry.title} stands in ${entry.location}. It is one of the ten highest mountains on Earth.`;
  } else if (entry.kind === "river") {
    const riverName = title.endsWith(" नदी") ? title : `${title} नदी`;
    bookStory.textContent = isHindi
      ? `${riverName} ${location} से होकर बहती है। इसकी लंबाई ${value} दर्ज की गई है और यह दुनिया की सबसे लंबी नदियों में से एक है।`
      : `Flowing through ${entry.location}, the ${entry.title} is one of the longest rivers on Earth, with a recorded length of ${entry.value}.`;
  } else {
    entry.details.forEach((detail) => {
      const line = document.createElement("li");
      line.textContent = isHindi ? detail.hi : detail.en;
      bookDetails.append(line);
    });
    const recordDescriptions = {
      "Highest point": "पृथ्वी का सबसे ऊँचा पर्वत शिखर",
      "Longest river": "पृथ्वी की सबसे लंबी नदी",
      "Largest country": "क्षेत्रफल के अनुसार दुनिया का सबसे बड़ा देश",
      "Smallest country": "क्षेत्रफल के अनुसार दुनिया का सबसे छोटा देश",
      "Deepest place": "समुद्र का सबसे गहरा ज्ञात स्थान",
    };
    bookStory.textContent = isHindi
      ? `${title} ${recordDescriptions[entry.category]} है। यह ${location} में स्थित है और इसका दर्ज माप ${value} है।`
      : `${entry.title} holds a world record for ${entry.category.toLowerCase()}. Located in ${entry.location}, it measures ${entry.value}.`;
  }

  extinctionBook.showModal();

  if (entry.imageUrl) return;

  fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(entry.imageTitle)}`)
    .then((response) => {
      if (!response.ok) throw new Error(`Wikipedia image lookup failed: ${response.status}`);
      return response.json();
    })
    .then((page) => {
      if (requestId !== worldBookImageRequest) return;
      const imageUrl = page.thumbnail?.source;
      if (imageUrl) bookImage.src = imageUrl;
    })
    .catch((error) => {
      if (requestId !== worldBookImageRequest) return;
      console.warn(`Using the fallback field-book image for ${entry.title}.`, error);
    });
}

function openWorldBook(key) {
  const entry = worldBookEntries.get(key);
  if (!entry) return;
  renderWorldBook(entry);
}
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
  countrySearch.value = translateText(country.name);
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
function renderRankList(items, target, symbol, kind) {
  document.querySelector(target).innerHTML = items.map((item, index) => `<button class="rank-row" type="button" data-world-book="${kind}:${item[0]}" aria-label="Open field book: ${item[0]}"><span class="rank-number">${String(index + 1).padStart(2, "0")}</span><span>${symbol}</span><span><strong>${item[0]}</strong><small>${item[1]}</small></span><span class="rank-value">${item[2]}</span><span class="rank-open" aria-hidden="true">↗</span></button>`).join("");
}
renderRankList(mountains, "#mountain-list", "▲", "mountain");
renderRankList(rivers, "#river-list", "≈", "river");
document.querySelector(".geo-cards").addEventListener("click", (event) => {
  const row = event.target.closest("[data-world-book]");
  if (row) openWorldBook(row.dataset.worldBook);
});
function renderCountrySearchResults() {
  const term = countrySearch.value.trim().toLowerCase();
  if (!term) {
    countrySearchResults.innerHTML = "";
    countrySearchResults.hidden = true;
    highlightMapCountries(countries);
    return;
  }
  const matches = searchableCountries.filter((country) => matchesLanguageQuery(term, country.name)).slice(0, 10);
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

document.querySelector("#record-grid").innerHTML = records.map((record) => `<button class="record-card" type="button" data-world-book="record:${record[2]}" aria-label="Open field book: ${record[2]}"><div class="record-icon">${record[0]}</div><h3>${translateText(record[1])}</h3><strong>${translateText(record[2])}</strong><small>${translateText(record[3])}</small><span class="book-card-hint">Open field book <span aria-hidden="true">↗</span></span></button>`).join("");
document.querySelector("#record-grid").addEventListener("click", (event) => {
  const card = event.target.closest("[data-world-book]");
  if (card) openWorldBook(card.dataset.worldBook);
});

const compareA = document.querySelector("#compare-a");
const compareB = document.querySelector("#compare-b");
const compareSearchA = document.querySelector("#compare-search-a");
const compareSearchB = document.querySelector("#compare-search-b");
function populateCompareSelect(select, searchInput) {
  const currentValue = select.value;
  const term = searchInput.value.trim().toLowerCase();
  const matches = searchableCountries.filter((country) => matchesLanguageQuery(term, country.name, country.capital, country.continent));
  select.innerHTML = matches.map((country) => `<option value="${country.name}">${country.flag} ${translateText(country.name)}</option>`).join("");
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
  clue.textContent = translateText(question.clue);
  feedback.textContent = "";
  feedback.className = "quiz-feedback";
  nextButton.hidden = true;
  options.innerHTML = question.options.map((option) => `<button class="quiz-option" type="button" data-answer="${option}">${translateText(option)}</button>`).join("");
}
document.querySelector("#quiz-options").addEventListener("click", (event) => {
  const option = event.target.closest("[data-answer]");
  if (!option) return;
  const question = filteredQuizQuestions[quizIndex];
  document.querySelectorAll(".quiz-option").forEach((button) => { button.disabled = true; if (button.dataset.answer === question.answer) button.classList.add("is-correct"); });
  if (option.dataset.answer === question.answer) { quizScore += 1; document.querySelector("#quiz-feedback").textContent = translateText("Correct. Your compass is working."); } else { option.classList.add("is-wrong"); document.querySelector("#quiz-feedback").textContent = translateText(`Not quite — it was ${question.answer}.`); document.querySelector("#quiz-feedback").classList.add("is-wrong"); }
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

  applyLanguage();
  const languageObserver = new MutationObserver((mutations) => {
    const clockSelectors = "#local-time, #utc-time, #time-zone, #time-zone-offset, #calendar-date, #calendar-day, #local-period, #live-date";
    if (mutations.every((mutation) => mutation.target instanceof Element && mutation.target.matches(clockSelectors))) return;
    applyLanguage();
  });
  languageObserver.observe(document.body, { childList: true, subtree: true, characterData: true });
