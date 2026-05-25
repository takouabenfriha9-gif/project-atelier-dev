// Données et logique de l'application
const SEASON_LABELS = {
  printemps: "Printemps",
  ete: "Été",
  automne: "Automne",
  hiver: "Hiver",
};
const SEASON_ICONS = {
  printemps: "🌸",
  ete: "☀️",
  automne: "🍂",
  hiver: "❄️",
};
const PREF_LABELS = {
  culture: "Culture",
  aventure: "Aventure",
  detente: "Détente",
  gastronomie: "Gastronomie",
  nature: "Nature",
};

const IMG = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;

// Coordonnées approximatives pour positionner les pins sur la carte
const DESTINATIONS = [
  // ---------- Europe ----------
  {
    id: "santorini", name: "Santorin", country: "Grèce",
    image: IMG("photo-1570077188670-e3a8d69ac5ff"),
    bestSeasons: ["printemps", "ete", "automne"],
    tags: ["detente", "gastronomie", "culture"],
    blurb: "Couchers de soleil pastel sur la mer Égée, ruelles blanches et dômes bleus.",
    coords: { x: 55.2, y: 41 },
    program: {
      printemps: ["Jour 1 — Arrivée à Oia, balade au coucher du soleil","Jour 2 — Caldeira en bateau & sources chaudes","Jour 3 — Vignobles d'Assyrtiko et dégustation","Jour 4 — Plage rouge et village d'Akrotiri"],
      ete: ["Jour 1 — Plages noires de Perissa","Jour 2 — Croisière au coucher de soleil","Jour 3 — Spa cycladique & taverne à Pyrgos","Jour 4 — Kayak dans la caldeira"],
      automne: ["Jour 1 — Marchés locaux à Fira","Jour 2 — Randonnée Fira → Oia","Jour 3 — Dégustation de vins volcaniques","Jour 4 — Détente dans un cave-house"],
      hiver: ["Jour 1 — Visite des musées préhistoriques","Jour 2 — Cours de cuisine grecque","Jour 3 — Spa face à la caldeira"],
    },
  },
  {
    id: "lisbon", name: "Lisbonne", country: "Portugal",
    image: IMG("photo-1555881400-74d7acaacd8b"),
    bestSeasons: ["printemps", "ete", "automne"],
    tags: ["culture", "gastronomie", "detente"],
    blurb: "Collines colorées, tramways jaunes et fado au coucher du soleil.",
    coords: { x: 45, y: 40 },
    program: {
      printemps: ["Jour 1 — Alfama & soirée fado","Jour 2 — Belém et pastéis","Jour 3 — Excursion à Sintra","Jour 4 — Tram 28 & LX Factory"],
      ete: ["Jour 1 — Plages de Cascais","Jour 2 — Croisière sur le Tage","Jour 3 — Bairro Alto la nuit","Jour 4 — Surf à Costa da Caparica"],
      automne: ["Jour 1 — Mirador Santa Luzia","Jour 2 — Marché Time Out","Jour 3 — Vins à Setúbal"],
      hiver: ["Jour 1 — Musées Gulbenkian & Azulejo","Jour 2 — Cuisine portugaise et bains thermaux"],
    },
  },

  // ---------- Pays arabes ----------
  {
    id: "dubai", name: "Dubaï", country: "Émirats arabes unis",
    image: IMG("photo-1512453979798-5ea266f8880c"),
    bestSeasons: ["automne", "hiver", "printemps"],
    tags: ["detente", "aventure", "gastronomie"],
    blurb: "Gratte-ciel futuristes, dunes dorées et souks de l'Or.",
    coords: { x: 65, y: 50 },
    program: {
      printemps: ["Jour 1 — Burj Khalifa & Dubai Mall","Jour 2 — Safari et dîner bédouin","Jour 3 — Jumeirah Beach","Jour 4 — Vieux Dubaï et abra"],
      ete: ["Jour 1 — Aquaventure & parcs climatisés","Jour 2 — Brunch à Atlantis"],
      automne: ["Jour 1 — Marina & croisière en dhow","Jour 2 — Désert d'Al Marmoom","Jour 3 — Palm Jumeirah","Jour 4 — Quartier Al Fahidi"],
      hiver: [
        "Jour 1 — Global Village",
        "Jour 2 — Plages à 25°C",
        "Jour 3 — Excursion Abu Dhabi (Sheikh Zayed)",
        "Jour 4 — Sandboarding",
      ],

    },
  },
  {
    id: "petra", name: "Pétra", country: "Jordanie",
    image: IMG("photo-1580834341580-8c17a3a630ca"),
    bestSeasons: ["printemps", "automne"],
    tags: ["culture", "aventure", "nature"],
    blurb: "La cité rose taillée dans la roche, merveille du monde antique.",
    coords: { x: 60, y: 47 },
    program: {
      printemps: ["Jour 1 — Siq & Trésor d'Al-Khazneh","Jour 2 — Monastère Ad-Deir","Jour 3 — Wadi Rum sous les étoiles","Jour 4 — Mer Morte"],
      ete: ["Jour 1 — Pétra de nuit aux bougies","Jour 2 — Aqaba et plongée"],
      automne: ["Jour 1 — Pétra à l'aube","Jour 2 — Petite Pétra & rando","Jour 3 — 4x4 Wadi Rum","Jour 4 — Amman & citadelle"],
      hiver: ["Jour 1 — Pétra sans foule","Jour 2 — Sources thermales de Ma'in"],
    },
  },
  {
    id: "cairo", name: "Le Caire", country: "Égypte",
    image: IMG("https://tse3.mm.bing.net/th/id/OIP.VZ2nZCQEuKZXx7cqQd7RNgHaE7?rs=1&pid=ImgDetMain&o=7&rm=3"),
    bestSeasons: ["automne", "hiver", "printemps"],
    tags: ["culture", "aventure", "gastronomie"],
    blurb: "Pyramides millénaires, Nil éternel et bazars envoûtants.",
    coords: { x: 54, y: 48 },
    program: {
      printemps: ["Jour 1 — Pyramides de Gizeh & Sphinx","Jour 2 — Musée égyptien","Jour 3 — Khan el-Khalili","Jour 4 — Croisière sur le Nil"],
      ete: ["Jour 1 — Visites tôt le matin","Jour 2 — Détente à Alexandrie"],
      automne: ["Jour 1 — Saqqara & Memphis","Jour 2 — Le Caire copte","Jour 3 — Vol vers Louxor","Jour 4 — Temples de Karnak"],
      hiver: ["Jour 1 — Pyramides au climat parfait","Jour 2 — Croisière Nil Louxor → Assouan","Jour 3 — Abou Simbel"],
    },
  },
  {
    id: "marrakech", name: "Marrakech", country: "Maroc",
    image: IMG("photo-1597212618440-806262de4f6b"),
    bestSeasons: ["printemps", "automne", "hiver"],
    tags: ["culture", "gastronomie", "aventure"],
    blurb: "La ville rouge, ses souks parfumés et l'Atlas en toile de fond.",
    coords: { x: 46, y: 47 },
    program: {
      printemps: ["Jour 1 — Jemaa el-Fna au crépuscule","Jour 2 — Jardin Majorelle & musée YSL","Jour 3 — Vallée de l'Ourika","Jour 4 — Cours de cuisine"],
      ete: ["Jour 1 — Riad avec piscine, hammam","Jour 2 — Excursion en montagne"],
      automne: ["Jour 1 — Médina & palais Bahia","Jour 2 — Trek dans l'Atlas","Jour 3 — Désert d'Agafay","Jour 4 — Souks et tannerie"],
      hiver: ["Jour 1 — Médina ensoleillée 20°C","Jour 2 — Ski à Oukaïmeden","Jour 3 — Hammam et dîner traditionnel"],
    },
  },
  {
    id: "istanbul", name: "Istanbul", country: "Turquie",
    image: IMG("photo-1524231757912-21f4fe3a7200"),
    bestSeasons: ["printemps", "automne"],
    tags: ["culture", "gastronomie", "detente"],
    blurb: "Entre deux continents : minarets, bazars et thé au bord du Bosphore.",
    coords: { x: 53, y: 38 },
    program: {
      printemps: ["Jour 1 — Sainte-Sophie & Mosquée Bleue","Jour 2 — Topkapi & citerne Basilique","Jour 3 — Grand Bazar","Jour 4 — Croisière sur le Bosphore"],
      ete: ["Jour 1 — Îles des Princes","Jour 2 — Hammam de Cağaloğlu","Jour 3 — Karaköy street food"],
      automne: ["Jour 1 — Quartier Balat","Jour 2 — Tour de Galata","Jour 3 — Vol vers la Cappadoce","Jour 4 — Montgolfière à l'aube"],
      hiver: ["Jour 1 — Mosquées sous la neige","Jour 2 — Hammam et thé chaud","Jour 3 — Musée Pera"],
    },
  },
  {
    id: "beirut", name: "Beyrouth", country: "Liban",
    image: IMG("https://tse3.mm.bing.net/th/id/OIP.rCA8qg0qpV2sPB3E3DQ9swHaEc?w=1000&h=600&rs=1&pid=ImgDetMain&o=7&rm=3"),
    bestSeasons: ["printemps", "automne"],
    tags: ["gastronomie", "culture", "detente"],
    blurb: "Le Paris du Moyen-Orient : mezze, méditerranée et nuits effervescentes.",
    coords: { x: 56, y: 45 },
    program: {
      printemps: ["Jour 1 — Corniche et Pigeon Rocks","Jour 2 — Gemmayzeh et dîner libanais","Jour 3 — Excursion à Byblos","Jour 4 — Bekaa et Baalbek"],
      ete: ["Jour 1 — Plages de Batroun","Jour 2 — Vignobles de la Bekaa"],
      automne: ["Jour 1 — Musée National","Jour 2 — Grottes de Jeita","Jour 3 — Cèdres du Liban"],
      hiver: ["Jour 1 — Ski à Mzaar","Jour 2 — Mezze et arak au coin du feu"],
    },
  },

  // ---------- Asie ----------
  {
    id: "kyoto", name: "Kyoto", country: "Japon",
    image: IMG("photo-1545569341-9eb8b30979d9"),
    bestSeasons: ["printemps", "automne"],
    tags: ["culture", "gastronomie", "nature"],
    blurb: "Temples millénaires, cerisiers en fleurs et jardins zen.",
    coords: { x: 84, y: 42 },
    program: {
      printemps: ["Jour 1 — Hanami au parc Maruyama","Jour 2 — Chemin de la Philosophie","Jour 3 — Kiyomizu-dera & Gion","Jour 4 — Arashiyama & forêt de bambous","Jour 5 — Cérémonie du thé à Uji"],
      ete: ["Jour 1 — Festival Gion Matsuri","Jour 2 — Croisière Hozu","Jour 3 — Fushimi Inari à l'aube"],
      automne: ["Jour 1 — Érables à Tofuku-ji","Jour 2 — Kinkaku-ji","Jour 3 — Ryoan-ji","Jour 4 — Excursion à Nara"],
      hiver: ["Jour 1 — Temples enneigés","Jour 2 — Onsen & kaiseki","Jour 3 — Marché Nishiki"],
    },
  },
  {
    id: "seoul", name: "Séoul", country: "Corée du Sud",
    image: IMG("photo-1538485399081-7191377e8241"),
    bestSeasons: ["printemps", "automne"],
    tags: ["culture", "gastronomie", "aventure"],
    blurb: "K-pop, palais royaux et néons qui ne dorment jamais.",
    coords: { x: 83, y: 40 },
    program: {
      printemps: ["Jour 1 — Palais Gyeongbokgung & hanbok","Jour 2 — Cerisiers à Yeouido","Jour 3 — Bukchon & Insadong","Jour 4 — Myeongdong street food"],
      ete: ["Jour 1 — Han River à vélo","Jour 2 — Marché de Dongdaemun","Jour 3 — Île de Nami"],
      automne: ["Jour 1 — Mont Bukhansan","Jour 2 — Gangnam moderne","Jour 3 — DMZ","Jour 4 — Cours de cuisine kimchi"],
      hiver: ["Jour 1 — Patinoire Seoul Plaza","Jour 2 — Jjimjilbang traditionnel","Jour 3 — Ski à Yongpyong"],
    },
  },
  {
    id: "hanoi", name: "Hanoï & Halong", country: "Vietnam",
    image: IMG("photo-1509030450996-dd1a26dda07a"),
    bestSeasons: ["automne", "hiver", "printemps"],
    tags: ["culture", "nature", "gastronomie"],
    blurb: "Vieille ville charmante, pho fumant et baie aux mille îles.",
    coords: { x: 80, y: 53 },
    program: {
      printemps: ["Jour 1 — Vieux quartier de Hanoï","Jour 2 — Lac Hoan Kiem","Jour 3 — Croisière en baie d'Halong","Jour 4 — Kayak dans les grottes"],
      ete: ["Jour 1 — Visites matinales","Jour 2 — Cours de cuisine vietnamienne"],
      automne: ["Jour 1 — Temple de la Littérature","Jour 2 — Train de nuit Sapa","Jour 3 — Rizières en terrasses","Jour 4 — Halong"],
      hiver: ["Jour 1 — Pho et café aux œufs","Jour 2 — Ninh Binh","Jour 3 — Marionnettes sur l'eau"],
    },
  },
  {
    id: "bali", name: "Bali", country: "Indonésie",
    image: IMG("photo-1537996194471-e657df975ab4"),
    bestSeasons: ["printemps", "ete", "automne"],
    tags: ["detente", "nature", "aventure"],
    blurb: "Rizières émeraude, temples hindous et plages de sable doré.",
    coords: { x: 82, y: 64 },
    program: {
      printemps: ["Jour 1 — Ubud, marché et yoga","Jour 2 — Rizières de Tegallalang","Jour 3 — Temple Tirta Empul","Jour 4 — Plage de Nusa Dua"],
      ete: ["Jour 1 — Surf à Canggu","Jour 2 — Snorkeling Nusa Penida","Jour 3 — Mont Batur au lever du soleil","Jour 4 — Spa balinais"],
      automne: ["Jour 1 — Uluwatu & danse Kecak","Jour 2 — Cascades de Sekumpul","Jour 3 — Île de Gili Air"],
      hiver: ["Jour 1 — Retraite yoga","Jour 2 — Spa & temple Tanah Lot"],
    },
  },
  {
    id: "singapore", name: "Singapour", country: "Singapour",
    image: IMG("photo-1565967511849-76a60a516170"),
    bestSeasons: ["printemps", "ete", "automne", "hiver"],
    tags: ["gastronomie", "culture", "detente"],
    blurb: "Cité-jardin futuriste, hawker centers et arbres lumineux.",
    coords: { x: 80, y: 60 },
    program: {
      printemps: ["Jour 1 — Gardens by the Bay & Supertrees","Jour 2 — Marina Bay Sands","Jour 3 — Chinatown & Little India","Jour 4 — Sentosa & Universal"],
      ete: ["Jour 1 — Zoo de nuit","Jour 2 — Sentosa et plages","Jour 3 — Hawker Lau Pa Sat"],
      automne: ["Jour 1 — Jardins botaniques (UNESCO)","Jour 2 — Kampong Glam","Jour 3 — Tiong Bahru cafés"],
      hiver: ["Jour 1 — Christmas on the Bay","Jour 2 — Orchard Road","Jour 3 — Excursion îles indonésiennes"],
    },
  },

  // ---------- Amérique ----------
  {
    id: "banff", name: "Banff", country: "Canada",
    image: IMG("photo-1609825488888-3a766db05542"),
    bestSeasons: ["hiver", "ete"],
    tags: ["aventure", "nature"],
    blurb: "Sommets enneigés et lacs turquoise des Rocheuses canadiennes.",
    coords: { x: 17, y: 35 },
    program: {
      printemps: ["Jour 1 — Lac Louise encore gelé","Jour 2 — Sources thermales de Banff"],
      ete: ["Jour 1 — Canoë sur le lac Moraine","Jour 2 — Plain of Six Glaciers","Jour 3 — Promenade des glaciers","Jour 4 — Observation des grizzlys"],
      automne: ["Jour 1 — Mélèzes dorés à Larch Valley","Jour 2 — Lac Peyto"],
      hiver: ["Jour 1 — Ski à Sunshine Village","Jour 2 — Lac Louise gelé","Jour 3 — Aurores boréales","Jour 4 — Dog-sledding","Jour 5 — Sources thermales sous la neige"],
    },
  },
];

