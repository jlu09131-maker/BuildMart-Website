const PRODUCTS = [
  {id:1,name:'UltraTech Cement (50kg)',category:'Structural',price:380,unit:'per bag',img:'Gemini_Generated_Image_zh9x3bzh9x3bzh9x.png'},
  {id:2,name:'Tata Tiscon TMT 12mm',category:'Structural',price:3850,unit:'per piece',img:'Gemini_Generated_Image_b26x7tb26x7tb26x.png'},
  {id:3,name:'Red Clay Brick',category:'Structural',price:12,unit:'per piece',img:'Gemini_Generated_Image_w2b388w2b388w2b3.png'},
  {id:4,name:'Asian Paints Emulsion',category:'Finishes',price:650,unit:'per liter',img:'asian-paints-apcolite-premium-emulsion-paint-500x500.webp'},
  {id:5,name:'Astral CPVC Pipe 1"',category:'Plumbing',price:450,unit:'per 3m',img:'GettyImages-1077073172-962bef4821ef4b539eea70758bbdddf2.jpg'},
  {id:6,name:'Philips 12W LED',category:'Electrical',price:180,unit:'per piece',img:'rsoDdwf9rj-Philips-Essential-Led-bulb-e27-02.jpg'},
  {id:7,name:'JK Cement (50kg)',category:'Structural',price:370,unit:'per bag',img:'jk-cement-50kg.jpg'},
  {id:8,name:'Shree Cement (50kg)',category:'Structural',price:395,unit:'per bag',img:'shree-cement-50kg.jpg'},
  {id:9,name:'Hollow Concrete Block',category:'Structural',price:60,unit:'per piece',img:'concrete-block.jpg'},
  {id:10,name:'Mild Steel Rod 8mm',category:'Structural',price:2900,unit:'per piece',img:'ms-rod-8mm.jpg'},
  {id:11,name:'Good Earth Red Bricks (Pack 100)',category:'Structural',price:950,unit:'per pack',img:'bricks-pack-100.jpg'},

  {id:12,name:'Berger Exterior Emulsion',category:'Finishes',price:680,unit:'per liter',img:'berger-exterior.jpg'},
  {id:13,name:'Dulux Weathershield',category:'Finishes',price:720,unit:'per liter',img:'dulux-weathershield.jpg'},
  {id:14,name:'Putty (20kg)',category:'Finishes',price:420,unit:'per bag',img:'wall-putty-20kg.jpg'},
  {id:15,name:'Tile Adhesive (20kg)',category:'Finishes',price:350,unit:'per bag',img:'tile-adhesive-20kg.jpg'},
  {id:16,name:'Vitrified Floor Tile 600x600',category:'Finishes',price:1200,unit:'per piece',img:'vitrified-tile-600x600.jpg'},

  {id:17,name:'CPVC Elbow 90° 1/2"',category:'Plumbing',price:25,unit:'per piece',img:'cpvc-elbow-12.jpg'},
  {id:18,name:'PVC Waste Pipe 75mm',category:'Plumbing',price:220,unit:'per meter',img:'pvc-waste-75mm.jpg'},
  {id:19,name:'Bib Cock (Brass)',category:'Plumbing',price:450,unit:'per piece',img:'bib-cock-brass.jpg'},
  {id:20,name:'Sanitaryware - Wash Basin',category:'Plumbing',price:2400,unit:'per piece',img:'wash-basin.jpg'},
  {id:21,name:'PPR Pipe 20mm (per meter)',category:'Plumbing',price:90,unit:'per meter',img:'ppr-pipe-20mm.jpg'},

  {id:22,name:'Havells 6A MCB',category:'Electrical',price:320,unit:'per piece',img:'havells-mcb-6a.jpg'},
  {id:23,name:'Anchor 3-Plate Socket',category:'Electrical',price:120,unit:'per piece',img:'anchor-socket-3.jpg'},
  {id:24,name:'Finolex 2.5 sqmm PVC Wire (per meter)',category:'Electrical',price:22,unit:'per meter',img:'finolex-2-5.jpg'},
  {id:25,name:'Ceiling Fan 1200mm',category:'Electrical',price:2400,unit:'per piece',img:'ceiling-fan-1200.jpg'},
  {id:26,name:'LED Panel Light 18W',category:'Electrical',price:950,unit:'per piece',img:'led-panel-18w.jpg'},

  // extra mixed items still within existing categories for UI consistency
  {id:27,name:'Steel TMT 10mm (per piece)',category:'Structural',price:3150,unit:'per piece',img:'tmt-10mm.jpg'},
  {id:28,name:'Exterior Primer 5L',category:'Finishes',price:1750,unit:'per can',img:'exterior-primer-5l.jpg'},
  {id:29,name:'Angle Valve (Brass)',category:'Plumbing',price:320,unit:'per piece',img:'angle-valve.jpg'},
  {id:30,name:'Distribution Board (4 way)',category:'Electrical',price:1850,unit:'per piece',img:'distribution-board-4way.jpg'}
];

