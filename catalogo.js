const PRODUCTS = [
  { id: 1, name: 'Olla de Carne', price: 3500, desc: 'Sopa tradicional con yuca, elote, carne y vegetales frescos.', img: 'https://th.bing.com/th/id/OSK.7ed61222fbf9b624268c6bc4070459f1?w=194&h=151&rs=2&qlt=80&o=6&cdv=1&cb=12&dpr=1.3&pid=16.1' },
  { id: 2, name: 'Casado Guanacasteco', price: 4000, desc: 'Arroz, frijoles, plátano maduro, carne y ensalada.', img: 'https://th.bing.com/th/id/OIP.5QSUjNdYTf9TYD42Y09A6gHaFZ?w=257&h=188&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3' },
  { id: 3, name: 'Tamal de Elote', price: 1500, desc: 'Suave mezcla de maíz tierno envuelto en hojas de elote.', img: 'https://th.bing.com/th/id/OIP.zA__QnL81Q9269_oaeB-tQHaED?w=315&h=180&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3' },
  // ... agrega el resto de los productos
];

const formatColones = n => `₡${Number(n).toLocaleString('es-CR')}`;

let cartItems = JSON.parse(localStorage.getItem('cart')) || [];

const productsEl = document.getElementById('products');
const cartEl = document.getElementById('cart');
const cartItemsContainer = document.getElementById('cartItems');
const subtotalEl = document.getElementById('subtotal');
const cartButton = document.getElementById('cartToggle');
const closeCartBtn = document.getElementById('closeCart');
const checkoutBtn = document.getElementById('checkoutBtn');
const modal = document.getElementById('modal');
const closeModalBtn = document.getElementById('closeModal');
const confirmOrderBtn = document.getElementById('confirmOrder');
const orderSummary = document.getElementById('orderSummary');

// ===== RENDER PRODUCTOS =====
function renderProducts(list) {
  productsEl.innerHTML = '';
  list.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}" class="product-image">
      <div class="product-media">${p.name}</div>
      <div>${p.desc}</div>
      <div class="product-price">${formatColones(p.price)}</div>
      <button class="btn primary" onclick="addToCart(${p.id})">Agregar</button>
    `;
    productsEl.appendChild(card);
  });
}

// ===== CARRITO =====
function addToCart(id) {
  const prod = PRODUCTS.find(p => p.id === id);
  if (!prod) return;
  const existing = cartItems.find(item => item.id === id);
  if (existing) existing.quantity += 1;
  else cartItems.push({ ...prod, quantity: 1 });
  saveCart();
  renderCart();
  openCart();
}

function removeFromCart(id) {
  cartItems = cartItems.filter(item => item.id !== id);
  saveCart();
  renderCart();
}

function changeQty(id, delta) {
  const item = cartItems.find(i => i.id === id);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) removeFromCart(id);
  saveCart();
  renderCart();
}

function renderCart() {
  cartItemsContainer.innerHTML = '';
  if (cartItems.length === 0) {
    cartItemsContainer.innerHTML = '<p style="color:gray">Tu carrito está vacío</p>';
  } else {
    cartItems.forEach(it => {
      const div = document.createElement('div');
      div.className = 'cart-item';
      div.innerHTML = `
        <div>
          <strong>${it.name}</strong><br>
          <small>${formatColones(it.price)}</small>
        </div>
        <div>
          <button class="qty-btn" onclick="changeQty(${it.id},-1)">-</button>
          ${it.quantity}
          <button class="qty-btn" onclick="changeQty(${it.id},1)">+</button>
          <button class="qty-btn" style="background:#c0392b" onclick="removeFromCart(${it.id})">✕</button>
        </div>
      `;
      cartItemsContainer.appendChild(div);
    });
  }
  subtotalEl.textContent = formatColones(cartItems.reduce((s,i)=>s+i.price*i.quantity,0));
}

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cartItems));
}

// ===== MODAL =====
function openModal() { modal.style.display = 'grid'; }
function closeModal() { modal.style.display = 'none'; }

function checkout() {
  if (cartItems.length === 0) return alert('Tu carrito está vacío');
  orderSummary.innerHTML = cartItems.map(it => `${it.name} x${it.quantity} — ${formatColones(it.price*it.quantity)}`).join('<br>') +
    `<hr><strong>Total: ${formatColones(cartItems.reduce((s,i)=>s+i.price*i.quantity,0))}</strong>`;
  openModal();
}

function confirmOrder() {
  alert('¡Pedido confirmado! Gracias por apoyar la gastronomía guanacasteca.');
  cartItems = [];
  saveCart();
  renderCart();
  closeModal();
  closeCart();
}

// ===== CART TOGGLE =====
function openCart() { cartEl.style.display = 'flex'; }
function closeCart() { cartEl.style.display = 'none'; }

// ===== EVENTOS =====
cartButton.addEventListener('click', ()=>cartEl.style.display = cartEl.style.display==='flex'?'none':'flex');
closeCartBtn.addEventListener('click', closeCart);
checkoutBtn.addEventListener('click', checkout);
closeModalBtn.addEventListener('click', closeModal);
confirmOrderBtn.addEventListener('click', confirmOrder);

window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.changeQty = changeQty;

function renderProducts() {
  productsEl.innerHTML = '';
  PRODUCTS.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}" class="product-image">
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <p>${formatColones(p.price)}</p>
      <button class="btn primary">Agregar</button>
    `;
    card.querySelector('button').addEventListener('click', () => addToCart(p.id));
    productsEl.appendChild(card);
  });
}
