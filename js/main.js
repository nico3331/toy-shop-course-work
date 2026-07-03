const products = [
    {
        id: 1,
        image: "img/products/75909_mercedes-amgone.jpg",
        title: "Конструктор LEGO® Speed Champions Mercedes-AMG ONE",
        rating: 4.8,
        reviews: 142,
        inStock: true,
        price: 1150,
        oldPrice: 1450,
    },
    {
        id: 2,
        image: "img/products/77244_amg_f1.jpg",
        title: "Конструктор LEGO® Speed Champions Mercedes-AMG F1",
        rating: 4.9,
        reviews: 215,
        inStock: true,
        price: 1299,
        oldPrice: 1499,
    },
    {
        id: 3,
        image: "img/products/77254_ferrari.jpg",
        title: "Конструктор LEGO® Speed Champions Ferrari",
        rating: 5.0,
        reviews: 350,
        inStock: true,
        price: 1450,
        oldPrice: 2300,
    },
    {
        id: 4,
        image: "img/products/lego43016cristianoronaldo.webp",
        title: "Ексклюзивна фігурка LEGO® Кріштіану Роналду",
        rating: 4.7,
        reviews: 89,
        inStock: false,
        price: 850,
        oldPrice: 1564,
    },
    {
        id: 5,
        image: "img/products/lego_cup_000002.jpg",
        title: "LEGO® Кубок Чемпіонів (Trophy)",
        rating: 4.6,
        reviews: 45,
        inStock: true,
        price: 499,
        oldPrice: 650,
    }
];

function createProductCard(product) {
    return `
        <div class="product-card">
            ${product.oldPrice ? `<div class="discount-badge">-${Math.round((1 - product.price / product.oldPrice) * 100)}%</div>` : ''}
            <button class="btn-favorite">
                <img src="img/products/heart.svg" alt="Favorite">
            </button>
            <div class="product-image-wrap">
                <img src="${product.image}" alt="${product.title}" class="product-image">
            </div>
            <h3 class="product-title">${product.title}</h3>
            <div class="product-rating">
                <div class="stars">
                    <img src="img/products/Star 6.svg" alt="Star">
                    <img src="img/products/Star 6.svg" alt="Star">
                    <img src="img/products/Star 6.svg" alt="Star">
                    <img src="img/products/Star 6.svg" alt="Star">
                    <img src="img/products/Star 6.svg" alt="Star">
                </div>
                <span class="reviews-count">${product.rating} / ${product.reviews} відгуків</span>
            </div>
            <div class="product-status ${product.inStock ? 'in-stock' : 'out-of-stock'}">
                <span class="status-icon"></span> ${product.inStock ? 'В наявності' : 'Немає в наявності'}
            </div>
            <div class="product-price-wrap">
                ${product.oldPrice ? `<div class="product-old-price">${product.oldPrice.toLocaleString('ua-UA')} ₴</div>` : ''}
                <div class="product-price ${product.oldPrice ? 'discount' : ''}">${product.price.toLocaleString('ua-UA')} ₴</div>
            </div>
            <div class="product-actions">
                <button class="btn-buy" data-id="${product.id}">
                    <img src="img/products/cart.svg" alt="Cart"> У кошик
                </button>
                <button class="btn-one-click">Детальніше</button>
            </div>
        </div>
    `;
}



