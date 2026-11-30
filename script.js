/*
  YOUMECHA STORE SETTINGS
  1) Product prices are in INR.
  2) Add your secure Razorpay checkout integration before accepting live payments.
  3) Add your Instagram profile URL.
*/
const STORE = {
  instagramUrl: "https://www.instagram.com/",
  currency: "INR",
  products: {
    "a30": { name: "Shizuoka Ceremonial A — Matcha Powder 30g", price: 999 },
    "aa30": { name: "Shizuoka Ceremonial AA — Matcha Powder 30g", price: 1299 }
  },
  razorpayPaymentLink: "" // Add only after configuring a suitable checkout flow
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
document.querySelectorAll(".add-to-cart").forEach(btn => btn.addEventListener("click", () => add(btn.dataset.product)));
$("#open-cart").addEventListener("click", openCart);
$("#close-cart").addEventListener("click", closeCart);
$("#close-cart-backdrop").addEventListener("click", closeCart);
$("#cart-items").addEventListener("click", e => {
  const plus = e.target.closest("[data-plus]"), minus = e.target.closest("[data-minus]");
  if (plus) { cart[plus.dataset.plus]++; renderCart(); }
  if (minus) { cart[minus.dataset.minus]--; renderCart(); }
});
$("#payment-checkout").addEventListener("click", e => {
  if (!STORE.razorpayPaymentLink) { e.preventDefault(); toast("Online checkout is being set up. Please check back soon."); }
});
$("#instagram-link").href = STORE.instagramUrl;
$("#menu-toggle").addEventListener("click", () => {
  const nav = document.querySelector(".desktop-nav");
  const open = nav.style.display === "flex";
  nav.style.display = open ? "none" : "flex";
  if (!open) { nav.style.position="absolute"; nav.style.top="65px"; nav.style.left="0"; nav.style.right="0"; nav.style.padding="22px"; nav.style.background="var(--paper)"; nav.style.flexDirection="column"; nav.style.gap="20px"; }
});
updatePrices(); renderCart();



/* Youmecha Play Lab — choose a recipe, drag each illustrated ingredient to its station. */
(() => {
 const tray=document.querySelector("#ingredient-tray"); if(!tray)return;
 const bowl=document.querySelector("#bowl-graphic"), glass=document.querySelector("#glass-graphic"), stove=document.querySelector("#stove-graphic"), blender=document.querySelector("#blender-graphic");
 const title=document.querySelector("#game-title"), desc=document.querySelector("#game-description"), tip=document.querySelector("#game-tip");
 const kicker=document.querySelector("#game-kicker"), hint=document.querySelector("#drop-hint"), feedback=document.querySelector("#game-feedback");
 const progress=document.querySelector("#game-progress-fill"), label=document.querySelector("#game-step-label"), summary=document.querySelector("#recipe-summary");
 const recipeButtons=[...document.querySelectorAll(".recipe-tab")];
 const recipes={
  iced:{name:"Classic Iced Matcha",steps:[
   ["matcha","4g MATCHA","BOWL","01 / THE POWDER","Let's get whisking.","Add 4g matcha to your bowl — roughly 2 level teaspoons.","BASE RATIO · 4g matcha + 60ml warm water.","DROP MATCHA INTO THE BOWL"],
   ["water","60ml WATER","BOWL","02 / THE WATER","A splash of warm water.","Add 60ml warm water, around 70–80°C. Avoid boiling water.","4g MATCHA : 60ml WATER.","ADD WATER TO THE BOWL"],
   ["whisk","BAMBOO WHISK","BOWL","03 / WHISK IT","Whisk to a little foam.","Use a quick W or zig-zag motion until smooth and lightly foamy.","Sift first for a smoother, clump-free base.","DRAG WHISK TO THE BOWL"],
   ["pour","POUR MATCHA","GLASS","04 / THE POUR","Transfer your green goodness.","Pour your concentrated matcha into your serving glass.","YOUR MATCHA BASE IS READY.","POUR MATCHA INTO THE GLASS"],
   ["ice","ICE CUBES","GLASS","05 / THE CHILL","Ice, ice baby.","Add a handful of ice cubes to your glass.","ICE GOES IN BEFORE THE MILK.","DROP ICE INTO THE GLASS"],
   ["milk","150ml MILK","GLASS","06 / THE MILK","Make it creamy.","Add 150ml of your favourite chilled milk.","CLASSIC ICED · 4g matcha + 60ml water + ice + 150ml milk.","ADD MILK TO THE GLASS"]
  ]},
  warm:{name:"Warm Matcha",steps:[
   ["matcha","4g MATCHA","BOWL","01 / THE POWDER","Let's get whisking.","Add 4g matcha to your bowl — roughly 2 level teaspoons.","BASE RATIO · 4g matcha + 60ml warm water.","DROP MATCHA INTO THE BOWL"],
   ["water","60ml WATER","BOWL","02 / THE WATER","A splash of warm water.","Add 60ml warm water, around 70–80°C.","4g MATCHA : 60ml WATER.","ADD WATER TO THE BOWL"],
   ["whisk","BAMBOO WHISK","BOWL","03 / WHISK IT","Whisk to a little foam.","Whisk briskly in a W motion until smooth.","Sift first to avoid clumps.","DRAG WHISK TO THE BOWL"],
   ["pour","POUR MATCHA","GLASS","04 / THE POUR","Transfer your matcha.","Pour the matcha base into your serving glass.","YOUR MATCHA BASE IS READY.","POUR MATCHA INTO THE GLASS"],
   ["stove","TURN ON GAS","STOVE","05 / THE STOVE","Fire up the hob.","Drag the burner to the stove. Use a low flame and stay nearby.","KITCHEN SAFETY · Ask an adult for help if needed. Never leave heating milk unattended.","TURN ON THE GAS STOVE"],
   ["warmmilk","150ml MILK","STOVE","06 / WARM THE MILK","Warm, don't boil.","Add 150ml milk to the saucepan. Heat gently, stirring, until warm. Turn off the flame.","LOW HEAT · Do not let the milk boil over. Use a pan handle turned inward.","ADD MILK TO THE SAUCEPAN"],
   ["milk","POUR WARM MILK","GLASS","07 / THE FINISH","Pour and cosy up.","Pour the warm milk into your matcha glass. Your warm matcha is ready!","WARM MATCHA · 4g matcha + 60ml water + 150ml gently warmed milk.","POUR WARM MILK INTO THE GLASS"]
  ]},
  strawberry:{name:"Strawberry Matcha",steps:[
   ["matcha","4g MATCHA","BOWL","01 / THE POWDER","Start with the green.","Add 4g matcha to your bowl.","4g MATCHA + 60ml WATER.","DROP MATCHA INTO THE BOWL"],
   ["water","60ml WATER","BOWL","02 / THE WATER","Make your matcha base.","Add 60ml warm water (70–80°C).","WHISKABLE MATCHA BASE.","ADD WATER TO THE BOWL"],
   ["whisk","BAMBOO WHISK","BOWL","03 / WHISK IT","Whisk until smooth.","Whisk in a W motion until no dry clumps remain.","SIFT FIRST FOR A SMOOTH BASE.","DRAG WHISK TO THE BOWL"],
   ["berries","4 FRESH STRAWBERRIES","BLENDER","04 / THE BERRIES","Pick your berries!","Drag four whole strawberries into the blender jar. Use fresh, washed and hulled berries.","PUREE PREP · 4 medium strawberries make a fruity base.","DROP WHOLE STRAWBERRIES INTO THE BLENDER"],
   ["sugar","1 TSP SWEETENER","BLENDER","05 / A LITTLE SWEET","Your call, sweet tooth.","Add 1 teaspoon of honey, sugar or syrup if your berries need a little sweetness. This step is optional.","TASTE YOUR BERRIES FIRST — ripe strawberries may need no added sweetener.","ADD OPTIONAL SWEETENER TO THE BLENDER"],
   ["blend","BLEND THE BERRIES","BLENDER","06 / BLEND IT","Make your own strawberry puree.","Press the blender button and watch the whole berries turn into a puree. In a real kitchen, blend until smooth.","PUREE TIP · A splash of water can help the blender move; use only if needed.","PRESS BLEND TO MAKE PUREE"],
   ["puree","30ml STRAWBERRY PUREE","GLASS","07 / THE PINK BASE","Pour your homemade puree.","Pour about 30ml of your fresh strawberry puree into the bottom of your glass.","FRUITY BASE · 30ml homemade strawberry puree.","POUR PUREE INTO THE GLASS"],
   ["ice","ICE CUBES","GLASS","08 / THE CHILL","Add a handful of ice.","Fill your glass with ice cubes.","ICE HELPS KEEP THE LAYERS DISTINCT.","DROP ICE INTO THE GLASS"],
   ["milk","120ml MILK","GLASS","09 / CREAMY LAYER","Pour in the milk.","Add 120ml chilled milk over the strawberry layer and ice.","LAYER TIP · Pour slowly over the back of a spoon.","ADD MILK TO THE GLASS"],
   ["pour","POUR MATCHA","GLASS","10 / THE GREEN TOP","Finish with your matcha.","Slowly pour your whisked matcha over the milk for a pretty layered finish.","STRAWBERRY MATCHA · 4g matcha + 60ml water + 30ml homemade strawberry puree + 120ml milk.","POUR MATCHA ON TOP"]
  ]},
  mango:{name:"Mango Matcha",steps:[
   ["matcha","4g MATCHA","BOWL","01 / THE POWDER","Start with the green.","Add 4g matcha to your bowl.","4g MATCHA + 60ml WATER.","DROP MATCHA INTO THE BOWL"],
   ["water","60ml WATER","BOWL","02 / THE WATER","Make your matcha base.","Add 60ml warm water, around 70–80°C.","WHISKABLE MATCHA BASE.","ADD WATER TO THE BOWL"],
   ["whisk","BAMBOO WHISK","BOWL","03 / WHISK IT","Whisk until smooth.","Whisk briskly in a W motion until lightly foamy.","SIFT FIRST FOR A SMOOTH FINISH.","DRAG WHISK TO THE BOWL"],
   ["mango","40ml MANGO PUREE","GLASS","04 / MANGO MOOD","Add the sunshine.","Spoon 40ml mango puree into the bottom of your glass.","FRUITY BASE · 40ml mango puree.","ADD MANGO PUREE TO GLASS"],
   ["ice","ICE CUBES","GLASS","05 / THE CHILL","Add ice cubes.","Fill the glass with a handful of ice.","ICE GOES OVER THE PUREE.","DROP ICE INTO THE GLASS"],
   ["milk","120ml MILK","GLASS","06 / CREAMY LAYER","Add your milk.","Pour in 120ml chilled milk.","LAYER TIP · Pour slowly for visible layers.","ADD MILK TO THE GLASS"],
   ["pour","POUR MATCHA","GLASS","07 / THE GREEN TOP","Finish with matcha.","Pour the whisked matcha slowly over the milk.","MANGO MATCHA · 4g matcha + 60ml water + 40ml mango puree + 120ml milk.","POUR MATCHA ON TOP"]
  ]},
  dietcoke:{name:"Diet Coke Matcha",steps:[
   ["matcha","4g MATCHA","BOWL","01 / THE POWDER","Green meets fizz.","Add 4g matcha to your bowl.","4g MATCHA + 50ml WATER.","DROP MATCHA INTO THE BOWL"],
   ["water","50ml WATER","BOWL","02 / THE WATER","Make a concentrated base.","Add 50ml warm water (70–80°C).","A SMALLER WATER RATIO HELPS KEEP THE FIZZ FORWARD.","ADD WATER TO THE BOWL"],
   ["whisk","BAMBOO WHISK","BOWL","03 / WHISK IT","Whisk until smooth.","Whisk in a W motion until no dry clumps remain.","LET THE BASE COOL BEFORE ADDING TO FIZZ.","DRAG WHISK TO THE BOWL"],
   ["ice","ICE CUBES","GLASS","04 / THE CHILL","Fill your glass with ice.","Add a generous handful of ice cubes.","ICE FIRST FOR A COLD, CRISP DRINK.","DROP ICE INTO THE GLASS"],
   ["cola","150ml DIET COLA","GLASS","05 / THE FIZZ","Pour the Diet Coke.","Slowly add 150ml chilled Diet Coke. Pour gently to preserve carbonation.","FIZZ TIP · Pour slowly down the side of the glass.","ADD DIET COLA TO GLASS"],
   ["pour","POUR MATCHA","GLASS","06 / THE GREEN SWIRL","Top with matcha.","Slowly pour your cooled matcha base over the cola. Enjoy the dramatic swirl!","DIET COKE MATCHA · 4g matcha + 50ml water + ice + 150ml Diet Coke.","POUR MATCHA INTO THE GLASS"]
  ]},
  tiramisu:{name:"Tiramisu Hot Chocolate",steps:[
   ["cocoa","15g COCOA","BOWL","01 / THE COCOA","Chocolate is calling.","Add 15g cocoa powder to your bowl.","CHOCOLATE BASE · 15g cocoa + 20g chopped chocolate.","ADD COCOA TO THE BOWL"],
   ["chocolate","20g CHOCOLATE","BOWL","02 / THE CHOCOLATE","Make it extra chocolatey.","Add 20g finely chopped chocolate.","CHOP SMALL SO IT MELTS EVENLY.","ADD CHOCOLATE TO THE BOWL"],
   ["stove","TURN ON GAS","STOVE","03 / THE STOVE","Warm up the saucepan.","Drag the burner to the stove. Use low heat and stay nearby.","KITCHEN SAFETY · Never leave a lit gas stove unattended.","TURN ON THE GAS STOVE"],
   ["warmmilk","200ml MILK","STOVE","04 / WARM THE MILK","Heat gently.","Add 200ml milk to a saucepan. Warm on low, stirring until steaming gently; do not boil.","LOW HEAT · Turn off the flame before moving the pan.","ADD MILK TO THE SAUCEPAN"],
   ["hotmilk","POUR HOT MILK","BOWL","05 / MELT & MIX","Make your hot chocolate.","Carefully pour the warm milk into the cocoa and chocolate. Stir until smooth.","WHISK OR STIR UNTIL THE CHOCOLATE MELTS.","POUR MILK INTO THE BOWL"],
   ["espresso","30ml ESPRESSO","BOWL","06 / TIRAMISU NOTE","Add a coffee kick.","Stir in 30ml espresso or strong coffee.","COFFEE + COCOA = TIRAMISU-INSPIRED FLAVOUR.","ADD ESPRESSO TO THE BOWL"],
   ["pour","POUR HOT CHOCOLATE","GLASS","07 / SERVE IT","Pour into your favourite mug.","Transfer your hot chocolate to a heat-safe mug.","TOPPING IDEA · Finish with whipped cream and a dusting of cocoa.","POUR INTO YOUR MUG"],
   ["cream","WHIPPED CREAM","GLASS","08 / THE CLOUD","Add the finishing touch.","Top with a swirl of whipped cream. Dust with a little cocoa if you like.","TIRAMISU HOT CHOCOLATE · 15g cocoa + 20g chocolate + 200ml milk + 30ml espresso."]
  ]}
 };
 const state={recipe:"iced",done:[]};
 const ingredientMeta={
  matcha:["🥣","matcha-art"],water:["💧","water-art"],whisk:["🎋","whisk-art"],pour:["🫗","pour-art"],ice:["🧊","ice-art"],milk:["🥛","milk-art"],stove:["🔥","stove-art"],warmmilk:["🥛","pan-art"],strawberry:["🍓","strawberry-whole"],berries:["🍓","strawberry-whole"],sugar:["🥄","sugar-art"],blend:["🌀","blender-action"],puree:["🍓","honey-art"],mango:["🥭","honey-art"],cola:["🥤","water-art"],cocoa:["🍫","matcha-art"],chocolate:["🍫","honey-art"],hotmilk:["🥛","pan-art"],espresso:["☕","water-art"],cream:["🍦","honey-art"]
 };
 function current(){return recipes[state.recipe].steps[state.done.length]||null}
 function render(){
  const steps=recipes[state.recipe].steps,s=current(),idx=state.done.length;
  tray.innerHTML="";
  const next=s;
  const remaining=steps.filter(x=>!state.done.includes(x[0]));
  // Show only next action and a preview of the upcoming ingredients, so customers learn one step at a time.
  remaining.slice(0,4).forEach(st=>{
   const [id,name,target]=st,meta=ingredientMeta[id]||["✳","honey-art"];
   const el=document.createElement("div");el.className="ingredient"+(id===next?.[0]?" current-ingredient":"");el.draggable=true;el.dataset.ingredient=id;
   el.innerHTML=`<span class="ingredient-art ${meta[1]}"><i></i></span><b>${name}</b><small>${id===next?.[0]?"DRAG TO "+target+" ↗":"UP NEXT"}</small>`;
   tray.appendChild(el);
  });
  if(!s){
   kicker.textContent="RECIPE COMPLETE ✳";title.textContent="You made "+recipes[state.recipe].name+"!";
   desc.textContent="Your drink is ready. Save the recipe, reset and try another creation.";
   tip.textContent="YOU DID IT · A little practice makes your perfect cup.";
   hint.textContent="RECIPE COMPLETE";label.textContent="100% COMPLETE";progress.style.width="100%";
   summary.textContent=recipes[state.recipe].name.toUpperCase()+" · MADE BY YOU ✳";
   stove.classList.remove("visible","on");return;
  }
  kicker.textContent=s[3];title.textContent=s[4];desc.textContent=s[5];tip.textContent=s[6];hint.textContent=s[7];
  label.textContent=`STEP ${idx+1} OF ${steps.length}`;progress.style.width=`${idx/steps.length*100}%`;
  summary.textContent=`${recipes[state.recipe].name.toUpperCase()} · IN THE MAKING`;
  stove.classList.toggle("visible",s[2]==="STOVE");
  stove.classList.toggle("on",state.done.includes("stove")&&!state.done.includes("warmmilk"));
  blender.classList.toggle("visible",s[2]==="BLENDER" || state.recipe==="strawberry" && state.done.includes("blend") && !state.done.includes("puree"));
  blender.classList.toggle("filled",state.done.includes("berries"));
  blender.classList.toggle("blending",state.done.includes("blend"));
  bowl.classList.toggle("has-powder",state.done.some(x=>["matcha","cocoa","chocolate"].includes(x)));
  bowl.classList.toggle("has-water",state.done.includes("water"));
  bowl.classList.toggle("is-whisked",state.done.includes("whisk"));
  glass.classList.toggle("has-matcha",state.done.includes("pour")||state.done.includes("milk")||state.done.includes("cola"));
  glass.classList.toggle("has-ice",state.done.includes("ice"));
  glass.classList.toggle("has-milk",state.done.includes("milk")||state.done.includes("warmmilk")||state.done.includes("hotmilk"));
 }
 function add(id,targetName=null){
  const s=current();if(!s)return;
  const expectedTarget=s[2];
  if(id!==s[0] || (targetName && targetName!==expectedTarget)){
   feedback.textContent="Almost! Follow the highlighted ingredient and drop it at the named station ✳";return;
  }
  state.done.push(id);
  feedback.textContent=id==="blend"?"Whirr! Your strawberries are now a pink puree.":id==="berries"?"Fresh berries in the blender! Add a touch of sweetener if you like.":id==="stove"?"Flame on! Next, warm your milk gently and stay by the stove.":id==="warmmilk"?"Milk warmed. Turn off the flame before pouring.":id==="whisk"?"Lovely foam! Your base is smooth.":id==="ice"?"Clink! Ice added.":id==="pour"?"Beautiful pour. Keep going!":"Perfect — "+s[1]+" added.";
  render();
 }
 tray.addEventListener("dragstart",e=>{const el=e.target.closest(".ingredient");if(el)e.dataTransfer.setData("text/plain",el.dataset.ingredient);});
 [bowl,glass,stove,blender].forEach(target=>{
  target.addEventListener("dragover",e=>{e.preventDefault();target.classList.add("drag-target")});
  target.addEventListener("dragleave",()=>target.classList.remove("drag-target"));
  target.addEventListener("drop",e=>{e.preventDefault();target.classList.remove("drag-target");add(e.dataTransfer.getData("text/plain"),target===bowl?"BOWL":target===glass?"GLASS":target===stove?"STOVE":"BLENDER");});
  target.addEventListener("click",()=>{const s=current();if(s && ((s[2]==="BOWL"&&target===bowl)||(s[2]==="GLASS"&&target===glass)||(s[2]==="STOVE"&&target===stove)||(s[2]==="BLENDER"&&target===blender)))add(s[0],s[2]);});
 });
 tray.addEventListener("click",e=>{const el=e.target.closest(".ingredient");if(el)add(el.dataset.ingredient);});
 recipeButtons.forEach(btn=>btn.addEventListener("click",()=>{state.recipe=btn.dataset.recipe;state.done=[];recipeButtons.forEach(b=>b.classList.toggle("active",b===btn));bowl.className="bowl-graphic";glass.className="glass-graphic";stove.className="stove-graphic";blender.className="blender-graphic";feedback.textContent="New recipe selected! Follow the illustrated steps.";render();}));
 document.querySelector("#reset-game").addEventListener("click",()=>{state.done=[];bowl.className="bowl-graphic";glass.className="glass-graphic";stove.className="stove-graphic";blender.className="blender-graphic";feedback.textContent="Fresh start! Let's make it again.";render();});
 render();
})();


/* Interactive water-temperature dial */
(() => {
  const slider = document.querySelector("#temperature-slider");
  if (!slider) return;
  const value = document.querySelector("#temperature-value");
  const status = document.querySelector("#temperature-status");
  const message = document.querySelector("#temperature-message");
  function updateTemperature() {
    const temp = Number(slider.value);
    value.textContent = temp;
    if (temp < 65) {
      status.textContent = "A LITTLE TOO COOL";
      message.textContent = "Your matcha may be less expressive and harder to dissolve smoothly. Try warming the water a little.";
    } else if (temp <= 80) {
      status.textContent = "SWEET SPOT";
      message.textContent = "A lovely range for whisking: warm enough to help dissolve the powder while keeping the flavour balanced.";
    } else if (temp <= 85) {
      status.textContent = "GETTING HOT";
      message.textContent = "You're near the upper edge. Let the water cool slightly for a smoother, gentler cup.";
    } else {
      status.textContent = "TOO HOT — LET IT COOL";
      message.textContent = "Very hot water can bring out harsher, more bitter notes. Give it a few minutes to cool before whisking.";
    }
  }
  slider.addEventListener("input", updateTemperature);
  updateTemperature();
})();
