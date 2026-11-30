/*
  YOUMECHA STORE SETTINGS
  1) Replace the sample WhatsApp number below with your number, including country code.
  2) Set product prices in INR (numbers only).
  3) Add a Razorpay Payment Link URL if you want the PAY ONLINE button to work.
  4) Add your Instagram profile URL.
*/
const STORE = {
  whatsappNumber: "91XXXXXXXXXX", // Example format: 919876543210
  instagramUrl: "https://www.instagram.com/",
  currency: "INR",
  products: {
    "a30": { name: "Shizuoka Ceremonial A — Matcha Powder 30g", price: 999 },
    "aa30": { name: "Shizuoka Ceremonial AA — Matcha Powder 30g", price: 1299 }
  },
  razorpayPaymentLink: "" // Paste your active Razorpay Payment Link URL here
};

const cart = {};
const $ = (selector) => document.querySelector(selector);
const money = (value) => new Intl.NumberFormat("en-IN", { style:"currency", currency:STORE.currency, maximumFractionDigits:0 }).format(value);
function configuredPrice(id) { return Number.isFinite(STORE.products[id].price) && STORE.products[id].price > 0; }
function toast(message) {
  const el = $("#toast"); el.textContent = message; el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2300);
}
function updatePrices() {
  document.querySelectorAll("[data-price]").forEach(el => {
    const id = el.dataset.price;
    el.textContent = configuredPrice(id) ? money(STORE.products[id].price) : "Price soon";
  });
}
function add(id) {
  if (!configuredPrice(id)) { toast("This product is not available just yet."); return; }
  cart[id] = (cart[id] || 0) + 1; renderCart(); toast("A little green added to your bag ✳");
}
function renderCart() {
  const ids = Object.keys(cart).filter(id => cart[id] > 0);
  $("#cart-count").textContent = ids.reduce((sum,id) => sum + cart[id], 0);
  if (!ids.length) $("#cart-items").innerHTML = '<p class="empty-cart">Your bag is taking a little breather. Add some green? 🍵</p>';
  else $("#cart-items").innerHTML = ids.map(id => {
    const p = STORE.products[id];
    return `<div class="cart-row"><div><strong>${p.name}</strong><small>${money(p.price)} each</small></div><div class="qty-controls"><button data-minus="${id}" aria-label="Remove one">−</button><span>${cart[id]}</span><button data-plus="${id}" aria-label="Add one">＋</button></div></div>`;
  }).join("");
  const total = ids.reduce((sum,id) => sum + STORE.products[id].price * cart[id], 0);
  $("#cart-total").textContent = money(total);
  $("#payment-checkout").href = STORE.razorpayPaymentLink || "#";
  $("#payment-checkout").style.opacity = STORE.razorpayPaymentLink ? "1" : ".45";
  $("#payment-checkout").setAttribute("aria-disabled", STORE.razorpayPaymentLink ? "false" : "true");
}
function openCart() { $("#cart-overlay").classList.add("open"); $("#cart-overlay").setAttribute("aria-hidden","false"); document.body.style.overflow="hidden"; }
function closeCart() { $("#cart-overlay").classList.remove("open"); $("#cart-overlay").setAttribute("aria-hidden","true"); document.body.style.overflow=""; }
function orderMessage() {
  const ids = Object.keys(cart).filter(id => cart[id] > 0);
  if (!ids.length) { toast("Your bag is empty."); return null; }
  const lines = ids.map(id => `${STORE.products[id].name} × ${cart[id]} — ${money(STORE.products[id].price * cart[id])}`);
  const total = ids.reduce((sum,id) => sum + STORE.products[id].price * cart[id], 0);
  return `Hi Youmecha! I'd like to place an order:\n${lines.join("\n")}\nSubtotal: ${money(total)}\nPlease confirm shipping charges and payment details.`;
}
function whatsappOrder() {
  const message = orderMessage(); if (!message) return;
  if (!/^\d{10,15}$/.test(STORE.whatsappNumber)) { toast("Add your WhatsApp number in script.js first."); return; }
  window.open(`https://wa.me/${STORE.whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
}
document.querySelectorAll(".add-to-cart").forEach(btn => btn.addEventListener("click", () => add(btn.dataset.product)));
$("#open-cart").addEventListener("click", openCart);
$("#close-cart").addEventListener("click", closeCart);
$("#close-cart-backdrop").addEventListener("click", closeCart);
$("#whatsapp-checkout").addEventListener("click", whatsappOrder);
$("#cart-items").addEventListener("click", e => {
  const plus = e.target.closest("[data-plus]"), minus = e.target.closest("[data-minus]");
  if (plus) { cart[plus.dataset.plus]++; renderCart(); }
  if (minus) { cart[minus.dataset.minus]--; renderCart(); }
});
$("#payment-checkout").addEventListener("click", e => {
  if (!STORE.razorpayPaymentLink) { e.preventDefault(); toast("Add your Razorpay Payment Link in script.js first."); }
});
$("#instagram-link").href = STORE.instagramUrl;
$("#whatsapp-footer").addEventListener("click", e => {
  e.preventDefault();
  if (!/^\d{10,15}$/.test(STORE.whatsappNumber)) { toast("Add your WhatsApp number in script.js first."); return; }
  window.open(`https://wa.me/${STORE.whatsappNumber}`, "_blank", "noopener");
});
$("#menu-toggle").addEventListener("click", () => {
  const nav = document.querySelector(".desktop-nav");
  const open = nav.style.display === "flex";
  nav.style.display = open ? "none" : "flex";
  if (!open) { nav.style.position="absolute"; nav.style.top="65px"; nav.style.left="0"; nav.style.right="0"; nav.style.padding="22px"; nav.style.background="var(--paper)"; nav.style.flexDirection="column"; nav.style.gap="20px"; }
});
updatePrices(); renderCart();



