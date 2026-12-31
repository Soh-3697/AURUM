const products = [
 {id:1,name:"Sculpted Evening Clutch",category:"accessories",price:28500,tag:"BESTSELLER",desc:"Accessories",image:"https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=700&q=80"},
 {id:2,name:"Golden Hour Candle Set",category:"gifts",price:18500,tag:"NEW",desc:"Gifts",image:"https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=80"},
 {id:3,name:"Pearl Accent Earrings",category:"accessories",price:12500,tag:"",desc:"Accessories",image:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=700&q=80"},
 {id:4,name:"Celebration Table Runner",category:"events",price:22000,tag:"EVENT EDIT",desc:"Event essentials",image:"https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=700&q=80"},
 {id:5,name:"The Keepsake Gift Box",category:"gifts",price:24000,tag:"GIFT READY",desc:"Gifts",image:"https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=700&q=80"},
 {id:6,name:"Champagne Glass Pair",category:"events",price:16000,tag:"",desc:"Event essentials",image:"https://images.unsplash.com/photo-1513558161293-c bef?auto=format&fit=crop&w=700&q=80".replace("c bef","cbef")},
 {id:7,name:"Minimal Gold Cuff",category:"accessories",price:19500,tag:"",desc:"Accessories",image:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=700&q=80"},
 {id:8,name:"Signature Welcome Sign",category:"events",price:32000,tag:"EVENT EDIT",desc:"Event essentials",image:"https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=700&q=80"}
];
let cart = JSON.parse(localStorage.getItem("aurumCart") || "[]");
let activeCategory = "all";
const $ = id => document.getElementById(id);
const money = n => "₦" + n.toLocaleString("en-NG");
function saveCart(){localStorage.setItem("aurumCart",JSON.stringify(cart));renderCart()}
function showToast(message){$("toast").textContent=message;$("toast").classList.add("show");clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>$("toast").classList.remove("show"),2400)}
function renderProducts(){
 let list=products.filter(p=>(activeCategory==="all"||p.category===activeCategory));
 const term=$("searchInput").value.trim().toLowerCase();
 if(term) list=list.filter(p=>(p.name+" "+p.category).toLowerCase().includes(term));
 const sort=$("sortSelect").value;
 if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);
 $("productGrid").innerHTML=list.length?list.map(p=>`<article class="product-card"><div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80'">${p.tag?`<span class="product-tag">${p.tag}</span>`:""}<button class="quick-add" data-add="${p.id}">ADD TO BAG +</button></div><div class="product-info"><h3>${p.name}</h3><div class="product-meta"><span>${p.desc}</span><span class="product-price">${money(p.price)}</span></div></div></article>`).join(""):`<p class="empty-cart">No pieces match that search. Try another term.</p>`;
}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart();showToast("Added to your bag.");}
function renderCart(){
 const count=cart.reduce((s,x)=>s+x.qty,0),total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);
 $("cartCount").textContent=count;$("drawerCount").textContent=`(${count})`;$("subtotal").textContent=money(total);$("modalTotal").textContent=money(total);
 $("cartItems").innerHTML=cart.length?cart.map(x=>{const p=products.find(y=>y.id===x.id);return `<div class="cart-item"><img src="${p.image}" alt=""><div><h4>${p.name}</h4><p>${money(p.price)}</p><div class="quantity"><button data-qty="${p.id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${x.qty}</span><button data-qty="${p.id}" data-change="1" aria-label="Increase quantity">+</button></div></div><button class="remove-item" data-remove="${p.id}" aria-label="Remove ${p.name}">×</button></div>`}).join(""):`<p class="empty-cart">Your bag is waiting for something special.</p>`;
}
function openCart(){$("cartDrawer").classList.add("open");$("backdrop").classList.add("show")}
function closeCart(){$("cartDrawer").classList.remove("open");$("backdrop").classList.remove("show")}
$("productGrid").addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b)addToCart(Number(b.dataset.add))});
$("cartItems").addEventListener("click",e=>{const q=e.target.closest("[data-qty]"),r=e.target.closest("[data-remove]");if(q){const item=cart.find(x=>x.id===Number(q.dataset.qty));item.qty+=Number(q.dataset.change);if(item.qty<=0)cart=cart.filter(x=>x!==item);saveCart()}if(r){cart=cart.filter(x=>x.id!==Number(r.dataset.remove));saveCart()}});
$("filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts()});
$("sortSelect").addEventListener("change",renderProducts);
$("cartOpen").addEventListener("click",openCart);$("cartClose").addEventListener("click",closeCart);$("backdrop").addEventListener("click",closeCart);
$("checkoutButton").addEventListener("click",()=>{if(!cart.length){showToast("Your bag is empty.");return}closeCart();$("checkoutModal").classList.add("show")});
$("modalClose").addEventListener("click",()=>$("checkoutModal").classList.remove("show"));
$("checkoutModal").addEventListener("click",e=>{if(e.target===$("checkoutModal"))$("checkoutModal").classList.remove("show")});
$("checkoutForm").addEventListener("submit",e=>{e.preventDefault();const data=new FormData(e.target);const order={reference:"AUR-"+Date.now().toString().slice(-7),name:data.get("name"),email:data.get("email"),items:cart.map(x=>({product:products.find(p=>p.id===x.id).name,quantity:x.qty})),total:cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0),notes:data.get("notes")};const orders=JSON.parse(localStorage.getItem("aurumOrders")||"[]");orders.push(order);localStorage.setItem("aurumOrders",JSON.stringify(orders));cart=[];saveCart();e.target.reset();$("checkoutModal").classList.remove("show");showToast(`Demo order ${order.reference} created.`)});
$("searchToggle").addEventListener("click",()=>{$("searchPanel").classList.add("open");$("searchInput").focus()});$("searchClose").addEventListener("click",()=>{$("searchPanel").classList.remove("open");$("searchInput").value="";renderProducts()});$("searchInput").addEventListener("input",renderProducts);
$("newsletterForm").addEventListener("submit",e=>{e.preventDefault();const email=$("newsletterEmail").value;const list=JSON.parse(localStorage.getItem("aurumSubscribers")||"[]");if(!list.includes(email))list.push(email);localStorage.setItem("aurumSubscribers",JSON.stringify(list));e.target.reset();showToast("You're on the list — thank you.")});
$("menuToggle").addEventListener("click",()=>$("mainNav").classList.toggle("open"));document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>$("mainNav").classList.remove("open")));
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeCart();$("checkoutModal").classList.remove("show");$("searchPanel").classList.remove("open")}});
$("year").textContent=new Date().getFullYear();renderProducts();renderCart();
