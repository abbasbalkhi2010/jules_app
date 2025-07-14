const products = [
    {
        id: 1,
        name: 'Product 1',
        price: 10.00,
        image: 'https://via.placeholder.com/250x250.png?text=Product+1'
    },
    {
        id: 2,
        name: 'Product 2',
        price: 20.00,
        image: 'https://via.placeholder.com/250x250.png?text=Product+2'
    },
    {
        id: 3,
        name: 'Product 3',
        price: 30.00,
        image: 'https://via.placeholder.com/250x250.png?text=Product+3'
    },
    {
        id: 4,
        name: 'Product 4',
        price: 40.00,
        image: 'https://via.placeholder.com/250x250.png?text=Product+4'
    },
    {
        id: 5,
        name: 'Product 5',
        price: 50.00,
        image: 'https://via.placeholder.com/250x250.png?text=Product+5'
    },
    {
        id: 6,
        name: 'Product 6',
        price: 60.00,
        image: 'https://via.placeholder.com/250x250.png?text=Product+6'
    }
];

function displayProducts() {
    const productGrid = document.querySelector('.product-grid');
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>$${product.price.toFixed(2)}</p>
            <button>Add to Cart</button>
        `;
        productGrid.appendChild(productCard);
    });
}

let cart = [];

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const cartItem = cart.find(item => item.product.id === productId);

    if (cartItem) {
        cartItem.quantity++;
    } else {
        cart.push({ product, quantity: 1 });
    }

    updateCart();
}

function updateCart() {
    const cartTableBody = document.querySelector('#cart-table tbody');
    const cartTotal = document.querySelector('#cart-total p');
    let total = 0;

    cartTableBody.innerHTML = '';

    cart.forEach(item => {
        const itemTotal = item.product.price * item.quantity;
        total += itemTotal;

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.product.name}</td>
            <td>$${item.product.price.toFixed(2)}</td>
            <td>${item.quantity}</td>
            <td>$${itemTotal.toFixed(2)}</td>
            <td><button onclick="removeFromCart(${item.product.id})">Remove</button></td>
        `;
        cartTableBody.appendChild(row);
    });

    cartTotal.textContent = `Total: $${total.toFixed(2)}`;
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.product.id !== productId);
    updateCart();
}

if (window.location.pathname.includes('products.html')) {
    displayProducts();
}

if (window.location.pathname.includes('cart.html')) {
    updateCart();
}

document.addEventListener('click', e => {
    if (e.target.textContent === 'Add to Cart') {
        const productCard = e.target.closest('.product-card');
        const productId = parseInt(productCard.querySelector('img').src.split('text=Product+')[1]);
        addToCart(productId);
    }
});

if (document.getElementById('checkout-button')) {
    document.getElementById('checkout-button').addEventListener('click', () => {
        document.getElementById('checkout-form').style.display = 'block';
    });
}

if (document.querySelector('#checkout-form form')) {
    document.querySelector('#checkout-form form').addEventListener('submit', e => {
        e.preventDefault();
        window.location.href = 'confirmation.html';
    });
}
