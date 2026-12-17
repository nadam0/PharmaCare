const products = [
    { id: 1,  page: "shop", img: "./images/product2-fetaured.jpg", name: "Face Moisturizers for Dry Skin", oldPrice: null, price: 32.00, isNew: true, sale: null, rating: 5, sold: false },
    { id: 2,  page: "shop", img: "./images/product1-fetaured.jpg", name: "Solgar ESTER-c Plus Kapsul", oldPrice: 34.00, price: 28.90, isNew: false, sale: "-15%", rating: 5, sold: false },
    { id: 3,  page: "shop", img: "./images/product4-fetaured.jpg", name: "Cetirizine 65mg Film-coated Tablets", oldPrice: 40.00, price: 32.00, isNew: true, sale: "-20%", rating: 4, sold: false },
    { id: 4,  page: "shop", img: "./images/product5-fetaured.jpg", name: "EllaOne Film-Coated tablet 25mg", oldPrice: null, price: 52.00, isNew: true, sale: null, rating: 4, sold: false },
    { id: 5,  page: "shop", img: "./images/product6-fetaured.jpg", name: "New Protective Formula Shampoo", oldPrice: 40.00, price: 32.00, isNew: true, sale: "-20%", rating: 5, sold: false },
    { id: 6,  page: "shop", img: "./images/product12-fetaured.jpg", name: "Sun Care Protect SPF 35", oldPrice: null, price: 35.00, isNew: false, sale: null, rating: 4, sold: false },
    { id: 7,  page: "shop", img: "./images/product11-fetaured.jpg", name: "Cetirizine 30mg Film-coated Tablets", oldPrice: null, price: 25.00, isNew: false, sale: null, rating: 4, sold: false },
    { id: 8,  page: "shop", img: "./images/product7-fetaured.jpg", name: "Ibuprofen 225mg Capsule", oldPrice: null, price: 38.00, isNew: false, sale: null, rating: 5, sold: false },
    { id: 9,  page: "shop", img: "./images/product13-fetaured.jpg", name: "Alvedon® Film-coated tablet 500 mg 15 pieces", oldPrice: null, price: 15.00, isNew: false, sale: null, rating: 4, sold: false },
    { id: 10, page: "shop", img: "./images/main-product-list-img.jpg", name: "Brand Cosmetics Film Tablets 625 Mg", oldPrice: 40.00, price: 32.00, isNew: true, sale: "-20%", rating: 4, sold: false },
    { id: 11, page: "shop", img: "./images/product17-fetaured.jpg", name: "Nose Spray 250mg capsule", oldPrice: 40.00, price: 32.00, isNew: true, sale: "-20%", rating: 5, sold: false },
    { id: 12, page: "shop", img: "./images/product13-fetaured.jpg", name: "Alvedon® Film-coated tablet 500 mg 15 pieces", oldPrice: 40.00, price: 32.00, isNew: true, sale: "-20%", rating: 4, sold: false },
    { id: 13, page: "shop", img: "./images/h1-product2-featured.jpg", name: "Advanced Repair Hand Cream", oldPrice: null, price: 20.00, isNew: false, sale: null, rating: 5, sold: false },
    { id: 14, page: "shop", img: "./images/product2-fetaured.jpg", name: "Night Cream Face Moisturizer", oldPrice: null, price: 20.00, isNew: false, sale: null, rating: 5, sold: false },
    { id: 15, page: "shop", img: "./images/product12-fetaured.jpg", name: "Sunscreen care 550ml lotion", oldPrice: null, price: 20.00, isNew: false, sale: null, rating: 5, sold: false },
    { id: 16, page: "shop", img: "./images/H-1-rev-3-img-1.png", name: "Body Cream Supreme 50Ml", oldPrice: null, price: 45.00, isNew: false, sale: null, rating: 5, sold: true },
    { id: 17,  page: "shop", img: "./images/product11-fetaured.jpg", name: "Cetirizine 30mg Film-coated Tablets", oldPrice: null, price: 25.00, isNew: false, sale: null, rating: 4, sold: false },
    { id: 18,  page: "shop", img: "./images/product7-fetaured.jpg", name: "Ibuprofen 225mg Capsule", oldPrice: null, price: 38.00, isNew: false, sale: null, rating: 5, sold: false },

    { id: 19, page: "home", section: "featured", img: "./images/Main-product-list-img.jpg", name: "Alvedon Forte® Bottle tablets 500 mg 25 pieces", oldPrice: 22.00, price: 17.60, isNew: true, sale: "-20%", rating: 4.5 },
    { id: 20, page: "home", section: "need", img: "./images/product1-fetaured.jpg", name: "Solgar ESTER 100 PLUS Kapsul 500MG A50", oldPrice: 20.00, price: 17.00, isNew: false, sale: "-15%", rating: 4 },
    { id: 21, page: "home", section: "need", img: "./images/product4-fetaured.jpg", name: "Cetirizine 50ml Drops", oldPrice: 40.00, price: 32.00, isNew: true, sale: "-20%", rating: 4 },
    { id: 22, page: "home", section: "need", img: "./images/product6-fetaured.jpg", name: "Protective Formula Shampoo", oldPrice: 40.00, price: 32.00, isNew: true, sale: "-20%", rating: 4 },
    { id: 23, page: "home", section: "need", img: "./images/product7-fetaured.jpg", name: "Ibuprofen Film-Coated Tablet 200mg capsules", oldPrice: 50.00, price: 40.00, isNew: false, sale: null, rating: 4.5 },


    { id: 24, page: "home", section: "vitamins", img: "./images/product1-fetaured.jpg", name: "Solgar ESTER 100 PLUS Kapsul 500MG A50", oldPrice: 20.00, price: 17.00, isNew: false, sale: "-15%", rating: 4 },
    { id: 25, page: "home", section: "vitamins", img: "./images/h1-product2-featured.jpg", name: "Green Tea - pure skin care for sensitive skin", oldPrice: null, price: 49.00, isNew: true, sale: null, rating: 4 },
    { id: 26, page: "home", section: "vitamins", img: "./images/product8-fetaured.jpg", name: "Alvedon® Film-coated tablet 500 mg 25 pieces", oldPrice: 20.99, price: 15.00, isNew: false, sale: "-29%", rating: 3.5 },
    { id: 27, page: "home", section: "vitamins", img: "./images/product2-fetaured.jpg", name: "Cetirizine 50ml Coated Creme", oldPrice: null, price: 40.00, isNew: true, sale: null, rating: 4 },


    { id: 28, page: "home", section: "top", category: "skincare vitamins", img: "./images/Product-list-img-1.jpg", name: "Hair Oil Serum 30ml Drops", oldPrice: null, price: 35.00, isNew: false, sale: null, rating: 4.5 },
    { id: 29, page: "home", section: "top", category: "skincare nutrition", img: "./images/Product-list-img-2.jpg", name: "VICHY LIFTACTIV Supreme Serum 10", oldPrice: null, price: 26.00, isNew: false, sale: null, rating: 4.5 },
    { id: 30, page: "home", section: "top", category: "skincare probiotics", img: "./images/Product-list-img-3.jpg", name: "Body Creame supreme 20ML", oldPrice: 20.00, price: 17.00, isNew: false, sale: null, rating: 4.5 },
    { id: 31, page: "home", section: "top", category: "skincare cold dry-eyes", img: "./images/Product-list-img-4.jpg", name: "Shampoos for Every Hair Type", oldPrice: 18.00, price: 15.30, isNew: false, sale: null, rating: 4.5 },


    { id: 32, page: "home", section: "cold", img: "./images/product9-fetaured.jpg", name: "Face Cream 250ml Bottle", oldPrice: 50.00, price: 38.00, isNew: false, sale: "-25%", rating: null },
    { id: 33, page: "home", section: "cold", img: "./images/product3-fetaured.jpg", name: "Alvendon 10mg Coated Tablets", oldPrice: 40.00, price: 28.00, isNew: false, sale: "-32%", rating: null },
    { id: 34, page: "home", section: "cold", img: "./images/product11-fetaured.jpg", name: "Amoxicillin 500mg Capsule", oldPrice: null, price: 25.00, isNew: true, sale: null, rating: null },
    { id: 35, page: "home", section: "cold", img: "./images/product13-fetaured.jpg", name: "Amoxicillin Pills Single 100 mg", oldPrice: 30.99, price: 18.00, isNew: false, sale: "-42%", rating: null },
    { id: 36, page: "home", section: "cold", img: "./images/product10-fetaured.jpg", name: "Dry Eye Relief Lubricant 15 ml", oldPrice: null, price: 44.00, isNew: true, sale: null, rating: null },
    { id: 37, page: "home", section: "cold", img: "./images/product12-fetaured.jpg", name: "Sunscreen Care 200ml Lotion", oldPrice: null, price: 28.00, isNew: false, sale: null, rating: null }
];

