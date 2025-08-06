// data.js
const services = [
  { id:1, title:'Screen Replacement', img:'screen.png', price:1200 },
  { id:2, title:'Battery Replacement', img:'battery.png', price:800 },
  { id:3, title:'Back Glass Repair', img:'backglass.png', price:1500 },
  { id:4, title:'Fast Charger', img:'charger.png', price:500 }
];




// main.js
const container = document.getElementById('services');
let cartCount = 0;
function render() {
  container.innerHTML = '';
  services.forEach(s => {
    const d = document.createElement('div');
    d.className = 'product-card';
    d.innerHTML = `
      <img src="${s.img}" alt="${s.title}">
      <div class="product-title">${s.title}</div>
      <div class="product-price">₹${s.price}</div>
      <button class="product-btn" onclick="addToCart()">Add to Cart</button>`;
    container.appendChild(d);
  });
}
window.addToCart = () => {
  cartCount++;
  document.querySelector('.item-number').textContent = cartCount;
};
render();
