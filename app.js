const cities = [
  {
    name: "Prishtina",
    region: "Kryeqyteti i Kosovës",
      image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/17/6a/bf/2a/pristina-national-library.jpg?w=1200&h=1200&s=1",
    desc: "Prishtina është qendra administrative, kulturore dhe universitare e Kosovës, e njohur për monumentin NEWBORN, Bibliotekën Kombëtare dhe jetën dinamike."
  },
  {
    name: "Prizren",
    region: " Kulturor",
    image: "https://www.touristsecrets.com/wp-content/uploads/2023/09/6-reasons-to-visit-kosovo-a-top-backpacker-destination-1695212954.jpg",
    desc: "I shtrirë rrëzë maleve të Sharrit përgjatë Lumbardhit, Prizreni shquhet për Kalanë historike, Urën e Gurit, Shadërvanin dhe festivalin DokuFest."
  },
  {
    name: "Peja",
    region: " Çarshia e Vjetër",
    image: "https://davidsbeenhere.com/wp-content/uploads/2021/04/top-10-things-to-see-and-do-in-peja-kosovo-davidsbeenhere-10-980x552.jpeg",
    desc: "Peja ofron pamje spektakolare malore në Grykën e Rugovës, shtigje ecjeje, burimin e Drinit të Bardhë dhe trashëgimi të pasur kulturore."
  },
  {
    name: "Gjakova",
    region: "Lumi Krena",
    image: "https://tse2.mm.bing.net/th/id/OIP.flS9k7jbsOPY7EP5-lRELwHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    desc: "E famshme për Çarshinë e Madhe më të vjetër në Ballkan, urat e gurta të shekullit XVIII dhe mikpritjen e ngrohtë tradicionale."
  },
  {
    name: "Gjilan",
    region: "Anamorava",
    image: "https://media.istockphoto.com/id/1242345878/photo/a-lake-in-bor-serbia.jpg?s=612x612&w=0&k=20&c=M8MuHizCjyhN2hvNfdTLSD58TnfPyWkEyHfc5lWYwQc=",
    desc: "Qendra kryesore e rajonit të Anamoravës, e njohur për ngjarjet kulturore, teatrin e qytetit dhe natyrën e qetë përreth."
  },
  {
    name: "Ferizaj",
    region: "Kryqëzimi i Rrugëve",
    image: "https://d3fphkxyf5o5bm.cloudfront.net/image-resize/format=webp,w=1200/1abTdDbfQOKDVM93cs8F3L51ET55YYdFqX82SYFn",
    desc: "Ferizaj është qyteti i energjisë, kulturës dhe i një fenomeni të rrallë natyror në botë: bifurkacionit të lumit Nerodime."
  },
  {
    name: "Mitrovica",
    region: "Qyteti buzë Ibrit",
    image: "https://tse3.mm.bing.net/th/id/OIP.RkkeA3ZIse5wLzzhzGfG2wHaHL?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    desc: "Qytet me histori të pasur minerare, kulturë muzikore të njohur dhe liqenin artificial të Mitrovicës."
  }
];