let cart = JSON.parse(localStorage.getItem("myPharmaCart")) || [];

cart = cart.filter(function (cartItem) {
    return products.some(function (item) { return item.id === cartItem.id; });
});

const cartSidebar = document.querySelector(".cart-sidebar");
const cartOverlay = document.querySelector(".cart-overlay");
const closeCartBtn = document.querySelector(".close-cart");
const cartItemsBox = document.querySelector(".cart-items");
const totalPriceEl = document.querySelector(".total-price");

const navCartIcon = document.querySelector("nav .process .fa-cart-shopping");
const navCartItem = navCartIcon ? navCartIcon.closest(".item") : null;
const bagBadge = navCartItem ? navCartItem.querySelector(".icon span") : null;
const navTotal = navCartItem ? navCartItem.querySelector("p") : null;

const shopGrid = document.getElementById("shopGrid");

const featuredWrap = document.querySelector(".need-layout");
const needGrid = document.getElementById("needGrid");
const vitaminsGrid = document.getElementById("vitaminsGrid");
const coldSlider = document.getElementById("coldSlider");
const topGrid = document.getElementById("topGrid");



function getStars(rating) {
    let stars = "";
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<i class="fa-solid fa-star"></i>';
        } else if (i - 0.5 === rating) {
            stars += '<i class="fa-solid fa-star-half-stroke"></i>';
        } else {
            stars += '<i class="fa-regular fa-star"></i>';
        }
    }
    return stars;
}


