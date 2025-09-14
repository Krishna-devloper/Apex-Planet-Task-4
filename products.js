const products = [
    { name: 'Laptop', category: 'electronics', price: 500, rating: 4.5 },
    { name: 'Shirt', category: 'clothing', price: 20, rating: 4 },
    { name: 'Headphones', category: 'electronics', price: 50, rating: 4.2 },
    { name: 'Jeans', category: 'clothing', price: 40, rating: 4.3 },
    { name: 'Smartphone', category: 'electronics', price: 300, rating: 4.6 },
    { name: 'Jacket', category: 'clothing', price: 60, rating: 4.4 }
];

const container = document.getElementById('productContainer');
const categoryFilter = document.getElementById('categoryFilter');
const sortOption = document.getElementById('sortOption');

// Render products
function renderProducts(list) {
    container.innerHTML = '';
    list.forEach(p => {
        const div = document.createElement('div');
        div.className = 'card';
        div.innerHTML = `
      <h3>${p.name}</h3>
      <p>Category: ${p.category}</p>
      <p>Rating: ${p.rating} ⭐</p>
      <p class="price">$${p.price}</p>
    `;
        container.appendChild(div);
    });
}

// Filter and Sort
function filterAndSort() {
    let filtered = products.filter(p => categoryFilter.value === 'all' || p.category === categoryFilter.value);

    if (sortOption.value === 'priceLow') filtered.sort((a, b) => a.price - b.price);
    if (sortOption.value === 'priceHigh') filtered.sort((a, b) => b.price - a.price);

    renderProducts(filtered);
}

// Event listeners
categoryFilter.addEventListener('change', filterAndSort);
sortOption.addEventListener('change', filterAndSort);

// Initial render
renderProducts(products);