const mainAttractions = [


  {
    name: "Ujëvarat e Mirushës",
    location: "Klinë / Malishevë",
    image: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/b119f1d4-986d-4d5f-b00f-e9dd6bb6cf83/dekki09-8cf0365b-1420-4c89-bee1-9e43576dd7f8.jpg/v1/fill/w_1098,h_728,q_70,strp/trevi_0004_by_silvioverderosa_dekki09-pre.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9ODQ4IiwicGF0aCI6IlwvZlwvYjExOWYxZDQtOTg2ZC00ZDVmLWIwMGYtZTlkZDZiYjZjZjgzXC9kZWtraTA5LThjZjAzNjViLTE0MjAtNGM4OS1iZWUxLTllNDM1NzZkZDdmOC5qcGciLCJ3aWR0aCI6Ijw9MTI4MCJ9XV0sImF1ZCI6WyJ1cm46c2VydmljZTppbWFnZS5vcGVyYXRpb25zIl19.vocHMH4V6DnF9ulIiRfzdcuM9VdJIa5RRqkQv5iR98A",
    desc: "Një kanion mahnitës me 16 liqene dhe 12 ujëvara të lidhura mes vete, ideal për eksplorim në natyrë dhe fotografi."
  },
  {
    name: "Liqeni i Batllavës",
    location: "Podujevë",
    image: "https://sinjali.com/wp-content/uploads/2020/05/96343486_3204264769636785_7186257606569099264_n.jpg",
    desc: "Destinacion i preferuar veror i rrethuar me pyje të gjelbra, perfekt për shëtitje me varkë, not dhe relaks fundjave."
  },
  {
    name: "Kalaja e Prizrenit",
    location: "Prizren",
    image: "https://admin.albanianpost.com/wp-content/uploads/2025/07/kalaja-e-prizrenit.jpg",
    desc: "Monumenti më ikonik i Prizrenit që ofron pamje panoramike 360 gradë mbi qytetin e vjetër dhe malet e Sharrit."
  }

];

const extraAttractions = [
  {
    name: "Shpella Kusarit",
    location: "Gjakove",
    image: "https://vizitoshqip.com/fileadmin/_processed_/f/c/csm_Shpella-e-Kusarit3_a69f7b9cc6.jpg",
    desc: "Shpella e Kusarëve është një atraksion i bukur natyror dhe historik në Gjakovë, i njohur për shkëmbinjtë e saj të lartë dhe historinë e lashtë."
  },
  {
    name: "Gryka e Rugovës",
    location: "Pejë",
    image: "https://wherewestayed.com/wp-content/uploads/2022/04/Explore-The-Caves-At-Rugova-Canyon.jpg",
    desc: "Një nga kanionet më të thella dhe më piktoreske në Evropë, me shkëmbinj madhështorë, zip-line dhe shtigje alpinizmi."
  },
  {
    name: "Qendra e Skijimit Brezovicë",
    location: "Shtërpcë",
    image: "https://www.scimarche.it/wp-content/uploads/2017/01/brezovica-kosovo.jpg",
    desc: "Destinacioni kryesor dimëror në malet e Sharrit për skijim dhe pushime malore gjatë gjithë vitit."
  },
  {
    name: "Shpella e Gadimes",
    location: "Lipjan",
    image: "https://tse4.mm.bing.net/th/id/OIP.Dvok6bYiJjvnEcHJB86DswHaFj?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    desc: "Shpella e Gadimes është një monument i rrallë natyror në Lipjan, e njohur në gjithë botën për kristalet e saj të mrekullueshme të mermerit."
  },
  {
    name: "Parku i Gërmisë",
    location: "Prishtinë",
    image: "https://i.pinimg.com/1200x/11/c7/3e/11c73e1ad2afe85d55730c66653e814f.jpg",
    desc: "Mushkëria e gjelbër e kryeqytetit me shtigje vrapimi, pyje ahu dhe hapësira rekreative."
  }
];

let showAllAttractions = false;
let currentSlide = 0;



function createPlaceCard(item, badgeText) {
  const card = document.createElement("article");
  card.className = "place-card";
  card.innerHTML = `
    <div class="place-card-img-wrap">
      <img src="${item.image}" alt="${item.name}" />
    </div>
    <h3 class="place-card-title">${item.name}</h3>
  `;
  card.addEventListener("click", () => {
    openDetailModal(item.name, badgeText, item.image, item.desc);
  });
  return card;
}

function renderCities() {
  const row1 = document.getElementById("cities-row-1");
  const row2 = document.getElementById("cities-row-2");
  if (!row1 || !row2) return;

  row1.innerHTML = "";
  row2.innerHTML = "";

  cities.slice(0, 4).forEach((city) => row1.appendChild(createPlaceCard(city, city.region)));
  cities.slice(4).forEach((city) => row2.appendChild(createPlaceCard(city, city.region)));
}