function getBadges(product) {
    let left = "";
    if (product.isNew) {
        left = '<span class="badge new">New</span>';
    } else if (product.sold) {
        left = '<span class="badge new sold">Sold</span>';
    } else {
        left = '<span class="badge new"></span>';
    }

    const right = product.sale ? `<span class="badge sale">${product.sale}</span>` : "";

    return left + right;
}

function getButton(product) {
    if (product.sold) {
        return '<a href="#" class="btn add-cart-btn">Read more</a>';
    }
    return `<button class="btn add-cart-btn add-to-cart-btn" data-id="${product.id}"><i class="fa-solid fa-bag-shopping"></i> Add to cart</button>`;
}

function createProductCard(product) {
    return `
        <div class="product-card small-card">
            <div class="badges">${getBadges(product)}</div>
            <div class="product-img"><img src="${product.img}" alt="${product.name}"></div>
            <div class="product-info">
                <div class="rating">${getStars(product.rating)}</div>
                <h3><a href="#">${product.name}</a></h3>
                <div class="price">
                    ${product.oldPrice ? `<span class="old-price">$${product.oldPrice.toFixed(2)}</span>` : ""}
                    <span class="new-price">$${product.price.toFixed(2)}</span>
                </div>
                ${getButton(product)}
                <div class="extra-actions">
                    <a href="#"><i class="fa-regular fa-eye"></i> QUICK VIEW</a>
                    <a href="#"><i class="fa-regular fa-heart"></i> ADD TO WISHLIST</a>
                </div>
            </div>
        </div>
    `;
}


function getHomeBadges(product) {
    const newText = product.section === "cold" ? "New" : "NEW";
    const newBadge = product.isNew ? `<span class="badge new">${newText}</span>` : "";
    const saleBadge = product.sale ? `<span class="badge sale">${product.sale}</span>` : "";

    if (product.isNew && product.sale) {
        return `<div class="badges">${newBadge}${saleBadge}</div>`;
    }
    if (product.sale) {
        return `<div class="badges" style="justify-content: flex-end;">${saleBadge}</div>`;
    }
    if (product.isNew) {
        return `<div class="badges" style="justify-content: flex-start;">${newBadge}</div>`;
    }
    if (product.section === "top") {
        return '<div class="badges" style="justify-content: flex-start;"></div>';
    }
    return "";
}