/* Score chaque destination selon saison + préférences */
function rankDestinations(season, prefs) {
  return DESTINATIONS.map((d) => {
    let score = 0;
    if (season && d.bestSeasons.includes(season)) score += 3;
    score += prefs.filter((p) => d.tags.includes(p)).length * 2;
    return { destination: d, score };
  }).sort((a, b) => b.score - a.score);
}
// État global de l'application
const state = {
  destinationId: null,
  season: null,
  prefs: [],
};
//les interaction de la page
/* ---------- 1. Header dynamique au scroll ---------- */
const header = document.getElementById("header");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 40);
}, { passive: true });

/* ---------- 2. Liste des destinations dans le planificateur ---------- */
const destinationList = document.getElementById("destination-list");
function renderDestinationList() {
  destinationList.innerHTML = "";
  DESTINATIONS.forEach((d) => {
    const btn = document.createElement("button");
    btn.className = state.destinationId === d.id ? "active" : "";
    btn.innerHTML = `<span>${d.name}</span><span class="country">${d.country}</span>`;
    btn.addEventListener("click", () => {
      state.destinationId = d.id;
      renderDestinationList();
    });
    destinationList.appendChild(btn);
  });
}
// Bouton de réinitialisation
document.getElementById("reset-destination").addEventListener("click", () => {
  state.destinationId = null;
  renderDestinationList();
});