function renderAttractions() {
  const grid = document.getElementById("attractions-grid");
  if (!grid) return;

  grid.innerHTML = "";
  const list = showAllAttractions ? [...mainAttractions, ...extraAttractions] : mainAttractions;
  list.forEach((item) => grid.appendChild(createPlaceCard(item, item.location)));
}

function initAttractionsToggle() {
  const btn = document.getElementById("toggle-more-attractions");
  if (!btn) return;

  btn.addEventListener("click", () => {
    showAllAttractions = !showAllAttractions;
    document.getElementById("more-attractions-label").textContent = showAllAttractions
      ? "Shfaq më pak"
      : "Më shumë atraksione";
    document.getElementById("more-attractions-icon").className = showAllAttractions
      ? "fa-solid fa-arrow-up"
      : "fa-solid fa-arrow-right";
    renderAttractions();
  });
}



function initSlider() {
  const track = document.getElementById("slider-track");
  const dotsContainer = document.getElementById("slider-dots");
  const prevBtn = document.getElementById("slider-prev");
  const nextBtn = document.getElementById("slider-next");

  if (!track || !dotsContainer || !prevBtn || !nextBtn) return;

  const slides = track.querySelectorAll(".slide-item");
  const total = slides.length;
  if (!total) return;

  dotsContainer.innerHTML = "";
  slides.forEach((_, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = idx === 0 ? "slider-dot active" : "slider-dot";
    dot.setAttribute("aria-label", `Slajdi ${idx + 1}`);
    dot.addEventListener("click", () => goToSlide(idx));
    dotsContainer.appendChild(dot);
  });

  function goToSlide(index) {
    currentSlide = (index + total) % total;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    dotsContainer.querySelectorAll(".slider-dot").forEach((dot, idx) => {
      dot.classList.toggle("active", idx === currentSlide);
    });
  }

  prevBtn.addEventListener("click", () => goToSlide(currentSlide - 1));
  nextBtn.addEventListener("click", () => goToSlide(currentSlide + 1));

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") goToSlide(currentSlide - 1);
    if (e.key === "ArrowRight") goToSlide(currentSlide + 1);
  });
}


function initMobileMenu() {
  const btn = document.getElementById("mobile-menu-btn");
  const nav = document.querySelector(".main-nav");
  if (!btn || !nav) return;

  btn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(isOpen));
  });
}

function initPasswordToggles() {
  document.querySelectorAll(".toggle-pass-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.target;
      const input = document.getElementById(targetId);
      const icon = btn.querySelector("i");
      if (!input) return;

      const isPassword = input.type === "password";
      input.type = isPassword ? "text" : "password";
      if (icon) {
        icon.className = isPassword ? "fa-regular fa-eye-slash" : "fa-regular fa-eye";
      }
    });
  });
}

function initAuthForms() {
  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("login-email").value.trim();
      const pass = document.getElementById("login-password").value;
      if (!email || !pass) {
        showToast("Ju lutem plotësoni emailin dhe fjalëkalimin!");
        return;
      }
      showToast(`U kyçët me sukses si ${email}!`);
      loginForm.reset();
    });
  }

  const registerForm = document.getElementById("register-form");
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("reg-fullname").value.trim();
      const email = document.getElementById("reg-email").value.trim();
      const p1 = document.getElementById("reg-password").value;
      const p2 = document.getElementById("reg-password-confirm").value;
      const terms = document.getElementById("reg-terms").checked;

      if (!name || !email || !p1) {
        showToast("Ju lutem plotësoni të gjitha fushat e detyrueshme!");
        return;
      }
      if (p1 !== p2) {
        showToast("Fjalëkalimet nuk përputhen!");
        return;
      }
      if (!terms) {
        showToast("Duhet të pranoni kushtet e përdorimit!");
        return;
      }
      showToast(`Llogaria për ${name} u krijua me sukses!`);
      registerForm.reset();
    });
  }

  document.querySelectorAll(".social-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const provider = btn.dataset.provider || "rrjet social";
      showToast(`Autentikimi me ${provider} u simulua me sukses!`);
    });
  });
}


