const featuredProducts = [
  { name: 'Minimal Leather Tote', price: '$129', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80' },
  { name: 'Matte Ceramic Lamp', price: '$89', img: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80' },
  { name: 'Signature Timepiece', price: '$249', img: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=800&q=80' },
  { name: 'Textured Lounge Chair', price: '$399', img: 'https://images.unsplash.com/photo-1582582494700-7b987d8f0d5f?auto=format&fit=crop&w=800&q=80' },
  { name: 'Monochrome Sneakers', price: '$149', img: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80' },
  { name: 'Premium Fragrance', price: '$69', img: 'https://images.unsplash.com/photo-1615634262417-0c90f9cb4d37?auto=format&fit=crop&w=800&q=80' },
  { name: 'Nordic Desk Set', price: '$119', img: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=800&q=80' }
];

const latestArrivals = Array.from({ length: 12 }, (_, i) => ({
  name: `Arrival Item ${i + 1}`,
  price: `$${39 + i * 4}`,
  img: `https://picsum.photos/seed/arrival${i + 1}/600/600`
}));

const bestSelling = Array.from({ length: 12 }, (_, i) => ({
  name: `Best Seller ${i + 1}`,
  price: `$${59 + i * 5}`,
  img: `https://picsum.photos/seed/best${i + 1}/600/600`
}));

const brands = ['NIKE', 'ADIDAS', 'GUCCI', 'ZARA', 'PUMA', 'SONY', 'H&M'];

function cardTemplate(item, minimal = false) {
  const btn = minimal ? '' : '<button class="add-btn">Add to cart</button>';
  return `
    <article class="${minimal ? 'grid-card' : 'product-card'}">
      <div class="product-image" style="background-image:url('${item.img}')"></div>
      <div class="grid-content">
        <h3>${item.name}</h3>
        <p class="price">${item.price}</p>
        ${btn}
      </div>
    </article>
  `;
}

const featuredCarousel = document.getElementById('featuredCarousel');
featuredCarousel.innerHTML = featuredProducts.map((p) => cardTemplate(p)).join('');

const arrivalsGrid = document.getElementById('arrivalsGrid');
arrivalsGrid.innerHTML = latestArrivals.map((p) => cardTemplate(p, true)).join('');

const bestGrid = document.getElementById('bestGrid');
bestGrid.innerHTML = bestSelling.map((p) => cardTemplate(p, true)).join('');

const brandsTrack = document.getElementById('brandsTrack');
brandsTrack.innerHTML = [...brands, ...brands].map((b) => `<div class="brand">${b}</div>`).join('');

let scrollPos = 0;
setInterval(() => {
  scrollPos += 1;
  if (scrollPos >= brandsTrack.scrollWidth / 2) scrollPos = 0;
  brandsTrack.scrollLeft = scrollPos;
}, 30);

const prev = document.getElementById('prevFeatured');
const next = document.getElementById('nextFeatured');

prev.addEventListener('click', () => {
  featuredCarousel.scrollBy({ left: -280, behavior: 'smooth' });
});

next.addEventListener('click', () => {
  featuredCarousel.scrollBy({ left: 280, behavior: 'smooth' });
});

document.querySelectorAll('.tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');

    const showArrivals = tab.dataset.tab === 'arrivals';
    arrivalsGrid.classList.toggle('active', showArrivals);
    bestGrid.classList.toggle('active', !showArrivals);
  });
});

const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
