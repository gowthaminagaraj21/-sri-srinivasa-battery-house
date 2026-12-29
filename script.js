const cfg=window.SHOP_CONFIG||{}, products=window.SHOP_PRODUCTS||[];
const grid=document.getElementById("product-grid");
function renderProducts(filter="all"){
  const shown=products.filter(p=>filter==="all"||p.category===filter);
  grid.innerHTML=shown.length?shown.map(p=>`<article class="product-card"><div class="product-visual"><span class="product-type">${p.category.toUpperCase()}</span><span class="product-symbol" aria-hidden="true">${p.symbol||"▰"}</span></div><div class="product-info"><h3>${p.name}</h3><p>${p.description}</p><div class="product-bottom"><span class="price">${p.price}</span><span class="stock">${p.availability}</span></div><a class="ask-link" href="${contactHref(p)}">ASK ABOUT THIS PRODUCT ↗</a></div></article>`).join(""):'<p class="empty-note">No products in this category yet.</p>';
}
function contactHref(p){const msg=encodeURIComponent(`Hello, I would like to know the price and availability of ${p.name}.`);return cfg.whatsapp?`https://wa.me/${cfg.whatsapp}?text=${msg}`:"#contact"}
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderProducts(b.dataset.filter)}));
const hours=document.getElementById("hours-list");hours.innerHTML=(cfg.hours||[]).map(([d,t])=>`<div class="hour-row"><span>${d}</span><span>${t}</span></div>`).join("");
document.getElementById("shop-address").textContent=cfg.address||"Contact us for the shop address.";
document.getElementById("map-link").href=cfg.mapUrl||"#contact";
const call=cfg.phoneDial?`tel:+${cfg.phoneDial}`:"#contact";
["call-link","hero-call","floating-call"].forEach(id=>{const el=document.getElementById(id);if(el){el.href=call;el.textContent=id==="call-link"?(cfg.phoneDisplay&&cfg.phoneDisplay.startsWith("ADD")?"Call shop":`Call ${cfg.phoneDisplay}`):el.textContent}});
const wa=document.getElementById("wa-link");if(cfg.whatsapp){wa.href=`https://wa.me/${cfg.whatsapp}`;wa.textContent="WhatsApp us"}else{wa.href="#contact";wa.addEventListener("click",e=>{e.preventDefault();alert("Add the shop WhatsApp number in config.js first.")})}
document.getElementById("year").textContent=new Date().getFullYear();
const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open))});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
renderProducts();