/* ---------- 3. Saisons ---------- */
const seasonList = document.getElementById("season-list");
function renderSeasons() {
  seasonList.innerHTML = "";
  Object.keys(SEASON_LABELS).forEach((s) => {
    const btn = document.createElement("button");
    btn.className = state.season === s ? "active" : "";
    btn.innerHTML = `<span class="season-icon">${SEASON_ICONS[s]}</span><span>${SEASON_LABELS[s]}</span>`;
    btn.addEventListener("click", () => {
      state.season = s;
      renderSeasons();
      updateGenerateButton();
    });
    seasonList.appendChild(btn);
  });
}

/* ---------- 4. Préférences ---------- */
const prefList = document.getElementById("pref-list");
function renderPrefs() {
  prefList.innerHTML = "";
  Object.keys(PREF_LABELS).forEach((p) => {
    const btn = document.createElement("button");
    btn.className = state.prefs.includes(p) ? "active" : "";
    btn.textContent = PREF_LABELS[p];
    btn.addEventListener("click", () => {
      state.prefs = state.prefs.includes(p)
        ? state.prefs.filter((x) => x !== p)
        : [...state.prefs, p];
      renderPrefs();
    });
    prefList.appendChild(btn);
  });
}

/* ---------- 5. Bouton de génération ---------- */
const generateBtn = document.getElementById("generate-btn");
const generateHint = document.getElementById("generate-hint");
function updateGenerateButton() {
  generateBtn.disabled = !state.season;
  generateHint.classList.toggle("hidden", !!state.season);
}
generateBtn.addEventListener("click", () => {
  if (!state.season) return;
  renderProgram();
  document.getElementById("program").scrollIntoView({ behavior: "smooth" });
});

