// ZOW4S frontend — content is loaded from the Strapi CMS.
const STRAPI_URL = "https://site--zow4s-repository--bpkhvdx9gm69.code.run";
const API = `${STRAPI_URL}/api`;

const $ = (selector) => document.querySelector(selector);
const clean = (value) => value == null ? "" : String(value);
const unwrap = (item) => item?.attributes ? { id: item.id, ...item.attributes } : (item || {});
const mediaUrl = (media) => {
  if (!media) return "";
  const item = Array.isArray(media) ? media[0] : media;
  const candidate = item?.data ? (Array.isArray(item.data) ? item.data[0] : item.data) : item;
  const obj = unwrap(candidate);
  const url = obj?.url || obj?.formats?.large?.url || obj?.formats?.medium?.url || obj?.formats?.thumbnail?.url;
  return url ? (url.startsWith("http") ? url : `${STRAPI_URL}${url}`) : "";
};
const textFrom = (value) => {
  if (!value) return "";
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value.map(textFrom).filter(Boolean).join(" ");
  if (typeof value === "object") {
    if (value.text) return value.text;
    return Object.values(value).map(textFrom).filter(Boolean).join(" ");
  }
  return "";
};
async function getEntries(endpoint) {
  const response = await fetch(`${API}/${endpoint}?populate=*`);
  if (!response.ok) throw new Error(`${endpoint}: ${response.status}`);
  const json = await response.json();
  return (json.data || []).map(unwrap);
}
function showEmpty(element, label) {
  element.innerHTML = `<div class="loading">${label} WILL APPEAR HERE WHEN PUBLISHED<span>.</span></div>`;
}
async function loadAthletes() {
  const grid = $("#athleteGrid");
  try {
    const athletes = await getEntries("athletes");
    if (!athletes.length) return showEmpty(grid, "ATHLETES");
    grid.innerHTML = athletes.map((a, i) => {
      const photo = mediaUrl(a.profilePhoto);
      return `<article class="athlete-card"><div class="athlete-photo">${photo ? `<img src="${photo}" alt="${clean(a.name)}" loading="lazy">` : `<div class="athlete-placeholder">${String(i+1).padStart(2,"0")}</div>`}</div><div class="athlete-info"><div><h3>${clean(a.name || "Athlete")}</h3><p>${clean(a.nickname || a.team || a.country || "ZOW4S TEAM")}</p></div><span class="athlete-number">${String(i+1).padStart(2,"0")}</span></div></article>`;
    }).join("");
  } catch (e) { showEmpty(grid, "ATHLETES"); console.error(e); }
}
async function loadGallery() {
  const grid = $("#galleryGrid");
  try {
    const entries = await getEntries("galleries");
    if (!entries.length) return showEmpty(grid, "GALLERY");
    const cards = [];
    entries.forEach((g) => {
      const media = g.media?.data || g.media || [];
      (Array.isArray(media) ? media : [media]).forEach((m) => {
        const url = mediaUrl(m);
        if (url) cards.push({url, title:g.title || "ZOW4S MOMENT", category:g.category || "TEAM"});
      });
    });
    if (!cards.length) {
      grid.innerHTML = entries.slice(0,6).map(g => `<article class="gallery-card"><span>${clean(g.category || "ZOW4S")}</span><h3>${clean(g.title || "Team moment")}</h3></article>`).join("");
      return;
    }
    grid.innerHTML = cards.slice(0,9).map(g => `<article class="gallery-card"><img src="${g.url}" alt="${g.title}" loading="lazy"><span>${clean(g.category)}</span><h3>${clean(g.title)}</h3></article>`).join("");
  } catch (e) { showEmpty(grid, "GALLERY"); console.error(e); }
}
async function loadNews() {
  const grid = $("#newsGrid");
  try {
    const articles = await getEntries("articles");
    if (!articles.length) return showEmpty(grid, "NEWS");
    grid.innerHTML = articles.slice(0,3).map(a => {
      const date = a.publishDate ? new Date(a.publishDate).toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"}) : "ZOW4S UPDATE";
      const excerpt = textFrom(a.content).slice(0,150);
      return `<article class="news-card"><div class="date">${date} · ${clean(a.category || "NEWS")}</div><h3>${clean(a.title || "Team update")}</h3><p>${clean(excerpt)}${excerpt.length >= 150 ? "…" : ""}</p></article>`;
    }).join("");
  } catch (e) { showEmpty(grid, "NEWS"); console.error(e); }
}
$("#menuToggle").addEventListener("click", () => {
  const nav = $("#mainNav");
  const open = nav.classList.toggle("open");
  $("#menuToggle").setAttribute("aria-expanded", String(open));
});
document.querySelectorAll("#mainNav a").forEach(a => a.addEventListener("click", () => $("#mainNav").classList.remove("open")));
$("#year").textContent = new Date().getFullYear();
loadAthletes();
loadGallery();
loadNews();