const state = { cart: [], activeCategory: 'All', query: '', activeTab: 'home' };

function formatINR(n){ return '₹' + n.toLocaleString('en-IN'); }
function el(id){ return document.getElementById(id); }

function navigateTo(tab){
  state.activeTab = tab;

  document.querySelectorAll('.navBtn').forEach(b => {
    b.classList.toggle('active', b.dataset.target === tab);
  });
  render(); 
}


function render(){
  if(state.activeTab === 'home') renderHome();
  else if(state.activeTab === 'cart') renderCartPage();
  else if(state.activeTab === 'contact') renderContactPage();
  updateCartCount();
}

function renderHome(){
  const main = el('main');

  const categoriesHtml = `
    <div style="margin-bottom:12px;display:flex;gap:8px;flex-wrap:wrap">
      <button class="catBtn" data-cat="All">All</button>
      <button class="catBtn" data-cat="Structural">Structural</button>
      <button class="catBtn" data-cat="Finishes">Finishes</button>
      <button class="catBtn" data-cat="Plumbing">Plumbing</button>
      <button class="catBtn" data-cat="Electrical">Electrical</button>
    </div>
  `;

  let filtered = PRODUCTS.slice();
  if(state.activeCategory !== 'All') filtered = filtered.filter(p => p.category === state.activeCategory);
  if(state.query) {
    const q = state.query.toLowerCase();
    filtered = filtered.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  }

  let productsHtml = '';
  if(filtered.length === 0) {
    productsHtml = `<p style="color:#6b7280">No products found.</p>`;
  } else {
    productsHtml = '<div class="grid">';
    filtered.forEach(p => {
      productsHtml += `
        <div class="card">
          <img src="${p.img}" alt="${p.name}">
          <h3>${p.name}</h3>
          <p class="small">${p.category} • ${p.unit}</p>
          <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center">
            <div class="price">${formatINR(p.price)}</div>
            <button class="btn" onclick="addToCart(${p.id})">Add</button>
          </div>
        </div>
      `;
    });
    productsHtml += '</div>';
  }

  main.innerHTML = `
    <h2 id="title">Featured Materials</h2>
    ${categoriesHtml}
    ${productsHtml}
  `;

  document.querySelectorAll('.catBtn').forEach(b => {
    b.addEventListener('click', (e) => {
      document.querySelectorAll('.catBtn').forEach(x => x.style.background = '');
      e.target.style.background = '#e6e1d9';
      state.activeCategory = e.target.dataset.cat;
      renderHome();
    });
  });

  const searchInput = el('search');
  searchInput.value = state.query;
  searchInput.oninput = (e) => { state.query = e.target.value; renderHome(); };
}

