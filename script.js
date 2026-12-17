const products = [
    {
        id: 1,
        name: "تیشرت سلطنتی هخامنشی",
        description: "تجلی شکوه امپراتوری؛ طرح دقیق سربازان هخامنشی با پارچه عاجی ممتاز برای کسانی که به اصالت و قدرت پارس ایمان دارند.",
        price: 1250000,
        image: "image_gen_04c5e390-74fe-4630-ace0-0b925da9e344_0.webp"
    },
    {
        id: 2,
        name: "تیشرت مشکی امپراتوری پارس",
        description: "ترکیبی از تاریکی شب و درخشش طلایی؛ طرح سربازان جاویدان روی پارچه مخملین سیاه که اوج ابهت پارسی را به نمایش می‌گذارد.",
        price: 1450000,
        image: "image_gen_c67ac72c-8772-4de2-bfff-f37db90ff957_0.webp"
    },
    {
        id: 3,
        name: "تیشرت تذهیب و خطاطی باستان",
        description: "هنر در پوشش؛ تلفیقی بی‌نظیر از الگوهای ظریف تذهیب، خطاطی کلاسیک و استایلی مدرن برای خوش‌پوشان سخت‌پسند.",
        price: 1350000,
        image: "image_gen_4002e33d-0b9e-45d7-bcd7-1449ccd85945_0.webp"
    }
];

let cart = [];

function toggleCart() {
    const cartPanel = document.getElementById('side-cart');
    cartPanel.classList.toggle('active');
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const cartItem = cart.find(item => item.id === productId);

    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartUI();
    const cartPanel = document.getElementById('side-cart');
    if (!cartPanel.classList.contains('active')) {
        toggleCart();
    }
}

function changeQuantity(productId, delta) {
    const cartItem = cart.find(item => item.id === productId);
    if (!cartItem) return;

    cartItem.quantity += delta;

    if (cartItem.quantity <= 0) {
        cart = cart.filter(item => item.id !== productId);
    }

    updateCartUI();
}

function updateCartUI() {
    const cartItemsList = document.getElementById('cart-items-list');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total-amount');
    
    if (!cartItemsList) return;

    cartItemsList.innerHTML = '';
    let total = 0;
    let itemCount = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        itemCount += item.quantity;

        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item';
        itemElement.innerHTML = `
            <div style="width: 65px; height: 65px; background-image: url('${item.image}'); background-size: cover; background-position: center; border-radius: 8px;"></div>
            <div style="flex-grow: 1; margin: 0 15px; font-size: 0.9rem;">
                <div style="color: #fff; margin-bottom: 4px; font-weight: bold;">${item.name}</div>
                <div style="color: var(--gold);">${(item.price).toLocaleString()} تومان</div>
            </div>
            <div class="cart-item-controls" style="display: flex; align-items: center; gap: 8px;">
                <button onclick="changeQuantity(${item.id}, -1)">-</button>
                <span style="color: #fff; min-width: 20px; text-align: center; font-weight: bold;">${item.quantity}</span>
                <button onclick="changeQuantity(${item.id}, 1)">+</button>
            </div>
        `;
        cartItemsList.appendChild(itemElement);
    });

    cartCount.innerText = itemCount;
    if(cartTotal) cartTotal.innerText = `${total.toLocaleString()} تومان`;
}

function renderProducts() {
    const shopContainer = document.getElementById('products-grid');
    if (!shopContainer) return;

    shopContainer.innerHTML = '';
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-img-wrapper">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div style="color: #fff; font-weight: bold; font-size: 1.2rem; margin-bottom: 20px;">${product.price.toLocaleString()} تومان</div>
                <button class="btn-primary" onclick="addToCart(${product.id})" style="width: 100%;">افزودن به سبد خرید</button>
            </div>
        `;
        shopContainer.appendChild(productCard);
    });
}

// افکت حرکتی نمادهای باستانی هنگام اسکرول صفحه
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const glyphs = document.querySelectorAll('.glyph');
    glyphs.forEach((glyph, index) => {
        const speed = (index + 1) * 0.15;
        glyph.style.transform = `translateY(${scrollY * speed}px) rotate(${scrollY * 0.02}deg)`;
    });
});

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
});
document.addEventListener('DOMContentLoaded', () => {
    const cartBtn = document.getElementById('cart-toggle-btn');
    const cartSidebar = document.getElementById('side-cart');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartCloseBtn = document.getElementById('cart-close-btn');
    const headerContainer = document.querySelector('.header-container');

    // تابع باز کردن سبد خرید با حالت Dynamic Island
    function openCart() {
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
        
        // تغییر هدر به حالت کپسول بزرگ شده (Dynamic Island effect)
        headerContainer.classList.add('is-expanded');
        
        // یک تاخیر کوچک برای اینکه انیمیشن‌ها همزمان اجرا شوند
        setTimeout(() => {
            headerContainer.classList.add('cart-active');
        }, 100);
    }

    // تابع بستن سبد خرید
    function closeCart() {
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
        
        // برگشت هدر به حالت عادی
        headerContainer.classList.remove('is-expanded');
        setTimeout(() => {
            headerContainer.classList.remove('cart-active');
        }, 300);
    }

    cartBtn.addEventListener('click', openCart);
    cartCloseBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);

    // منطق افزودن به سبد خرید (ساده شده برای تست)
    const addButtons = document.querySelectorAll('.add-to-cart-btn');
    const cartCountElement = document.getElementById('cart-count');
    let count = 0;

    addButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            count++;
            cartCountElement.innerText = count;
            
            // افکت لرزش کوچک روی دکمه سبد خرید هنگام اضافه شدن محصول
            cartBtn.style.transform = 'scale(1.1)';
            setTimeout(() => cartBtn.style.transform = 'scale(1)', 200);
            
            alert('محصول با شکوه به سبد شما افزوده شد!');
        });
    });
});
