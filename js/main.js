/* ===== Химия8.ru — интерактив сайта ===== */
"use strict";

/* ---------- scroll reveal ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("is-visible");
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

/* ---------- pH-полоска: прогресс чтения страницы ---------- */
const phBar = document.querySelector(".ph-progress");
function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const p = max > 0 ? window.scrollY / max : 0;
  phBar.style.transform = `scaleX(${p})`;
}
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

/* ---------- интерактивная реакция в колбе ---------- */
const reactions = [
  {
    equation: "2Na + 2H₂O → 2NaOH + H₂↑",
    note: "Натрий реагирует с водой бурно — начнём первый урок именно с такого «вау».",
  },
  {
    equation: "2H₂ + O₂ → 2H₂O",
    note: "«Гремучий газ»: два газа превращаются в обычную воду. На уроке считаем, сколько воды получится.",
  },
  {
    equation: "Zn + 2HCl → ZnCl₂ + H₂↑",
    note: "Цинк и соляная кислота — классика школьной лаборатории: шипит, пузырится, доказывает замещение.",
  },
  {
    equation: "2KMnO₄ →(t) K₂MnO₄ + MnO₂ + O₂↑",
    note: "Марганцовка при нагревании отдаёт кислород — так в 8 классе знакомятся с реакциями разложения.",
  },
];
const flask = document.querySelector(".hero-flask");
const eqEl = document.getElementById("equation");
const noteEl = document.getElementById("reactionNote");
const reactBtn = document.getElementById("reactBtn");
let rx = 0;

reactBtn.addEventListener("click", () => {
  flask.classList.remove("reacting");
  void flask.offsetWidth; // restart animation
  flask.classList.add("reacting");
  rx = (rx + 1) % reactions.length;
  eqEl.textContent = reactions[rx].equation;
  noteEl.textContent = reactions[rx].note;
});

/* ---------- мини-таблица Менделеева ---------- */
const ELEMENTS = [
  { s: "H",  n: 1,  cls: "gas",    info: "<b>H — водород</b>. Самый лёгкий элемент во Вселенной; в соединениях с кислородом образует воду." },
  { s: "Li", n: 3,  cls: "alkali", info: "<b>Li — литий</b>. Щелочной металл; из него делают батарейки для телефонов." },
  { s: "Be", n: 4,  cls: "metal",  info: "<b>Be — бериллий</b>. Лёгкий и прочный металл, применялся в авиастроении." },
  { s: "B",  n: 5,  cls: "metal",  info: "<b>B — бор</b>. Входит в буру — средство для стирки и стекло." },
  { s: "C",  n: 6,  cls: "metal",  info: "<b>C — углерод</b>. Основа всего живого; алмаз и графит — один и тот же элемент." },
  { s: "N",  n: 7,  cls: "gas",    info: "<b>N — азот</b>. 78% воздуха вокруг нас; очень «ленив» — не хочет реагировать." },
  { s: "O",  n: 8,  cls: "gas",    info: "<b>O — кислород</b>. Нужен нам для дыхания и почти всем реакциям горения." },
  { s: "F",  n: 9,  cls: "hal",    info: "<b>F — фтор</b>. Самый активный неметалл; он же в зубной пасте (фториды)." },
  { s: "Ne", n: 10, cls: "gas",    info: "<b>Ne — неон</b>. Благородный газ; светится красно-оранжевым в вывесках." },
  { s: "Na", n: 11, cls: "alkali", info: "<b>Na — натрий</b>. Половина поваренной соли NaCl; с водой реагирует со взрывом." },
  { s: "Mg", n: 12, cls: "metal",  info: "<b>Mg — магний</b>. Горит ослепительно-белым светом — так фотографировали в старину." },
  { s: "Al", n: 13, cls: "metal",  info: "<b>Al — алюминий</b>. Лёгкий металл из фольги и банок; покрыт невидимой защитной плёнкой." },
  { s: "Si", n: 14, cls: "metal",  info: "<b>Si — кремний</b>. Основа песка, стекла и всех компьютерных чипов." },
  { s: "P",  n: 15, cls: "metal",  info: "<b>P — фосфор</b>. Бывает белый (светится и опасен) и красный (в спичках)." },
  { s: "S",  n: 16, cls: "metal",  info: "<b>S — сера</b>. Жёлтые кристаллы; при горении — тот самый запах «тухлого яйца» у SO₂." },
  { s: "Cl", n: 17, cls: "hal",    info: "<b>Cl — хлор</b>. Вторая половина поваренной соли; в чистом виде — ядовитый жёлто-зелёный газ." },
  { s: "Ar", n: 18, cls: "gas",    info: "<b>Ar — аргон</b>. «Инертный» газ, которым заполняют лампы, чтобы нить не сгорала." },
  { s: "K",  n: 19, cls: "alkali", info: "<b>K — калий</b>. Нужен нервам и сердцу; металл — ещё активнее натрия." },
  { s: "Ca", n: 20, cls: "metal",  info: "<b>Ca — кальций</b>. Мел, мрамор и наши кости — всё это соединения кальция." },
];
// отступ-«заглушки» под раскладку настоящей таблицы (H над Li в первой группе)
const GRID = { H: 0, Li: 10, Be: 11, B: 12, C: 13, N: 14, O: 15, F: 16, Ne: 17, Na: 20, Mg: 21, Al: 22, Si: 23, P: 24, S: 25, Cl: 26, Ar: 27, K: 30, Ca: 31 };

const ptableGrid = document.getElementById("ptableGrid");
const ptableInfo = document.getElementById("ptableInfo");
ptableGrid.style.gridTemplateColumns = "repeat(10, 1fr)";

ELEMENTS.forEach((el) => {
  const tile = document.createElement("div");
  tile.className = `ptile ptile--${el.cls}`;
  tile.textContent = el.s;
  tile.title = el.s;
  const slots = Object.values(GRID);
  // позиция через grid-column (grid auto placement не сохранит пропуски)
  const col = (GRID[el.s] % 10) + 1;
  const row = Math.floor(GRID[el.s] / 10) + 1;
  tile.style.gridColumn = col;
  tile.style.gridRow = row;
  tile.addEventListener("mouseenter", () => { ptableInfo.innerHTML = el.info; });
  tile.addEventListener("focus", () => { ptableInfo.innerHTML = el.info; });
  tile.tabIndex = 0;
  ptableGrid.appendChild(tile);
});

/* ---------- форма заявки (демо: без бэкенда) ---------- */
const form = document.getElementById("signupForm");
const formStatus = document.getElementById("formStatus");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const contact = form.contact.value.trim();
  const note = form.note.value.trim();
  formStatus.innerHTML = `Спасибо, ${name || "друг"}! (Серверной базы пока нет, данные не отправлены.) Чтобы заявка дошла по-настоящему — нажмите «Написать напрямую в MAX» и вставьте текст заявки в сообщение.`;
  form.reset();
});

/* ---------- кнопка MAX: на телефоне открываем приложение ---------- */
const maxLink = document.getElementById("maxLink");
if (maxLink) {
  maxLink.addEventListener("click", () => {
    const mobile = /android|iphone|ipad|ipod/i.test(navigator.userAgent);
    if (mobile && maxLink.hostname === "web.max.ru") {
      maxLink.hostname = "max.ru"; // универсальная ссылка: откроет приложение
    }
  });
}
