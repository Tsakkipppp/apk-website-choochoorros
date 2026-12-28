const C = window.SITE_CONFIG, $ = s => document.querySelector(s);
const esc = v => String(v ?? "[TODO]").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const rm = n => n == null ? "[TODO]" : (n < 0 ? "-RM" : "RM") + Math.abs(n).toFixed(2);
const list = a => `<ul>${a.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
const card = (title, html) => `<div class="card"><h3>${esc(title)}</h3>${html}</div>`;
const grid = a => `<div class="grid">${a.join("")}</div>`;
const table = (head, rows) => `<div class="scroll"><table><tr>${head.map(h => `<th>${esc(h)}</th>`).join("")}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table></div>`;
const link = l => l.url ? `<a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>` : `<span class="btn">${esc(l.label)} [TODO]</span>`;
const photo = (src, cap) => src
  ? `<button class="frame zoom" data-src="${esc(src)}" data-cap="${esc(cap)}"><img src="${esc(src)}" alt="${esc(cap)}">${esc(cap)}</button>`
  : `<div class="frame"><div class="empty">[TODO] ${esc(cap)}</div></div>`;
const gallery = a => grid(a.map(g => photo(g.src, g.caption)));
function video(u) {
  if (!u) return `<div class="video empty">[TODO] Promo video</div>`;
  const yt = u.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
  return yt ? `<iframe class="video" src="https://www.youtube.com/embed/${yt[1]}" title="Promo video" allowfullscreen></iframe>` : `<video class="video" src="${esc(u)}" controls></video>`;
}
function meter(label, actual, target, fmt) {
  const pct = actual == null ? 0 : Math.round(actual / target * 100);
  return `<p>${label}: <b>${actual == null ? "[TODO]" : fmt(actual)}</b> of ${fmt(target)} (${pct}%)</p><div class="meter" role="progressbar" aria-label="${label}" aria-valuenow="${pct}"><b style="width:${Math.min(pct, 100)}%"></b></div>`;
}
const sum = rows => rows.some(r => r[1] == null) ? null : rows.reduce((t, r) => t + r[1], 0);

const { brand: B, hero: H, about: A, products: P, marketing: M, achievements: R, finance: F, conclusion: Z } = C;
const team = C.individualAchievements;
const person = m => card(m.name, `<b>${esc(m.role)}</b><br>${esc(m.duty)}`);
const inTeam = t => team.filter(m => m.team === t).map(person).join("");

const E = R.engagement;
const eng = [E.likes, E.comments, E.shares, E.followers].includes(null) || !E.followers ? "[TODO]" : ((E.likes + E.comments + E.shares) / E.followers * 100).toFixed(2) + "%";

const profit = sum(F.statements["Income Statement"][0].rows);
const statements = Object.entries(F.statements).map(([name, groups]) => [name, groups.map(g =>
  `<div class="scroll"><table>${g.rows.map(r => `<tr><td>${esc(r[0])}</td><td>${rm(r[1])}</td></tr>`).join("")}<tr class="total"><td>${esc(g.total)}</td><td>${rm(sum(g.rows))}</td></tr></table></div>`).join("<br>")]);
statements.push(["Profit Distribution", table(["Partner", "Share"], team.slice(0, F.partners).map(m => [m.name, rm(profit == null ? null : profit / F.partners)]))]);

// id, window title, section name, icon, content
const sections = [
 ["home", "Welcome.exe", "Homepage", "🏠", `${B.logo ? `<img src="${esc(B.logo)}" alt="${esc(B.name)} logo" width="140">` : ""}
  <h1>${esc(B.name)}</h1><p><b>${esc(B.tagline)}</b><br>${esc(B.subtitle)}</p><p>${esc(H.intro)}</p>
  <div class="win alert" id="alert" role="status"><span style="font-size:30px">⚠️</span><span>${esc(H.alert)}</span><button class="btn" id="ok">OK</button></div>
  <div class="row">${H.links.map(link).join("")}</div>${video(H.videoUrl)}<p>${esc(B.course)}</p>`],
 ["about", "About_Us.txt", "About the Business", "📄", `<p>${esc(A.background)}</p><p><b>Ownership:</b> ${esc(A.ownership)}</p>
  ${grid([card("Vision", esc(A.vision)), card("Mission", esc(A.mission))])}<h3>SMART objectives</h3>${list(A.objectives)}
  ${grid([card("Problem", esc(A.problem)), card("Solution", esc(A.solution))])}`],
 ["team", "Team_Chart.exe", "Team and Organisation", "👥", `<div class="org">${inTeam("Management")}<div class="branches">${["Finance", "Marketing", "Operations"].map(t => `<div><h3>${t}</h3>${inTeam(t)}</div>`).join("")}</div></div>`],
 ["members", "Member_Achievements.exe", "Individual Achievements", "🏅", `<div class="row">${["All", ...new Set(team.map(m => m.team))].map((t, i) => `<button class="btn filter${i ? "" : " on"}" data-team="${esc(t)}">${esc(t)}</button>`).join("")}</div>
  ${grid(team.map(m => `<article class="card member" data-team="${esc(m.team)}"><h3>${esc(m.name)}</h3><span class="badge">${esc(m.role)}</span><p><b>Matric no.:</b> ${esc(m.matric)}</p><p><b>Contributions:</b> ${esc(m.contributions)}</p><p><b>Impact:</b> ${esc(m.impact)}</p><p><b>Reflection:</b> ${esc(m.reflection)}</p>${photo(m.photo, "Proof photo: " + m.name)}</article>`))}`],
 ["menu-catalog", "Menu_Catalog.exe", "Products", "🍫", `<p>${esc(P.description)}</p>${list(P.usp)}
  ${grid(P.menu.map(i => `<div class="card" style="border-top:10px solid ${esc(i.color)}"><h3>${esc(i.name)}</h3><p><b>${rm(i.price)}</b> per pack</p>${photo(i.photo, i.name + " churros")}</div>`))}<p>${esc(P.priceNote)}</p>`],
 ["marketing", "Marketing_Plan.doc", "Marketing Strategy", "📣", `${list(M.channels)}<h3>Weekly promotion schedule</h3>${table(["Day", "Time", "Platform", "Promotions per week"], M.schedule)}<h3>Evidence</h3>${gallery(M.evidence)}`],
 ["company", "Achievements_Report.xls", "Company Achievement", "📈", `${meter("Sales", R.salesActual, R.salesTarget, rm)}${meter("Followers", R.followerActual, R.followerTarget, String)}
  <h3>Sales report</h3><p>${esc(R.goEcommerceRecord)}</p>${link({ label: "Open Go-Ecommerce record", url: R.goEcommerceLink })}
  <h3>Engagement rate</h3><div class="card">(likes + comments + shares) ÷ followers × 100<br>(${esc(E.likes)} + ${esc(E.comments)} + ${esc(E.shares)}) ÷ ${esc(E.followers)} × 100 = <b>${eng}</b></div>
  <h3>Customer survey</h3>${list(R.survey)}${gallery(R.evidence)}`],
 ["finance", "Finance_Ledger.xls", "Financials", "💰", `<p><b>Start-up capital:</b> ${rm(F.startupCapital)}</p>
  ${table(["Flavour", "Unit cost", "Selling price", "Profit per pack"], P.menu.map(i => [i.name, rm(i.cost), rm(i.price), rm(i.price - i.cost)]))}
  <h3>Break-even (indirect cost ${rm(F.indirectCost)})</h3>${grid(P.menu.map(i => card(i.name, i.price > i.cost ? `<b>${Math.ceil(F.indirectCost / (i.price - i.cost))} servings</b>` : "Price must exceed cost")))}
  <h3>Account statements</h3><div class="row">${statements.map(([n], i) => `<button class="btn tab${i ? "" : " on"}" data-i="${i}">${esc(n)}</button>`).join("")}</div>${statements.map(([, h], i) => `<div class="panel"${i ? " hidden" : ""}>${h}</div>`).join("")}`],
 ["risks", "Risk_Log.txt", "Problems and Contingency", "⚠️", `${table(["Problem", "Impact", "Solution", "Future suggestion"], C.risks)}<h3>Backup products</h3>${list(C.backupProducts)}`],
 ["end", "Readme_Final.txt", "Conclusion and Reflection", "📝", `<p>${esc(Z.wrapUp)}</p><p>${esc(Z.reflection)}</p><h3>Evidence archive</h3><div class="row">${Z.archive.map(link).join("")}</div><p>${esc(Z.footer)}</p>`]
];

$("#desktop").innerHTML = sections.map(([id, file, name, , html]) => `<section class="win" id="${id}"><div class="bar"><span>${file}</span><span class="deco" aria-hidden="true"><i>_</i><i>□</i><i>×</i></span></div><div class="body"><span class="badge">${name}</span>${html}</div></section>`).join("");
$("#icons").innerHTML = sections.map(([id, file, , icon]) => `<a href="#${id}"><span>${icon}</span>${file}</a>`).join("");
$("#menu").innerHTML = sections.map(([id, , name, icon]) => `<a href="#${id}">${icon} ${name}</a>`).join("");
$("#tabs").innerHTML = sections.map(([id, file]) => `<a class="btn" href="#${id}">${file}</a>`).join("");

const toggle = open => { $("#menu").hidden = !open; $("#start").setAttribute("aria-expanded", open); };
document.addEventListener("click", e => {
  const t = e.target.closest("button, a");
  toggle(t?.id === "start" && $("#menu").hidden);
  if (!t) return;
  const mark = group => document.querySelectorAll(group).forEach(b => b.classList.toggle("on", b === t));
  if (t.id === "ok") $("#alert").hidden = true;
  if (t.matches(".filter")) { mark(".filter"); document.querySelectorAll(".member").forEach(m => m.hidden = t.dataset.team !== "All" && m.dataset.team !== t.dataset.team); }
  if (t.matches(".tab")) { mark(".tab"); document.querySelectorAll(".panel").forEach((p, i) => p.hidden = i != t.dataset.i); }
  if (t.matches(".zoom")) { $("#box span").textContent = t.dataset.cap; $("#box img").src = t.dataset.src; $("#box img").alt = t.dataset.cap; $("#box").showModal(); }
  if (t.closest("#box")) $("#box").close();
});
document.addEventListener("keydown", e => { if (e.key === "Escape") toggle(false); });

const spy = () => {
  let current = sections[0][0];
  sections.forEach(([id]) => { if (document.getElementById(id).getBoundingClientRect().top < innerHeight / 3) current = id; });
  document.querySelectorAll("#tabs a").forEach(a => a.classList.toggle("on", a.hash === "#" + current));
};
addEventListener("scroll", spy, { passive: true }); spy();
const tick = () => $("#clock").textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
tick(); setInterval(tick, 1000);
