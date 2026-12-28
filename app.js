// ===== 1. DOM REFERENCES & STATE =====
const productContainer = document.getElementById('product-container');
const statusMessage = document.getElementById('status-message');

// DummyJSON endpoints matching GLOWE categories
const API_ENDPOINTS = [
	'https://dummyjson.com/products/category/beauty',
	'https://dummyjson.com/products/category/skin-care',
	'https://dummyjson.com/products/category/fragrances'
];

// Translate English API categories to Swedish GLOWE categories
const CATEGORY_MAP = {
	beauty: 'smink',
	'skin-care': 'hudvård',
	fragrances: 'parfymer'
};

// Extra hair-care products (since DummyJSON lacks a hair-care category)
const HAIR_CARE_PRODUCTS = [
	{
		id: 901,
		title: 'Hydrating Repair Shampoo',
		category: 'hårvård',
		price: 18,
		thumbnail: 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=400'
	},
	{
		id: 902,
		title: 'Silky Glow Hair Oil',
		category: 'hårvård',
		price: 24,
		thumbnail: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400'
	},
	{
		id: 903,
		title: 'Deep Moisture Hair Mask',
		category: 'hårvård',
		price: 22,
		thumbnail: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400'
	}
];

// Stores all products from the API + hair-care without mutating them
let allProducts = [];

// ===== 2. FETCH PRODUCTS FROM API =====
async function fetchProducts() {
	statusMessage.textContent = 'Laddar produkter...';

	try {
		// Fetch all API categories at the same time
		const responses = await Promise.all(
			API_ENDPOINTS.map((url) => fetch(url))
		);

		for (const response of responses) {
			if (!response.ok) {
				throw new Error(`HTTP-fel! Status: ${response.status}`);
			}
		}

		const datasets = await Promise.all(
			responses.map((response) => response.json())
		);

		const apiProducts = datasets
			.flatMap((data) => data.products)
			.map((product) => ({
				...product,
				category: CATEGORY_MAP[product.category] || product.category
			}));

		// Combine API products with our local hair-care products
		allProducts = [...apiProducts, ...HAIR_CARE_PRODUCTS];

		statusMessage.textContent = '';
		renderProducts(allProducts);
	} catch (error) {
		statusMessage.textContent = 'Kunde inte hämta produkter just nu. Försök igen senare.';
		console.error('Fetch error:', error);
	}
}

// ===== 3. RENDER PRODUCTS TO THE DOM =====
function renderProducts(products) {
	if (products.length === 0) {
		productContainer.innerHTML = '<p>Inga produkter hittades.</p>';
		return;
	}

	const cardsHTML = products
		.map((product) => {
			return `
				<article class="product-card">
					<img src="${product.thumbnail}" alt="${product.title}" />
					<h3>${product.title}</h3>
					<p class="product-category">${product.category}</p>
					<p class="product-price">${Math.round(product.price * 10)} kr</p>
					<button type="button" data-id="${product.id}">Lägg i varukorg</button>
				</article>
			`;
		})
		.join('');

	productContainer.innerHTML = cardsHTML;
}

// ===== 4. INITIALIZE APP =====
fetchProducts();