function createHomeCard(product) {
    const rating = product.rating
        ? `<div class="rating">${getStars(product.rating)}</div>`
        : "";

    const button = product.section === "cold"
        ? ""
        : `<button class="btn add-cart-btn add-to-cart-btn" data-id="${product.id}"><i class="fa-brands fa-shopify"></i> ADD TO CART</button>`;

    const actions = product.section === "cold"
        ? `<a href="#"><i class="fa-regular fa-eye"></i></a>
                    <a href="#"><i class="fa-regular fa-heart"></i></a>`
        : `<a href="#"><i class="fa-regular fa-eye"></i> QUICK VIEW</a>
                    <a href="#"><i class="fa-regular fa-heart"></i> ADD TO WISHLIST</a>`;

    return `
        <div class="product-card small-card"${product.category ? ` data-category="${product.category}"` : ""}>
            ${getHomeBadges(product)}
            <div class="product-img">
                <img src="${product.img}" alt="${product.name}">
            </div>
            <div class="product-info">
                ${rating}
                <h3><a href="#">${product.name}</a></h3>
                <div class="price">
                    ${product.oldPrice ? `<span class="old-price">$${product.oldPrice.toFixed(2)}</span>` : ""}
                    <span class="new-price">$${product.price.toFixed(2)}</span>
                </div>
                ${button}
                <div class="extra-actions">
                    ${actions}
                </div>
            </div>
        </div>
    `;
}

function createFeaturedCard(product) {
    return `
        <div class="product-card featured-card">
            <div class="product-img">
                <div class="badges">
                    ${product.isNew ? '<span class="badge new">NEW</span>' : ""}
                    ${product.sale ? `<span class="badge sale">${product.sale}</span>` : ""}
                </div>
                <img src="${product.img}" alt="${product.name}">
            </div>
            <div class="product-info">
                <div class="rating">${getStars(product.rating)}</div>
                <h3><a href="#">${product.name}</a></h3>
                <div class="price">
                    ${product.oldPrice ? `<span class="old-prices">$${product.oldPrice.toFixed(2)}</span>` : ""}
                    <span class="new-prices">$${product.price.toFixed(2)}</span>
                </div>
                <button class="btn add-cart-btns add-to-cart-btn" data-id="${product.id}"><i class="fa-brands fa-shopify"></i> ADD TO CART</button>
                <div class="extra-actions">
                    <a href="#"><i class="fa-regular fa-eye"></i> QUICK VIEW</a>
                    <a href="#"><i class="fa-regular fa-heart"></i> ADD TO WISHLIST</a>
                </div>
            </div>
        </div>
    `;
}

function renderSection(box, section) {
    if (!box) return;

    let html = "";
    products.forEach(function (product) {
        if (product.page === "home" && product.section === section) {
            html += createHomeCard(product);
        }
    });
    box.innerHTML = html;
}

function displayProducts(productsArray) {
    if (shopGrid) {
        let shopHtml = "";
        productsArray.forEach(function (product) {
            if (product.page === "shop") {
                shopHtml += createProductCard(product);
            }
        });
        shopGrid.innerHTML = shopHtml;
    }

    if (featuredWrap) {
        const featured = productsArray.find(function (product) { return product.section === "featured"; });
        if (featured) {
            featuredWrap.insertAdjacentHTML("afterbegin", createFeaturedCard(featured));
        }
    }
    renderSection(needGrid, "need");
    renderSection(vitaminsGrid, "vitamins");
    renderSection(coldSlider, "cold");
    renderSection(topGrid, "top");
}

displayProducts(products);
updateCart();


const sortSelect = document.querySelector(".shop-toolbar select");

if (sortSelect) {
    sortSelect.addEventListener("change", function (e) {
        const value = e.target.value;

        let sortedProducts = [...products];

        if (value === "Sort by price: low to high") {
            sortedProducts.sort(function (a, b) {
                return a.price - b.price;
            });
        } else if (value === "Sort by price: high to low") {
            sortedProducts.sort(function (a, b) {
                return b.price - a.price;
            });
        } else if (value === "Sort by average rating") {
            sortedProducts.sort(function (a, b) {
                return b.rating - a.rating;
            });
        } else {
            sortedProducts = [...products];
        }

        displayProducts(sortedProducts);
    });
}