/* ---------- 6. Programme suggéré ---------- */
function renderProgram() {
  const ranked = rankDestinations(state.season, state.prefs);
  const suggested = ranked[0]?.destination;
  const chosen = state.destinationId
    ? DESTINATIONS.find((d) => d.id === state.destinationId) || suggested
    : suggested;
  if (!chosen || !state.season) return;

  const program = chosen.program[state.season] || [];
  const tagsHtml = chosen.tags.map((t) => `<span>${PREF_LABELS[t]}</span>`).join("");
  const stepsHtml = program
    .map((step, i) => `
      <div class="program-step" style="animation-delay:${i * 0.08}s">
        <span class="num">${i + 1}</span>
        <span>${step}</span>
      </div>`)
    .join("");
// Affiche le programme
  const section = document.getElementById("program");
  section.classList.remove("hidden");
  section.innerHTML = `
    <div class="program-card">
      <div class="program-img">
        <img src="${chosen.image}" alt="${chosen.name}" loading="lazy" />
        <div class="program-img-overlay"></div>
        <div class="program-img-text">
          <div class="label">Votre destination</div>
          <h3>${chosen.name}</h3>
          <div>${chosen.country} · ${SEASON_LABELS[state.season]}</div>
        </div>
      </div>
      <div class="program-body">
        <div class="muted small">🧭 Programme suggéré</div>
        <h3>Votre itinéraire</h3>
        <p class="muted small mt">${chosen.blurb}</p>
        <div class="program-steps">${stepsHtml}</div>
        <div class="program-tags">${tagsHtml}</div>
      </div>
    </div>
  `;
  // Animation d'apparition (prompt)
  setTimeout(() => alert("✈️ Bon Voyage !"), 300);
}