document.addEventListener('DOMContentLoaded', () => {
    const hotDiscountsContainer = document.getElementById('hot-discounts');
    const newProductsContainer = document.getElementById('new-products');

    if (hotDiscountsContainer) {
        hotDiscountsContainer.innerHTML = products.map(createProductCard).join('');
    }

    if (newProductsContainer) {
        newProductsContainer.innerHTML = products.map(createProductCard).join('');
    }
    // Логіка кошика
    let cart = [];
    const cartOverlay = document.getElementById('cartOverlay');
    const btnCart = document.querySelector('.btn-cart');
    const closeCartBtn = document.getElementById('closeCartBtn');
    const continueShoppingBtn = document.getElementById('continueShoppingBtn');
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    const cartBadge = document.getElementById('cartBadge');

    // Відкриття/закриття кошика
    if (btnCart) {
        btnCart.addEventListener('click', (e) => {
            e.preventDefault();
            cartOverlay.classList.add('active');
        });
    }

    if (closeCartBtn) {
        closeCartBtn.addEventListener('click', () => {
            cartOverlay.classList.remove('active');
        });
    }

    if (continueShoppingBtn) {
        continueShoppingBtn.addEventListener('click', () => {
            cartOverlay.classList.remove('active');
        });
    }

    if (cartOverlay) {
        cartOverlay.addEventListener('click', (e) => {
            if (e.target === cartOverlay) {
                cartOverlay.classList.remove('active');
            }
        });
    }

    // Функція оновлення UI кошика
    function updateCartUI() {
        // Оновлюємо лічильник
        if (cart.length > 0) {
            cartBadge.style.display = 'flex';
            cartBadge.textContent = cart.length;
        } else {
            cartBadge.style.display = 'none';
        }

        // Оновлюємо вміст
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<div class="cart-empty-message">Кошик порожній</div>';
            cartTotalPrice.textContent = '0 ₴';
            return;
        }

        let total = 0;
        cartItemsContainer.innerHTML = cart.map((item, index) => {
            total += item.price;
            return `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.title}" class="cart-item-img">
                    <div class="cart-item-info">
                        <div class="cart-item-title">${item.title}</div>
                        <div class="cart-item-price">${item.price.toLocaleString('ua-UA')} ₴</div>
                    </div>
                    <button class="btn-remove" data-index="${index}">&times;</button>
                </div>
            `;
        }).join('');

        cartTotalPrice.textContent = `${total.toLocaleString('ua-UA')} ₴`;

        // Додаємо події для кнопок видалення
        const removeButtons = cartItemsContainer.querySelectorAll('.btn-remove');
        removeButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = parseInt(e.target.getAttribute('data-index'));
                cart.splice(index, 1); // Видаляємо 1 елемент за індексом
                updateCartUI(); // Оновлюємо інтерфейс
            });
        });
    }

    // Додавання товару до кошика
    const buyButtons = document.querySelectorAll('.btn-buy');
    buyButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(e.currentTarget.getAttribute('data-id'));
            const product = products.find(p => p.id === productId);

            if (product) {
                cart.push(product); // Додаємо товар у масив
                updateCartUI(); // Оновлюємо кошик
                cartOverlay.classList.add('active'); // Відкриваємо кошик
            }
        });
    });

    // Логіка модального вікна входу
    const loginModal = document.getElementById('loginModal');
    const btnLogin = document.querySelector('.btn-login');
    const closeModalBtn = document.getElementById('closeModalBtn');

    if (btnLogin) {
        btnLogin.addEventListener('click', (e) => {
            e.preventDefault(); // Зроблено для того щоб сторінка не перезавантажувалась і не скакала вгору
            loginModal.classList.add('active');
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            loginModal.classList.remove('active');
        });
    }

    if (loginModal) {
        loginModal.addEventListener('click', (e) => {
            if (e.target === loginModal) {
                loginModal.classList.remove('active');
            }
        });
    }

    // Логіка каруселі банерів
    const track = document.getElementById('mainCarousel');
    if (track) {
        const slides = Array.from(track.children);
        const nextButton = document.getElementById('carouselNext');
        const prevButton = document.getElementById('carouselPrev');
        const dotsNav = document.getElementById('carouselDots');
        const dots = Array.from(dotsNav.children);

        let currentSlideIndex = 0;

        function moveToSlide(index) {
            if (index < 0) {
                index = slides.length - 1;
            } else if (index >= slides.length) {
                index = 0;
            }

            track.style.transform = `translateX(-${index * 100}%)`;

            // Оновлюємо крапки
            dots.forEach(dot => dot.classList.remove('active'));
            dots[index].classList.add('active');

            currentSlideIndex = index;
        }
        let autoplayInterval = setInterval(() => {
            moveToSlide(currentSlideIndex + 1);
        }, 5000);

        if (nextButton) {
            nextButton.addEventListener('click', () => {
                moveToSlide(currentSlideIndex + 1);
                clearInterval(autoplayInterval);
                autoplayInterval = setInterval(() => {
                    moveToSlide(currentSlideIndex + 1);
                }, 5000);
            });
        }

        if (prevButton) {
            prevButton.addEventListener('click', () => {
                moveToSlide(currentSlideIndex - 1);
                clearInterval(autoplayInterval);
                autoplayInterval = setInterval(() => {
                    moveToSlide(currentSlideIndex + 1);
                }, 5000);
            });
        }

        if (dotsNav) {
            dotsNav.addEventListener('click', (e) => {
                if (e.target.classList.contains('dot')) {
                    const targetIndex = dots.findIndex(dot => dot === e.target);
                    moveToSlide(targetIndex);
                }
            });
        }


    }

    // Логіка бургер-меню для мобільних пристроїв
    const btnBurger = document.getElementById('btnBurger');
    const topNav = document.querySelector('.top-nav');

    if (btnBurger && topNav) {
        btnBurger.addEventListener('click', () => {
            btnBurger.classList.toggle('active');
            topNav.classList.toggle('active');
        });
    }
});