function openCart() {
    cartSidebar.classList.add("open");
    cartOverlay.classList.add("open");
    document.documentElement.classList.add("no-scroll");
    document.body.classList.add("no-scroll");
}

function closeCart() {
    cartSidebar.classList.remove("open");
    cartOverlay.classList.remove("open");
    document.documentElement.classList.remove("no-scroll");
    document.body.classList.remove("no-scroll");
}

if (navCartItem) {
    navCartItem.addEventListener("click", function (e) {
        e.preventDefault();
        openCart();
    });
}

closeCartBtn.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);



function saveAndRender() {
    localStorage.setItem("myPharmaCart", JSON.stringify(cart));
    updateCart();
}

function addToCart(id) {
    const product = products.find(function (item) { return item.id === id; });
    if (!product) return;

    const itemInCart = cart.find(function (item) { return item.id === id; });
    if (itemInCart) {
        itemInCart.qty++;
    } else {
        cart.push({ id: id, qty: 1 });
    }

    saveAndRender();
    openCart();
}

function increaseQty(id) {
    const itemInCart = cart.find(function (item) { return item.id === id; });
    if (itemInCart) {
        itemInCart.qty++;
        saveAndRender();
    }
}

function decreaseQty(id) {
    const itemInCart = cart.find(function (item) { return item.id === id; });
    if (itemInCart) {
        if (itemInCart.qty > 1) {
            itemInCart.qty--;
            saveAndRender();
        } else {
            removeFromCart(id);
        }
    }
}

function removeFromCart(id) {
    cart = cart.filter(function (item) { return item.id !== id; });
    saveAndRender();
}

function updateCart() {
    let html = "";

    cart.forEach(function (cartItem) {
        const product = products.find(function (item) { return item.id === cartItem.id; });
        if (product) {
            html += `
                <div class="cart-item">
                    <img src="${product.img}" alt="${product.name}">
                    <div class="cart-item-info">
                        <h4>${product.name}</h4>
                        <p>$${product.price.toFixed(2)}</p>
                        <div class="qty-controls">
                            <button class="decrease-btn" data-id="${product.id}">-</button>
                            <span>${cartItem.qty}</span>
                            <button class="increase-btn" data-id="${product.id}">+</button>
                        </div>
                    </div>
                    <button class="remove-item" data-id="${product.id}">
                        <i class="fa-regular fa-trash-can"></i>
                    </button>
                </div>
            `;
        }
    });

    if (html === "") {
        html = `
            <div class="cart-empty">
                <i class="fa-solid fa-bag-shopping"></i>
                <p>Your cart is empty</p>
            </div>
        `;
    }

    cartItemsBox.innerHTML = html;

    const totalPrice = cart.reduce(function (a, b) {
        const product = products.find(function (item) { return item.id === b.id; });
        return a + (product ? product.price * b.qty : 0);
    }, 0);

    const totalCount = cart.reduce(function (a, b) {
        return a + b.qty;
    }, 0);

    totalPriceEl.textContent = "$" + totalPrice.toFixed(2);

    if (bagBadge) {
        bagBadge.textContent = totalCount;
    }
    if (navTotal) {
        navTotal.textContent = "$" + totalPrice.toFixed(2);
    }
}

document.addEventListener("click", function (e) {
    const addBtn = e.target.closest(".add-to-cart-btn");
    const increaseBtn = e.target.closest(".increase-btn");
    const decreaseBtn = e.target.closest(".decrease-btn");
    const removeBtn = e.target.closest(".remove-item");

    if (addBtn) {
        e.preventDefault();
        addToCart(Number(addBtn.dataset.id));
    }

    if (increaseBtn) {
        increaseQty(Number(increaseBtn.dataset.id));
    }

    if (decreaseBtn) {
        decreaseQty(Number(decreaseBtn.dataset.id));
    }

    if (removeBtn) {
        removeFromCart(Number(removeBtn.dataset.id));
        }
    });