/* ---------- 7. Carte interactive ---------- */
function renderMap() {
  const canvas = document.getElementById("map-canvas");
  canvas.innerHTML = "";
  DESTINATIONS.forEach((d) => {
    const pin = document.createElement("button");
    pin.className = "map-pin";
    pin.style.left = d.coords.x + "%";
    pin.style.top = d.coords.y + "%";
    pin.setAttribute("aria-label", d.name);
    pin.innerHTML = `
      <span class="ping"></span>
      <span class="dot"></span>
      <span class="tooltip">📍 ${d.name}, ${d.country}</span>
    `;
    pin.addEventListener("click", () => {
      state.destinationId = d.id;
      renderDestinationList();
      document.getElementById("planner").scrollIntoView({ behavior: "smooth" });
    });
    canvas.appendChild(pin);
  });
}

/* ---------- 8. Grille des destinations ---------- */
function renderGrid() {
  const grid = document.getElementById("destinations-grid");
  grid.innerHTML = "";
  DESTINATIONS.forEach((d, i) => {
    const seasons = d.bestSeasons
      .map((s) => `<span title="${SEASON_LABELS[s]}">${SEASON_ICONS[s]}</span>`)
      .join("");
    const card = document.createElement("article");
    card.className = "dest-card";
    card.style.animationDelay = (i * 0.05) + "s";
    card.innerHTML = `
      <div class="dest-img">
        <img src="${d.image}" alt="${d.name}, ${d.country}" loading="lazy" />
        <div class="dest-seasons">${seasons}</div>
      </div>
      <div class="dest-body">
        <div class="country">${d.country}</div>
        <h3>${d.name}</h3>
        <p>${d.blurb}</p>
      </div>
    `;
    // Clic sur la carte pour sélectionner la destination et scroll vers le planificateur
    card.addEventListener("click", () => {
      state.destinationId = d.id;
      renderDestinationList();
      document.getElementById("planner").scrollIntoView({ behavior: "smooth" });
    });
    grid.appendChild(card);
  });
}

/* ---------- 9. Initialisation ---------- */
renderDestinationList();
renderSeasons();
renderPrefs();
renderMap();
renderGrid();
updateGenerateButton();