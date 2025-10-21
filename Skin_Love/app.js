 // SKIN CARE - app.js
// Catálogo inicial
const products = [
  {id:1, title:'Espuma Limpiadora', price:35000, category:'limpieza', img:'img/espumi.png', desc:'Limpia profundamente sin resecar. Ideal para uso diario.'},
  {id:2, title:'Sérum Extra Hidratante', price:72000, category:'hidratacion', img:'img/SERUM.PNG', desc:'Ilumina y brinda una extra hidratacion a los rostros de piel seca.'},
  {id:3, title:'Crema Hidratante', price:48000, category:'hidratacion', img:'img/cremas.PNG', desc:'Hidratación de larga duración con ingredientes naturales.'},
  {id:4, title:'Protector Solar 50', price:61000, category:'tratamiento', img:'img/bloqueador solar.PNG', desc:'Protección alta, sin sensación grasosa y alta duración.'},
  {id:5, title:'Mascarilla Arcilla', price:15000, category:'hidratacion', img:'img/mascarilla arcilla.JPG', desc:'Desintoxica y regenera la piel del rostro.'},
  {id:6, title:'Mascarilla Linaza', price:12000, category:'tratamiento', img:'img/mascarilla linaza.PNG', desc:'Reduce la inflamación, mejora la elasticidad y fiermeza de la piel.'},
  {id:7, title:'Jabon Cafe', price:32000, category:'tratamiento', img:'img/jabon cafe.JPG', desc:'Protege la piel del evegecimiento rapido, tambien ayuda a exfoliar y desinflama'},
  {id:8, title:'Exfoliante', price:44500, category:'limpieza', img:'img/exfoliante.PNG', desc:'Elimina las celulas muertas, la suciedad a profundidad y mejora la textura.'},
  {id:9, title:'Serum Para Manchas', price:37900, category:'tratamiento', img:'img/lim.PNG', desc:'Va retirando las manchas con forme van pasando los dias y ayuda a evitarlas por el sol o acne.'}, 
  {id:10, title:'Mascarilla Aloe Vera', price:9500, category:'hidratacion', img:'img/mascarilla.PNG', desc:'Binda extra hidratación.'},
  {id:11, title:'Agua de rosas', price:28000, category:'hidratacion', img:'img/agua de rosas.PNG', desc:'Hidrata, calma la piel y equilibra el PH.'},
  {id:12, title:'Crema Antimanchas', price:37000, category:'tratamiento', img:'img/crem.PNG', desc:'Solamente para uso nocturno, retira las manchas creadas por el sol.'},
  {id:13, title:'Aceite Limpiador', price:22000, category:'limpieza', img:'img/aceite desmaquillante.PNG', desc:'Desmaquilla a profundidad sin irritar el rostro,retira el exceso de sebo y la suciedad.'},
  {id:14, title:'Serum para pestañas', price:13000, category:'hidratacion', img:'img/serum pesta.PNG', desc:'Nutre e hidrata las pestañas y ayuda a estimular el crecimiento.'},
  {id:15, title:'Jabon Liquido', price:21900, category:'limpieza', img:'img/jabon liquido.PNG', desc:'Elimina el exceso de grasa, la suciedad y las impurezas del rostro.'},
  {id:16, title:'Tonico', price:28000, category:'hidratante', img:'img/tonico.PNG', desc:'Hidrata, refrezca y prepara la piel para mejor absorción.'},

];

// Carrito: array persistido en localStorage
let cart = JSON.parse(localStorage.getItem('skincare_cart') || '[]');
const cartCountEl = document.getElementById('cart-count');
const cartListEl = document.getElementById('cart-list');
const cartTotalEl = document.getElementById('cart-total');
const cartPanel = document.getElementById('cart-panel');

function saveCart(){ localStorage.setItem('skincare_cart', JSON.stringify(cart)); renderCart(); }

function addToCart(id){
  const p = products.find(x=>x.id===id);
  if(!p) return;
  const found = cart.find(x=>x.id===id);
  if(found){ found.qty += 1; } else { cart.push({id:p.id, title:p.title, price:p.price, img:p.img, qty:1}); }
  saveCart();
  flashAdd();
}

function removeFromCart(id){ cart = cart.filter(x=>x.id!==id); saveCart(); }
function changeQty(id, delta){ const it = cart.find(x=>x.id===id); if(!it) return; it.qty += delta; if(it.qty<1) removeFromCart(id); saveCart(); }
function emptyCart(){ cart = []; saveCart(); }

