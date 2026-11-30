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
 // Tiny original sound effects generated with Web Audio (no external files or downloads).
 let audioContext=null, soundEnabled=true;
 const soundButton=document.querySelector("#playlab-sound-toggle");
 function audio(){
   if(!audioContext) audioContext=new (window.AudioContext||window.webkitAudioContext)();
   if(audioContext.state==="suspended") audioContext.resume();
   return audioContext;
 }
 function tone(freq, start, duration, type="sine", volume=.045, endFreq=null){
   const ctx=audio(), osc=ctx.createOscillator(), gain=ctx.createGain();
   osc.type=type; osc.frequency.setValueAtTime(freq,ctx.currentTime+start);
   if(endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq,ctx.currentTime+start+duration);
   gain.gain.setValueAtTime(.0001,ctx.currentTime+start);
   gain.gain.exponentialRampToValueAtTime(volume,ctx.currentTime+start+.018);
   gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+start+duration);
   osc.connect(gain);gain.connect(ctx.destination);
   osc.start(ctx.currentTime+start);osc.stop(ctx.currentTime+start+duration+.03);
 }
 function noise(start,duration,volume=.025,filterFreq=1200){
   const ctx=audio(), length=Math.max(1,Math.floor(ctx.sampleRate*duration));
   const buffer=ctx.createBuffer(1,length,ctx.sampleRate), data=buffer.getChannelData(0);
   for(let i=0;i<length;i++) data[i]=(Math.random()*2-1)*(1-i/length);
   const src=ctx.createBufferSource(), filter=ctx.createBiquadFilter(), gain=ctx.createGain();
   src.buffer=buffer;filter.type="lowpass";filter.frequency.value=filterFreq;
   gain.gain.setValueAtTime(volume,ctx.currentTime+start);
   gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+start+duration);
   src.connect(filter);filter.connect(gain);gain.connect(ctx.destination);
   src.start(ctx.currentTime+start);src.stop(ctx.currentTime+start+duration);
 }
 function playSound(kind){
   if(!soundEnabled)return;
   try{
     if(kind==="whisk" || kind==="blend"){
       noise(0,.48,.035,kind==="blend"?650:2200);
       tone(kind==="blend"?180:520,0,.42,"triangle",.025,kind==="blend"?95:760);
       if(kind==="whisk") {tone(620,.18,.18,"sine",.018,820);tone(540,.36,.18,"sine",.018,760);}
     } else if(kind==="stove"){
       noise(0,.65,.035,500);tone(110,.02,.45,"sawtooth",.018,150);
     } else if(kind==="warmmilk" || kind==="hotmilk"){
       tone(440,0,.22,"sine",.025,520);tone(554,.19,.28,"sine",.022,660);
     } else if(kind==="ice"){
       [880,1175,1480].forEach((f,i)=>tone(f,i*.045,.22,"triangle",.035,f*.72));
       noise(0,.16,.018,3000);
     } else if(kind==="pour" || kind==="milk" || kind==="water" || kind==="cola" || kind==="mango" || kind==="puree" || kind==="cream"){
       noise(0,.55,kind==="cola"?.045:.03,kind==="cola"?700:1500);
       tone(kind==="cola"?180:420,.03,.38,"sine",.018,kind==="cola"?115:330);
     } else if(kind==="matcha"){
       tone(660,0,.16,"sine",.025,880);tone(880,.13,.2,"sine",.022,1040);
     } else if(kind==="mallows" || kind==="garnish" || kind==="cocoa"){
       tone(740,0,.12,"sine",.025,980);tone(990,.12,.18,"sine",.02,1240);
     } else {
       tone(520,0,.12,"sine",.022,660);tone(780,.12,.2,"sine",.02,980);
     }
   }catch(e){/* Audio is an enhancement; the recipe remains playable if unavailable. */}
 }
 if(soundButton){
   const paintSoundButton=()=>{soundButton.setAttribute("aria-pressed",String(soundEnabled));soundButton.innerHTML=soundEnabled?"♫ SOUND ON":"♪ SOUND OFF";};
   soundButton.addEventListener("click",()=>{soundEnabled=!soundEnabled;if(soundEnabled){try{audio();playSound("complete");}catch(e){}}paintSoundButton();});
   paintSoundButton();
 }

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
   ["pour","POUR MATCHA","GLASS","10 / THE GREEN TOP","Finish with your matcha.","Slowly pour your whisked matcha over the milk for a pretty layered finish.","STRAWBERRY MATCHA · 4g matcha + 60ml water + 30ml homemade strawberry puree + 120ml milk.","POUR MATCHA ON TOP"],
   ["garnish","2 STRAWBERRY SLICES","GLASS","11 / THE GARNISH","Make it pretty!","Add two fresh strawberry slices to the rim/top of your drink. Watch them appear on your glass.","FRESH FRUIT FINISH · Strawberry slices make the drink look as good as it tastes.","ADD STRAWBERRY SLICES TO THE GLASS"]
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
  hotchoc:{name:"Hot Chocolate Matcha",steps:[
   ["matcha","4g MATCHA","BOWL","01 / THE MATCHA","Start with your green base.","Add 4g matcha to your whisking bowl.","4g matcha + 50ml warm water.","DROP MATCHA INTO THE BOWL"],
   ["water","50ml WATER","BOWL","02 / THE WATER","Make a concentrated matcha base.","Add 50ml water at around 70–80°C.","WHISK UNTIL SMOOTH.","ADD WATER TO THE BOWL"],
   ["whisk","BAMBOO WHISK","BOWL","03 / WHISK","Whisk your green goodness.","Whisk briskly in a W motion until smooth and lightly foamy.","SIFT FIRST FOR A SILKY BASE.","DRAG WHISK TO THE BOWL"],
   ["cocoa","10g COCOA","BOWL","04 / COCOA","Bring on the chocolate.","Add 10g cocoa powder to a separate cup.","CHOCOLATE BASE · 10g cocoa + 15g chocolate.","ADD COCOA TO THE CUP"],
   ["chocolate","15g CHOCOLATE","BOWL","05 / CHOCOLATE","Make it extra rich.","Add 15g finely chopped chocolate.","SMALL PIECES MELT MORE EASILY.","ADD CHOCOLATE TO THE CUP"],
   ["stove","TURN ON GAS","STOVE","06 / THE STOVE","Warm the milk gently.","Drag the burner to the stove. Use low heat and stay nearby.","KITCHEN SAFETY · Never leave a gas stove unattended.","TURN ON THE GAS STOVE"],
   ["warmmilk","180ml MILK","STOVE","07 / WARM THE MILK","Heat, don't boil.","Add 180ml milk to a saucepan and warm gently while stirring. Turn off the flame.","LOW HEAT · Ask for help if needed.","ADD MILK TO THE SAUCEPAN"],
   ["hotmilk","POUR WARM MILK","BOWL","08 / MELT","Make the chocolate silky.","Carefully pour warm milk into the cocoa and chocolate. Stir until smooth.","HOT CHOCOLATE BASE READY.","POUR MILK INTO THE CHOCOLATE CUP"],
   ["pour","POUR MATCHA","GLASS","09 / THE MATCHA SWIRL","Bring green and chocolate together.","Pour your whisked matcha into the hot chocolate. Stir gently or leave a green swirl.","HOT CHOCOLATE MATCHA · 4g matcha + 50ml water + 10g cocoa + 15g chocolate + 180ml milk.","POUR MATCHA INTO YOUR MUG"],
   ["mallows","MARSHMALLOWS","GLASS","10 / THE MARSHMALLOWS","Little clouds on top!","Add 4–5 mini marshmallows to the top of your hot chocolate matcha.","TOPPING IDEA · Toasted marshmallows are optional; only toast them safely away from the game/device.","ADD MARSHMALLOWS TO YOUR MUG"]
  ]},
  tiramisu:{name:"Tiramisu Matcha",steps:[
   ["matcha","4g MATCHA","BOWL","01 / THE MATCHA","Start with your green base.","Add 4g matcha to your whisking bowl.","4g matcha + 50ml warm water.","DROP MATCHA INTO THE BOWL"],
   ["water","50ml WATER","BOWL","02 / THE WATER","Make a concentrated base.","Add 50ml warm water (70–80°C).","WHISK UNTIL SMOOTH.","ADD WATER TO THE BOWL"],
   ["whisk","BAMBOO WHISK","BOWL","03 / WHISK","Whisk until silky.","Whisk in a W motion until smooth and lightly foamy.","SIFT FIRST FOR A SILKY BASE.","DRAG WHISK TO THE BOWL"],
   ["espresso","30ml ESPRESSO","GLASS","04 / COFFEE NOTE","A little coffee moment.","Add 30ml cooled espresso or strong coffee to your serving glass.","TIRAMISU NOTE · Coffee balances the creamy topping.","ADD ESPRESSO TO THE GLASS"],
   ["ice","ICE CUBES","GLASS","05 / THE CHILL","Add a little ice.","Add a few ice cubes if you want this served cold.","SKIP ICE FOR A WARMER VERSION.","DROP ICE INTO THE GLASS"],
   ["milk","100ml MILK","GLASS","06 / CREAMY LAYER","Add your milk.","Pour in 100ml chilled milk.","POUR SLOWLY FOR LAYERS.","ADD MILK TO THE GLASS"],
   ["pour","POUR MATCHA","GLASS","07 / THE GREEN","Add the matcha layer.","Slowly pour your whisked matcha into the glass.","MATCHA + COFFEE + MILK.","POUR MATCHA INTO THE GLASS"],
   ["cream","MASCARPONE CREAM","GLASS","08 / TIRAMISU CLOUD","Finish with a creamy cloud.","Add a spoonful of lightly sweetened mascarpone cream or whipped cream.","TOP WITH A DUSTING OF COCOA.","ADD CREAM ON TOP"],
   ["cocoa","COCOA DUSTING","GLASS","09 / THE FINISH","A little cocoa on top.","Dust the cream with cocoa powder and enjoy.","TIRAMISU MATCHA · 4g matcha + 50ml water + 30ml espresso + 100ml milk + cream + cocoa.","DUST COCOA ON TOP"]
  ]}
 };
 const state={recipe:"iced",done:[]};
 const artMap={matcha:"🥣",water:"💧",whisk:"🎋",pour:"🍵",ice:"🧊",milk:"🥛",stove:"🔥",warmmilk:"🥛",hotmilk:"🥛",strawberry:"🍓",berries:"🍓 🍓 🍓 🍓",sugar:"🍯",blend:"🌀",puree:"🍓",mango:"🥭",cola:"🥤",cocoa:"🍫",chocolate:"🍫",espresso:"☕",cream:"🍦",mallows:"🍡",garnish:"🍓"};
 const ingredientMeta={
  matcha:["🥣","matcha-art"],water:["💧","water-art"],whisk:["🎋","whisk-art"],pour:["🫗","pour-art"],ice:["🧊","ice-art"],milk:["🥛","milk-art"],stove:["🔥","stove-art"],warmmilk:["🥛","pan-art"],strawberry:["🍓","strawberry-whole"],berries:["🍓","strawberry-whole"],sugar:["🥄","sugar-art"],blend:["🌀","blender-action"],puree:["🍓","honey-art"],mango:["🥭","honey-art"],cola:["🥤","water-art"],cocoa:["🍫","matcha-art"],chocolate:["🍫","honey-art"],hotmilk:["🥛","pan-art"],espresso:["☕","water-art"],cream:["🍦","honey-art"],mallows:["🍡","honey-art"],garnish:["🍓","strawberry-whole"]
 };
 function current(){return recipes[state.recipe].steps[state.done.length]||null}
 function renderGlassToppings(){
  const toppings=document.querySelector("#glass-toppings");
  const done=state.done;
  const pieces=[];
  if(state.recipe==="strawberry" && done.includes("puree")) pieces.push('<span class="topper berry">🍓</span>','<span class="topper berry">🍓</span>');
  if(state.recipe==="strawberry" && done.includes("garnish")) pieces.push('<span class="topper berry garnish">🍓</span>','<span class="topper berry garnish">🍓</span>');
  if(state.recipe==="mango" && done.includes("mango")) pieces.push('<span class="topper mango-piece">🥭</span>','<span class="topper mango-piece">🥭</span>');
  if(state.recipe==="hotchoc" && done.includes("mallows")) pieces.push('<span class="topper mallow">☁</span>','<span class="topper mallow">☁</span>','<span class="topper mallow">☁</span>','<span class="topper mallow">☁</span>');
  if(state.recipe==="tiramisu" && done.includes("cream")) pieces.push('<span class="topper cream">〰</span><span class="topper cream">〰</span>');
  if(state.recipe==="tiramisu" && done.includes("cocoa")) pieces.push('<span class="topper cocoa-dust">✳ ✳ ✳</span>');
  toppings.innerHTML=pieces.join("");
  const toggle=(name,on)=>glass.classList.toggle(name,on);
  toggle("has-strawberry",state.recipe==="strawberry" && done.includes("puree"));
  toggle("has-mango",state.recipe==="mango" && done.includes("mango"));
  toggle("has-hotchoc",state.recipe==="hotchoc" && done.includes("hotmilk"));
  toggle("has-tiramisu",state.recipe==="tiramisu" && done.includes("espresso"));
  toggle("has-dietcoke",state.recipe==="dietcoke" && done.includes("cola"));
  toggle("has-warm",state.recipe==="warm" && done.includes("milk"));
  toggle("has-matcha",done.includes("pour"));
  toggle("has-milk",done.includes("milk") || done.includes("warmmilk") || done.includes("hotmilk"));
  toggle("has-ice",done.includes("ice"));
  toggle("has-cream",state.recipe==="tiramisu" && done.includes("cream"));
  const can=document.querySelector("#cola-can");
  if(can){
    const show=state.recipe==="dietcoke" && (current()?.[0]==="cola" || done.includes("cola"));
    can.classList.toggle("visible",show);
    can.classList.toggle("poured",state.recipe==="dietcoke" && done.includes("cola"));
  }
  const blender=document.querySelector("#blender-graphic");
  if(blender){
    const fruit=state.recipe==="strawberry"?"🍓 🍓 🍓 🍓":state.recipe==="mango"?"🥭 🥭 🥭":"";
    const fruitEl=blender.querySelector(".blender-fruit");
    if(fruitEl) fruitEl.textContent=fruit;
  }
 }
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
   document.querySelector("#added-ingredient-art").innerHTML="";
   renderGlassToppings();
   stove.classList.remove("visible","on");return;
  }
  kicker.textContent=s[3];title.textContent=s[4];desc.textContent=s[5];tip.textContent=s[6];hint.textContent=s[7];
  label.textContent=`STEP ${idx+1} OF ${steps.length}`;progress.style.width=`${idx/steps.length*100}%`;
  summary.textContent=`${recipes[state.recipe].name.toUpperCase()} · IN THE MAKING`;
  const scene=document.querySelector(".stage-scene");
  scene.classList.toggle("vessel-mug",["warm","hotchoc"].includes(state.recipe));
  scene.classList.toggle("vessel-coupe",state.recipe==="tiramisu");
  const art=document.querySelector("#added-ingredient-art");
  art.innerHTML=""; art.style.display="none"; art.setAttribute("aria-hidden","true");
  stove.classList.toggle("visible",s[2]==="STOVE");
  stove.classList.toggle("on",state.done.includes("stove")&&!state.done.includes("warmmilk"));
  blender.classList.toggle("visible",s[2]==="BLENDER" || state.recipe==="strawberry" && state.done.includes("blend") && !state.done.includes("puree"));
  blender.classList.toggle("filled",state.done.includes("berries"));
  blender.classList.toggle("blending",state.done.includes("blend"));
  bowl.classList.toggle("has-powder",state.done.some(x=>["matcha","cocoa","chocolate"].includes(x)));
  bowl.classList.toggle("has-water",state.done.includes("water"));
  bowl.classList.toggle("is-whisked",state.done.includes("whisk"));
  glass.classList.toggle("has-matcha",state.done.includes("pour"));
  glass.classList.toggle("has-ice",state.done.includes("ice"));
  glass.classList.toggle("has-milk",state.done.includes("milk")||state.done.includes("warmmilk")||state.done.includes("hotmilk"));
  renderGlassToppings();
 }
 function add(id,targetName=null){
  const s=current();if(!s)return;
  const expectedTarget=s[2];
  if(id!==s[0] || (targetName && targetName!==expectedTarget)){
   feedback.textContent="Almost! Follow the highlighted ingredient and drop it at the named station ✳";return;
  }
  playSound(id);
  state.done.push(id);
  const scene=document.querySelector(".stage-scene");
  scene.classList.remove("action-pop"); void scene.offsetWidth; scene.classList.add("action-pop");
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
 recipeButtons.forEach(btn=>btn.addEventListener("click",()=>{playSound("complete");state.recipe=btn.dataset.recipe;state.done=[];recipeButtons.forEach(b=>b.classList.toggle("active",b===btn));bowl.className="bowl-graphic";glass.className="glass-graphic";stove.className="stove-graphic";blender.className="blender-graphic";feedback.textContent="New recipe selected! Follow the illustrated steps.";render();}));
 document.querySelectorAll(".drink-tab").forEach(btn=>btn.addEventListener("click",()=>{
   const chosen=btn.dataset.drink==="hot"?"warm":"iced";
   state.recipe=chosen;state.done=[];
   recipeButtons.forEach(b=>b.classList.toggle("active",b.dataset.recipe===chosen));
   document.querySelectorAll(".drink-tab").forEach(b=>b.classList.toggle("active",b===btn));
   bowl.className="bowl-graphic";glass.className="glass-graphic";stove.className="stove-graphic";blender.className="blender-graphic";
   feedback.textContent=chosen==="warm"?"Warm matcha station ready — let's heat the milk gently.":"Iced matcha station ready — let's build your glass.";
   render();
 }));
 document.querySelector("#reset-game").addEventListener("click",()=>{playSound("complete");state.done=[];bowl.className="bowl-graphic";glass.className="glass-graphic";stove.className="stove-graphic";blender.className="blender-graphic";feedback.textContent="Fresh start! Let's make it again.";render();});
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