function renderCartPage(){
  const main = el('main');
  if(state.cart.length === 0){
    main.innerHTML = `
      <h2>Your Cart</h2>
      <div class="cart-page">
        <p>Your cart is empty.</p>
        <button class="btn" onclick="navigateTo('home')">Start Shopping</button>
      </div>
    `;
    return;
  }

  let itemsHtml = `<div class="cart-page"><div>`;
  let subtotal = 0;
  state.cart.forEach(item => {
    subtotal += item.price * item.qty;
    itemsHtml += `
      <div class="cart-item">
        <div>
          <div style="font-weight:600">${item.name}</div>
          <div class="small">${formatINR(item.price)} x ${item.qty}</div>
        </div>
        <div>
          <button onclick="changeQty(${item.id},-1)">-</button>
          <button onclick="changeQty(${item.id},1)">+</button>
          <button onclick="removeItem(${item.id})" style="background:none;border:0;color:#ef4444;cursor:pointer">Remove</button>
        </div>
      </div>
    `;
  });
  itemsHtml += `</div>
    <div class="cart-summary">
      <div><strong>Subtotal</strong></div>
      <div><strong>${formatINR(subtotal)}</strong></div>
    </div>
    <div style="margin-top:12px;display:flex;gap:8px">
      <button class="btn" onclick="checkout()">Checkout</button>
      <button class="btn-light" onclick="navigateTo('home')">Continue Shopping</button>
    </div>
  </div>`;

  main.innerHTML = `<h2>Your Cart</h2>` + itemsHtml;
}

function renderContactPage(){
  const main = el('main');
  main.innerHTML = `
    <h2>Contact Us</h2>
    <div class="contact-card">
      <p>If you have queries, message us using the form below or email <strong>support@buildmart.com</strong>.</p>
      <div class="form-row">
        <label>Naam</label>
        <input id="contactName" placeholder="Aapka naam" />
      </div>
      <div class="form-row">
        <label>Email</label>
        <input id="contactEmail" placeholder="email@example.com" />
      </div>
      <div class="form-row">
        <label>Message</label>
        <textarea id="contactMessage" placeholder="Aapka sandesh"></textarea>
      </div>
      <div style="display:flex;gap:8px">
        <button class="btn" id="sendMsgBtn">Send</button>
        <button class="btn-light" onclick="navigateTo('home')">Back</button>
      </div>
    </div>
  `;

  document.getElementById('sendMsgBtn').onclick = () => {
    const name = el('contactName').value.trim();
    const email = el('contactEmail').value.trim();
    const msg = el('contactMessage').value.trim();
    if(!name || !email || !msg) return alert('Please fill all fields');
 
    alert('Thank you, ' + name + '! Your message has been received.');
    el('contactName').value = el('contactEmail').value = el('contactMessage').value = '';
  };
}

function addToCart(id){
  const prod = PRODUCTS.find(p => p.id === id);
  const found = state.cart.find(i => i.id === id);
  if(found) found.qty++;
  else state.cart.push({id:prod.id,name:prod.name,price:prod.price,qty:1});
  updateCartCount();

  alert(prod.name + ' added to cart');
}

function changeQty(id,delta){
  const it = state.cart.find(i => i.id === id);
  if(!it) return;
  it.qty += delta;
  if(it.qty <= 0) state.cart = state.cart.filter(i => i.id !== id);
  render(); 
}

function removeItem(id){
  state.cart = state.cart.filter(i => i.id !== id);
  render();
}

function checkout(){
  if(state.cart.length === 0) { alert('Cart is empty'); return; }

  alert('Order placed! Total: ' + calculateTotalFormatted());
  state.cart = [];
  navigateTo('home');
}

function calculateTotalFormatted(){
  const total = state.cart.reduce((s,i) => s + (i.price * i.qty), 0);
  return formatINR(total);
}

function updateCartCount(){
  const count = state.cart.reduce((s,i) => s + i.qty, 0);
  el('cartCount').innerText = count;
}

window.addEventListener('load', () => {

  document.querySelectorAll('.navBtn').forEach(b => {
    b.addEventListener('click', (e) => {
      const target = b.dataset.target;
      navigateTo(target);
    });
  });

  el('search').addEventListener('input', (e) => {
    state.query = e.target.value;
    if(state.activeTab === 'home') renderHome();
  });

  navigateTo('home');
});