function renderCart(){
  cartListEl.innerHTML='';
  let total = 0;
  cart.forEach(item=>{
    total += item.price * item.qty;
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <img src="${item.img}" alt="${item.title}">
      <div style="flex:1">
        <strong>${item.title}</strong>
        <div style="display:flex;gap:8px;align-items:center;margin-top:6px">
          <small>$${item.price.toLocaleString()}</small>
          <small> · Cant: ${item.qty}</small>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px">
        <button class="btn" onclick="changeQty(${item.id},1)">+</button>
        <button class="btn secondary" onclick="changeQty(${item.id},-1)">-</button>
        <button style="background:none;border:none;color:#d33;cursor:pointer" onclick="removeFromCart(${item.id})">Eliminar</button>
      </div>
    `;
    cartListEl.appendChild(div);
  });
  cartCountEl.textContent = cart.reduce((s,i)=>s+i.qty,0);
  cartTotalEl.textContent = `$${total.toLocaleString()}`;
}

function checkout(){ if(cart.length===0){ alert('Tu carrito está vacío'); return; } alert('Pago simulado. Total: '+cartTotalEl.textContent); }

function flashAdd(){
  const btn = document.getElementById('open-cart');
  if(btn) btn.animate([{transform:'scale(1)'},{transform:'scale(1.06)'}],{duration:180,iterations:2});
}

// Render de productos (cards)
const grid = document.getElementById('product-grid');
function renderProducts(list = products){
  grid.innerHTML = '';
  list.forEach(p=>{
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.title}">
      <h4>${p.title}</h4>
      <p class="muted">${p.desc}</p>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-top:6px">
        <strong>$${p.price.toLocaleString()}</strong>
        <div style="display:flex;gap:8px">
          <button class="btn" onclick="addToCart(${p.id})">Agregar</button>
          <button class="btn secondary" onclick="openProduct(${p.id})">Ver</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

function openProduct(id){
  const p = products.find(x=>x.id===id);
  if(!p) return;
  const modal = document.createElement('div');
  modal.style.position='fixed'; modal.style.inset='0'; modal.style.background='rgba(0,0,0,0.5)'; modal.style.display='flex'; modal.style.alignItems='center'; modal.style.justifyContent='center'; modal.style.zIndex=3000;
  modal.innerHTML = `
    <div style="width:min(880px,94%);background:white;padding:18px;border-radius:12px;">
      <div style="display:flex;gap:12px;align-items:center">
        <img src="${p.img}" style="width:200px;height:150px;object-fit:cover;border-radius:8px">
        <div style="flex:1">
          <h3>${p.title}</h3>
          <p class="muted">${p.desc}</p>
          <p><strong>$${p.price.toLocaleString()}</strong></p>
          <div style="display:flex;gap:8px;margin-top:8px">
            <button class="btn" onclick="addToCart(${p.id});document.body.removeChild(modal)">Agregar al carrito</button>
            <button class="btn secondary" onclick="document.body.removeChild(modal)">Cerrar</button>
          </div>
        </div>
      </div>
    </div>
  `;
  modal.addEventListener('click', e=>{ if(e.target===modal) document.body.removeChild(modal); });
  document.body.appendChild(modal);
}

// Filtrado por categoría
function filterCategory(cat){ if(cat==='todos') renderProducts(products); else renderProducts(products.filter(p=>p.category===cat)); }

// Carousel simple
(function carouselInit(){
  const slides = Array.from(document.querySelectorAll('#carousel img'));
  const dots = document.getElementById('dots');
  if(!slides.length) return;
  let idx = 0;
  slides.forEach((s,i)=>{ const d = document.createElement('div'); d.className='dot'; if(i===0) d.classList.add('active'); d.addEventListener('click',()=>show(i)); dots.appendChild(d); });
  function show(i){ slides[idx].style.display='none'; dots.children[idx].classList.remove('active'); idx = i; slides[idx].style.display='block'; dots.children[idx].classList.add('active'); }
  setInterval(()=>{ show((idx+1)%slides.length); },4200);
})();

// UI interactions
document.getElementById('open-cart').addEventListener('click', ()=>{ cartPanel.classList.toggle('visible'); });
window.addEventListener('load', ()=>{ renderProducts(); renderCart(); });