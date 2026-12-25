const $ = (s, e = document) => e.querySelector(s),
  $$ = (s, e = document) => [...e.querySelectorAll(s)];
const wa = (n) =>
  `https://wa.me/${SITE.wa}?text=` +
  encodeURIComponent(
    n
      ? `Halo Dapur Siguru, saya mau pesan ${n}. Rasa: ... Jumlah: ...`
      : "Halo Dapur Siguru, saya mau pesan.",
  );
const harga = (p) => p.harga || "Harga: tanya via WhatsApp";
const link = () =>
  $$("[data-wa]").forEach((a) => {
    a.href = wa(a.dataset.wa);
    a.target = "_blank";
    a.rel = "noopener";
  });
$$("[data-products]").forEach(
  (g) =>
    (g.innerHTML = PRODUCTS.map(
      (p) =>
        `<article data-id="${p.id}"><img src="${p.foto}" alt="${p.nama}"><h3>${p.nama}</h3><p>${p.desc}</p><p>${p.rasa.length ? "Rasa: " + p.rasa.join(", ") : "Rasa: tanya via WhatsApp"}</p><p><b>${harga(p)}</b></p><button class="btn ghost" data-detail="${p.id}">Detail</button> <a class="btn" data-wa="${p.nama}">Pesan</a></article>`,
    ).join("")),
);
if ($("#jam")) $("#jam").textContent = SITE.jam;
link();
const dlg = $("#dlg"),
  box = $("div", dlg),
  show = (h) => {
    box.innerHTML = h;
    link();
    dlg.showModal();
  };
document.addEventListener("click", (e) => {
  const d = e.target.closest("[data-detail]"),
    z = e.target.closest("[data-zoom]"),
    f = e.target.closest("[data-f]"),
    a = e.target.closest("a[href$='.html']");
  if (d) {
    const p = PRODUCTS.find((x) => x.id === d.dataset.detail);
    show(
      `<img src="${p.foto}" alt="${p.nama}"><h2>${p.nama}</h2><p>${p.desc}</p><p>${p.rasa.length ? "Rasa: " + p.rasa.join(", ") : "Rasa: tanya via WhatsApp"}</p><p><b>${harga(p)}</b></p><a class="btn" data-wa="${p.nama}">Pesan lewat WhatsApp</a>`,
    );
  }
  if (z) {
    const i = $("img", z);
    show(`<img src="${i.src}" alt="${i.alt}"><p>${i.alt}</p>`);
  }
  if (f) {
    $$("[data-f]").forEach((b) => b.setAttribute("aria-pressed", b === f));
    $$("article").forEach(
      (c) => (c.hidden = f.dataset.f !== "all" && c.dataset.id !== f.dataset.f),
    );
  }
  if (e.target === dlg || e.target.closest(".x")) dlg.close();
  if (a && !e.ctrlKey && !e.metaKey) {
    e.preventDefault();
    document.body.classList.add("out");
    setTimeout(() => (location.href = a.href), 220);
  }
});
const nav_ = (o) => {
  $("header").classList.toggle("open", o);
  $("#menu").setAttribute("aria-expanded", o);
};
$("#menu").onclick = () => nav_(!$("header").classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!e.target.closest("#menu")) nav_(false);
});
addEventListener("keydown", (e) => {
  if (e.key === "Escape") nav_(false);
});
const top_ = $("#top"),
  seal = $(".seal");
top_.onclick = () => scrollTo({ top: 0, behavior: "smooth" });
addEventListener(
  "scroll",
  () => {
    top_.classList.toggle("on", scrollY > 500);
    if (seal) seal.style.translate = `0 ${scrollY * 0.08}px`;
  },
  { passive: true },
);
const io = new IntersectionObserver(
  (es) =>
    es.forEach((x) => {
      if (x.isIntersecting) {
        x.target.classList.add("in");
        io.unobserve(x.target);
      }
    }),
  { threshold: 0.08 },
);
$$("main section:not(.hero)").forEach((s) => {
  s.classList.add("rv");
  io.observe(s);
});
$("#loader").remove();
addEventListener("pageshow", () => document.body.classList.remove("out"));
