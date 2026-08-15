const WHATSAPP = "21650176163"; // Remplace par ton numéro WhatsApp, ex: 216XXXXXXXX
const LINKS = { instagram: "https://www.instagram.com/luna._._.crochet/"};

const products = [
  {id:1,name:"Granny Square Cardigan",cat:"cardigans",price:85,emoji:"🧥",desc:"Cardigan fait main"},
  {id:2,name:"Crochet Tote Bag",cat:"bags",price:45,emoji:"👜",desc:"Sac pratique & élégant"},
  {id:3,name:"Mini Flower Bag",cat:"bags",price:38,emoji:"🌸",desc:"Petit sac fleuri"},
  {id:4,name:"Crochet Headband",cat:"accessories",price:18,emoji:"🎀",desc:"Accessoire doux"},
  {id:5,name:"Heart Granny Square",cat:"accessories",price:12,emoji:"❤️",desc:"Pièce décorative"},
  {id:6,name:"Soft Crochet Scarf",cat:"accessories",price:32,emoji:"🧣",desc:"Écharpe douce"},
  {id:7,name:"Classic Crochet Cardigan",cat:"cardigans",price:95,emoji:"🤍",desc:"Modèle classique"},
  {id:8,name:"Everyday Crochet Bag",cat:"bags",price:42,emoji:"👝",desc:"Sac du quotidien"}
];

let cart = JSON.parse(localStorage.getItem("lunaCart") || "[]");
const productsEl = document.getElementById("products");

function renderProducts(filter="all"){
  productsEl.innerHTML = products.filter(p=>filter==="all"||p.cat===filter).map(p=>`
    <article class="product-card" onclick="addToCart(${p.id})">
      <div class="product-img">${p.emoji}</div>
      <div class="product-info"><h3>${p.name}</h3><p>${p.desc}</p><div class="price">${p.price} DT</div></div>
    </article>`).join("");
}
function save(){localStorage.setItem("lunaCart",JSON.stringify(cart));renderCart();}
function addToCart(id){const p=products.find(x=>x.id===id);cart.push(p);save();openCart();}
function renderCart(){
  document.getElementById("cartCount").textContent=cart.length;
  const el=document.getElementById("cartItems");
  el.innerHTML=cart.length?cart.map((p,i)=>`<div class="cart-item"><span>${p.emoji} ${p.name}<br><small>${p.price} DT</small></span><button class="remove" onclick="removeItem(${i})">Supprimer</button></div>`).join(""):"<p style='padding:25px 0;font-size:12px;color:#888'>Ton panier est vide.</p>";
  document.getElementById("cartTotal").textContent=cart.reduce((s,p)=>s+p.price,0)+" DT";
}
function removeItem(i){cart.splice(i,1);save();}
function openCart(){document.getElementById("cartPanel").classList.add("open");document.getElementById("overlay").classList.add("show");}
function closeCart(){document.getElementById("cartPanel").classList.remove("open");document.getElementById("overlay").classList.remove("show");}

document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderProducts(b.dataset.filter)}));
document.getElementById("cartBtn").onclick=openCart;
document.getElementById("closeCart").onclick=closeCart;
document.getElementById("overlay").onclick=closeCart;
document.querySelector(".menu-btn").onclick=()=>document.querySelector(".nav").classList.toggle("open");
document.querySelectorAll(".nav a").forEach(a=>a.onclick=()=>document.querySelector(".nav").classList.remove("open"));

document.getElementById("orderBtn").onclick=()=>{
  if(!cart.length){alert("Ton panier est vide.");return}
  const lines=cart.map(p=>`• ${p.name} — ${p.price} DT`).join("\n");
  const total=cart.reduce((s,p)=>s+p.price,0);
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Bonjour Luna Crochet 🌸\nJe souhaite commander :\n"+lines+"\nTotal : "+total+" DT")}`,"_blank");
};

document.getElementById("customForm").addEventListener("submit",e=>{
  e.preventDefault();
  const msg=`Bonjour Luna Crochet 🌸\nJe souhaite une création sur mesure.\nNom : ${name.value}\nType : ${type.value}\nCouleur : ${color.value||"Non précisée"}\nTaille : ${size.value||"Non précisée"}\nIdée : ${message.value}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`,"_blank");
});

document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("instagramLink").href=LINKS.instagram;
document.getElementById("facebookLink").href=LINKS.facebook;
document.getElementById("whatsappLink").href=`https://wa.me/${WHATSAPP}`;
renderProducts();renderCart();