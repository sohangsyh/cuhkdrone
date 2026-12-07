/* ---------- NAV ---------- */
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
links.addEventListener("click", (e) => {
  if (e.target.tagName === "A") links.classList.remove("open");
});

/* ---------- DRONES ---------- */
const droneData = [
  { name: "Sparrow 麻雀", tag: "Starter", color: "#3dffa2", art: "🛸", desc: "Light and forgiving. Perfect for your first flight around the estate.", stats: { Speed: 50, Handling: 85, Battery: 70 } },
  { name: "Red Minibus 紅Van", tag: "Speed", color: "#ff3d8b", art: "🚁", desc: "Inspired by HK's legendary minibuses. Fast, loud and slightly reckless.", stats: { Speed: 95, Handling: 50, Battery: 55 } },
  { name: "Dim Sum Carrier 點心", tag: "Delivery", color: "#ffb547", art: "📦", desc: "Big cargo bay and steady flight. Keeps your har gow intact.", stats: { Speed: 55, Handling: 65, Battery: 90 } },
  { name: "Neon Dragon 霓虹龍", tag: "Racing", color: "#00e5ff", art: "🐉", desc: "Top-tier racing drone with a glowing LED trail.", stats: { Speed: 90, Handling: 80, Battery: 60 } },
  { name: "Typhoon 颱風", tag: "Stability", color: "#9b8cff", art: "🌀", desc: "Built for windy rooftops. Barely flinches in Signal No. 8 weather events.", stats: { Speed: 65, Handling: 70, Battery: 80 } },
  { name: "Pineapple Bun 菠蘿包", tag: "Cosmetic", color: "#ffd27a", art: "🍍", desc: "Same stats as Sparrow, much more delicious looking.", stats: { Speed: 50, Handling: 85, Battery: 70 } },
];

const droneList = document.getElementById("drone-list");
if (droneList) droneList.innerHTML = droneData.map((d) => `
  <article class="drone reveal">
    <div class="drone-top">
      <span class="drone-art" style="color:${d.color}">${d.art}</span>
      <span class="tag" style="color:${d.color}">${d.tag}</span>
    </div>
    <h3>${d.name}</h3>
    <p class="desc">${d.desc}</p>
    ${Object.entries(d.stats).map(([k, v]) => `
      <div class="stat"><span>${k}</span><div class="bar"><i data-w="${v}"></i></div></div>`).join("")}
  </article>`).join("");

/* ---------- REVEAL ON SCROLL ---------- */
document.querySelectorAll(".card, .mode, details, .map-stats").forEach((el) => el.classList.add("reveal"));
const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    e.target.classList.add("in");
    e.target.querySelectorAll(".bar i").forEach((b) => (b.style.width = b.dataset.w + "%"));
    io.unobserve(e.target);
  }
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
