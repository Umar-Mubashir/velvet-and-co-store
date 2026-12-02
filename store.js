// Velvet & Co starter storefront. Replace the sample products and WhatsApp number before launch.
const WHATSAPP_NUMBER = "923XXXXXXXXX"; // International format, digits only; replace with your business number.
const products = [
  {id:1,name:"The Solace Hoops",category:"Earrings",price:2490,description:"A quiet statement for every day.",symbol:"○"},
  {id:2,name:"The Lumière Chain",category:"Necklaces",price:3290,description:"An understated finishing touch.",symbol:"◇"},
  {id:3,name:"The Dune Cuff",category:"Bracelets",price:2790,description:"Sculptural simplicity, made wearable.",symbol:"∩"},
  {id:4,name:"The Muse Drops",category:"Earrings",price:2990,description:"A little movement, a lot of character.",symbol:"◌"},
  {id:5,name:"The Everyday Pendant",category:"Necklaces",price:3490,description:"The piece you'll reach for first.",symbol:"✧"},
  {id:6,name:"The Arc Bracelet",category:"Bracelets",price:2190,description:"Clean lines with a soft glow.",symbol:"⌒"}
];
let cart = [];
const money = n => "Rs " + n.toLocaleString("en-PK");
const grid = document.getElementById("productGrid");
function renderProducts(filter="All"){
  grid.innerHTML="";
  products.filter(p=>filter==="All"||p.category===filter).forEach(p=>{
    const card=document.createElement("article");
    card.innerHTML=`<div class="product-image"><span class="product-placeholder">${p.symbol}</span></div><div class="product-info"><div><h3>${p.name}</h3><p>${p.description}</p><button class="add-button" data-add="${p.id}">ADD TO BAG +</button></div><span class="price">${money(p.price)}</span></div>`;
    grid.appendChild(card);
  });
}
document.getElementById("filters").addEventListener("click",e=>{
  const b=e.target.closest("[data-filter]");if(!b)return;
  document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderProducts(b.dataset.filter);
});
grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const id=Number(b.dataset.add);const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});renderCart();openCart();});
function renderCart(){
  document.getElementById("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);
  const wrap=document.getElementById("cartItems");
  if(!cart.length){wrap.innerHTML='<p class="empty">Your bag is waiting for something lovely.</p>';}
  else wrap.innerHTML=cart.map(x=>{const p=products.find(y=>y.id===x.id);return `<div class="cart-row"><span>${p.name}<br><small>${x.qty} × ${money(p.price)}</small></span><span>${money(p.price*x.qty)} <button data-remove="${p.id}">Remove</button></span></div>`}).join("");
  document.getElementById("subtotal").textContent=money(cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0));
}
document.getElementById("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(!b)return;cart=cart.filter(x=>x.id!==Number(b.dataset.remove));renderCart();});
const drawer=document.getElementById("cartDrawer"),overlay=document.getElementById("overlay");
function openCart(){drawer.classList.add("open");overlay.classList.add("show");}
function closeCart(){drawer.classList.remove("open");overlay.classList.remove("show");}
document.getElementById("openCart").onclick=openCart;document.getElementById("closeCart").onclick=closeCart;overlay.onclick=closeCart;
document.getElementById("checkoutButton").onclick=()=>{if(!cart.length){alert("Your bag is empty.");return;}closeCart();document.getElementById("checkoutDialog").showModal();};
document.getElementById("closeCheckout").onclick=()=>document.getElementById("checkoutDialog").close();
document.getElementById("checkoutForm").addEventListener("submit",e=>{
  e.preventDefault();
  if(WHATSAPP_NUMBER.includes("X")){alert("Please add your WhatsApp business number in store.js before testing checkout.");return;}
  const data=Object.fromEntries(new FormData(e.target).entries());
  const lines=cart.map(x=>{const p=products.find(y=>y.id===x.id);return `${p.name} × ${x.qty} — ${money(p.price*x.qty)}`});
  const total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);
  const msg=`Hello Velvet & Co! I'd like to place an order:\n\n${lines.join("\n")}\n\nSubtotal: ${money(total)}\n\nName: ${data.name}\nPhone: ${data.phone}\nAddress: ${data.address}\nCity: ${data.city}\nPayment: ${data.payment}\n\nPlease confirm availability, delivery charges and next steps.`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,"_blank");
});
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();