function openDetailModal(title, badge, image, desc) {
  const modal = document.getElementById("detail-modal");
  if (!modal) return;
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-badge").textContent = badge;
  document.getElementById("modal-img").src = image;
  document.getElementById("modal-img").alt = title;
  document.getElementById("modal-desc").textContent = desc;
  modal.classList.remove("hidden");
}

function closeDetailModal() {
  const modal = document.getElementById("detail-modal");
  if (modal) modal.classList.add("hidden");
}

function initModalsAndSearch() {
  const detailModal = document.getElementById("detail-modal");
  const detailClose = document.getElementById("detail-close-btn");
  const detailOk = document.getElementById("detail-ok-btn");

  if (detailClose) detailClose.addEventListener("click", closeDetailModal);
  if (detailOk) detailOk.addEventListener("click", closeDetailModal);
  if (detailModal) {
    detailModal.addEventListener("click", (e) => {
      if (e.target === detailModal) closeDetailModal();
    });
  }

  const searchModal = document.getElementById("search-modal");
  const searchOpenBtn = document.getElementById("search-toggle-btn");
  const searchCloseBtn = document.getElementById("search-close-btn");
  const searchInput = document.getElementById("search-input");

  function openSearch() {
    if (!searchModal) return;
    searchModal.classList.remove("hidden");
    if (searchInput) {
      searchInput.value = "";
      searchInput.focus();
    }
    renderSearchResults("");
  }

  function closeSearch() {
    if (!searchModal) return;
    searchModal.classList.add("hidden");
  }

  if (searchOpenBtn) searchOpenBtn.addEventListener("click", openSearch);
  if (searchCloseBtn) searchCloseBtn.addEventListener("click", closeSearch);
  if (searchModal) {
    searchModal.addEventListener("click", (e) => {
      if (e.target === searchModal) closeSearch();
    });
  }
  if (searchInput) {
    searchInput.addEventListener("input", (e) => renderSearchResults(e.target.value));
  }
}

function renderSearchResults(query) {
  const container = document.getElementById("search-results");
  if (!container) return;

  const q = query.trim().toLowerCase();
  const allItems = [
    ...cities.map((c) => ({ ...c, badge: c.region, type: "Qytet" })),
    ...mainAttractions.map((a) => ({ ...a, badge: a.location, type: "Atraksion" })),
    ...extraAttractions.map((a) => ({ ...a, badge: a.location, type: "Atraksion" }))
  ];

  const filtered = q
    ? allItems.filter((item) => item.name.toLowerCase().includes(q) || item.badge.toLowerCase().includes(q))
    : allItems.slice(0, 5);

  if (!filtered.length) {
    container.innerHTML = `<p style="padding:18px;text-align:center;color:#94a3b8;">Nuk u gjet asnjë rezultat.</p>`;
    return;
  }

  container.innerHTML = "";
  filtered.forEach((item) => {
    const row = document.createElement("div");
    row.className = "search-result-item";
    row.innerHTML = `
      <div>
        <div style="font-weight:600;color:#111b36;">${item.name}</div>
        <div style="font-size:0.78rem;color:#64748b;">${item.badge}</div>
      </div>
      <span class="search-result-tag">${item.type}</span>
    `;
    row.addEventListener("click", () => {
      document.getElementById("search-modal").classList.add("hidden");
      openDetailModal(item.name, item.badge, item.image, item.desc);
    });
    container.appendChild(row);
  });
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 3200);
}

document.addEventListener("DOMContentLoaded", () => {
  renderCities();
  renderAttractions();
  initAttractionsToggle();
  initSlider();
  initMobileMenu();
  initPasswordToggles();
  initAuthForms();
  initModalsAndSearch();
});