/* Illustrated Play Lab */
(() => {
 const tray=document.querySelector("#ingredient-tray"); if(!tray)return;
 const bowl=document.querySelector("#bowl-graphic"), glass=document.querySelector("#glass-graphic");
 const title=document.querySelector("#game-title"), desc=document.querySelector("#game-description");
 const tip=document.querySelector("#game-tip"), kicker=document.querySelector("#game-kicker");
 const hint=document.querySelector("#drop-hint"), feedback=document.querySelector("#game-feedback");
 const progress=document.querySelector("#game-progress-fill"), label=document.querySelector("#game-step-label");
 const summary=document.querySelector("#recipe-summary");
 const tabs=[...document.querySelectorAll(".drink-tab")];
 const state={drink:"iced",done:[]};
 const steps=[
  {id:"matcha",name:"4g MATCHA",kicker:"01 / THE POWDER",title:"Let's get whisking.",desc:"Drag 4g of matcha into your little whisking bowl. That's about 2 level teaspoons.",tip:"THE STARTING RATIO · 4g matcha + 60ml warm water.",hint:"DROP 4g MATCHA INTO THE BOWL"},
  {id:"water",name:"60ml WATER",kicker:"02 / THE WATER",title:"A splash of warm water.",desc:"Add 60ml of warm water (around 70–80°C) to the bowl. Not boiling — we want the lovely flavour to shine.",tip:"RATIO CHECK · 4g matcha : 60ml water = a concentrated matcha base.",hint:"ADD 60ml WATER TO THE BOWL"},
  {id:"whisk",name:"WHISK",kicker:"03 / THE WHISK",title:"Whisk, whisk, whisk!",desc:"Grab your bamboo whisk and whisk in a quick W or zig-zag motion until the matcha looks smooth and lightly foamy.",tip:"PRO TIP · Sift the powder first to help avoid little clumps.",hint:"DRAG THE WHISK TO YOUR BOWL"},
  {id:"pour",name:"POUR MATCHA",kicker:"04 / THE POUR",title:"Into the glass it goes.",desc:"Your matcha base is ready! Pour it from the bowl into your serving glass. Now choose your finish.",tip:"YOU'VE MADE THE BASE · 4g matcha + 60ml water.",hint:"POUR YOUR MATCHA INTO THE GLASS"}
 ];
 function stepIndex(){return state.done.length;}
 function render(){
  const i=stepIndex(), s=steps[Math.min(i,3)];
  kicker.textContent=s.kicker;title.textContent=s.title;desc.textContent=s.desc;tip.textContent=s.tip;hint.textContent=s.hint;
  label.textContent=`STEP ${Math.min(i+1,5)} OF 5`;progress.style.width=`${Math.min(i/5*100,100)}%`;
  tray.querySelectorAll(".ingredient").forEach(el=>{el.classList.toggle("used",state.done.includes(el.dataset.ingredient));});
  if(state.done.includes("matcha"))bowl.classList.add("has-powder");
  if(state.done.includes("water"))bowl.classList.add("has-water");
  if(state.done.includes("whisk"))bowl.classList.add("is-whisked");
  if(state.done.includes("pour")){glass.classList.add("has-matcha");}
  const finishing=state.done.includes("pour");
  const required=state.drink==="iced"?["ice","milk"]:["milk"];
  const missing=required.filter(x=>!state.done.includes(x));
  if(finishing){
   title.textContent=missing.length?(state.drink==="iced"?"Ice, ice baby.":"Add your milk moment."):"Your matcha masterpiece!";
   kicker.textContent="05 / THE FINISH";desc.textContent=missing.length?(missing[0]==="ice"?"Drop a few illustrated ice cubes into your glass.":"Add 150ml of your favourite milk to finish your drink."):"You did it! Add a little sweetener if you like, then enjoy your homemade matcha.";
   tip.textContent=state.drink==="iced"?"ICED RATIO · 4g matcha + 60ml water + ice + 150ml milk.":"WARM RATIO · 4g matcha + 60ml water + 150ml warm milk.";
   hint.textContent=missing.length?`DROP ${missing[0]==="ice"?"ICE CUBES":"150ml MILK"} INTO THE GLASS`:"OPTIONAL: ADD A LITTLE SWEETENER";
   label.textContent=missing.length?"STEP 5 OF 5":"RECIPE COMPLETE";progress.style.width=missing.length?"85%":"100%";
  }
  if(state.done.includes("ice"))glass.classList.add("has-ice");
  if(state.done.includes("milk"))glass.classList.add("has-milk");
  summary.textContent=state.done.includes("milk")&&!missing.length?`${state.drink.toUpperCase()} MATCHA · MADE BY YOU ✳`:"YOUR RECIPE: IN THE MAKING";
 }
 function add(id){
  if(state.done.includes(id))return;
  const i=stepIndex();
  const allowed= i<4 ? id===steps[i].id : (id==="milk"||id==="ice"||id==="sweetener");
  if(!allowed){feedback.textContent="Not quite yet! Follow the highlighted ingredient — one step at a time ✳";return;}
  if(i>=4 && id==="ice" && state.drink!=="iced"){feedback.textContent="You're making the warm version — skip the ice and add your milk.";return;}
  if(i>=4 && id==="sweetener"){state.done.push(id);feedback.textContent="Sweet little finishing touch. Enjoy your matcha!";render();return;}
  state.done.push(id);
  feedback.textContent= id==="matcha"?"4g in the bowl — lovely start!":id==="water"?"60ml added. Now get ready to whisk!":id==="whisk"?"Look at that foam! Next, pour your matcha into the glass.":id==="pour"?"Base transferred! Finish your drink with ice (iced) or milk (warm).":id==="ice"?"Clink clink! Ice cubes added.": "Milk added — your matcha is coming together!";
  render();
 }
 tray.addEventListener("dragstart",e=>{const el=e.target.closest(".ingredient");if(el&&!el.classList.contains("used"))e.dataTransfer.setData("text/plain",el.dataset.ingredient);});
 [bowl,glass].forEach(target=>{target.addEventListener("dragover",e=>e.preventDefault());target.addEventListener("drop",e=>{e.preventDefault();add(e.dataTransfer.getData("text/plain"));});});
 tray.addEventListener("click",e=>{const el=e.target.closest(".ingredient");if(el)add(el.dataset.ingredient);});
 tabs.forEach(btn=>btn.addEventListener("click",()=>{state.drink=btn.dataset.drink;tabs.forEach(t=>t.classList.toggle("active",t===btn));feedback.textContent=state.drink==="iced"?"Iced mood selected. We'll finish with ice + milk.":"Warm mood selected. No ice needed — just warm milk.";render();}));
 document.querySelector("#reset-game").addEventListener("click",()=>{state.done=[];bowl.className="bowl-graphic";glass.className="glass-graphic";feedback.textContent="Fresh start! Drag the 4g matcha card into your bowl.";render();});
 render();
})();
