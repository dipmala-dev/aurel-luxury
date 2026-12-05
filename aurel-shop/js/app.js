let cart =
    JSON.parse(localStorage.getItem("aurel-cart")) || [];

let wishlist =
    JSON.parse(localStorage.getItem("aurel-wishlist")) || [];

let activeCategory = "all";


/* =========================
   SELECTORS
========================= */

const categoryContainer =
    document.getElementById("categories");

const newProductsContainer =
    document.getElementById("newProducts");

const saleProductsContainer =
    document.getElementById("saleProducts");

const shopProductsContainer =
    document.getElementById("shopProducts");

const filtersContainer =
    document.getElementById("filters");

const searchInput =
    document.getElementById("searchInput");

const sortSelect =
    document.getElementById("sortSelect");


/* =========================
   HELPERS
========================= */

function formatPrice(price) {

    return `$${price.toFixed(2)}`;

}


function saveData() {

localStorage.setItem(
    "aurel-cart",
    JSON.stringify(cart)
 );

    localStorage.setItem(
        "aurel-wishlist",
        JSON.stringify(wishlist)
    );

    updateCounts();

}


/* =========================
   COUNTS
========================= */

function updateCounts() {

const cartCount =
    cart.reduce(
        (total, item) =>
            total + item.quantity,
            0
        );

    document.getElementById(
        "cartCount"
    ).textContent = cartCount;


    document.getElementById(
        "wishCount"
    ).textContent = wishlist.length;

}


/* =========================
   PRODUCT CARD
========================= */

function createProductCard(product) {

    const isWishlisted =
        wishlist.includes(product.id);


return `

        <article class="product-card">

            <div
                class="product-image"
                data-product-id="${product.id}"
            >

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >


                <span class="product-badge">
                    ${product.badge}
                </span>


                <button
                    class="wishlist-btn
                    ${isWishlisted ? "active" : ""}"
                    data-wishlist-id="${product.id}"
                >
                    ${isWishlisted ? "♥" : "♡"}
                </button>

            </div>


            <div class="product-info">

                <span class="product-category">
                    ${product.category}
                </span>


                <h3
                    data-product-id="${product.id}"
                >
                    ${product.name}
                </h3>


                <div class="product-rating">

                    ★ ${product.rating}

                    <span>
                        (${product.reviews})
                    </span>

                </div>


                <div class="product-price">

                    ${formatPrice(product.price)}

                    <del>
                        ${formatPrice(product.originalPrice)}
                    </del>

                </div>


                <button
                    class="add-cart-btn"
                    data-add-cart="${product.id}"
                >
                    Add to bag
                </button>

            </div>

        </article>

    `;

}


/* =========================
   RENDER PRODUCTS
========================= */

function renderProducts(
    productList,
    container
) {

    if (!container) return;


    if (productList.length === 0) {

        container.innerHTML = `
            <div class="empty-state">
                No products found.
            </div>
        `;

        return;

    }


    container.innerHTML =
        productList
            .map(createProductCard)
            .join("");

}


/* =========================
   CATEGORIES
========================= */

function renderCategories() {

    categoryContainer.innerHTML =
        categories
            .map(category => `

                <a
                    href="#shop"
                    class="category-card"
                    data-category="${category.id}"
                >

                    <img
                        src="${category.image}"
                        alt="${category.name}"
                    >

                    <span>

                        ${category.name}

                        <b>→</b>

                    </span>

                </a>

            `)
            .join("");

}


/* =========================
   FILTER BUTTONS
========================= */

function renderFilters() {

    const allCategories = [

        {
            id: "all",
            name: "All pieces"
        },

        ...categories

    ];


    filtersContainer.innerHTML =
        allCategories
            .map(category => `

                <button
                    class="
                        filter-btn
                        ${
                            activeCategory ===
                            category.id
                                ? "active"
                                : ""
                        }
                    "
                    data-filter="${category.id}"
                >

                    ${category.name}

                </button>

            `)
            .join("");

}


/* =========================
   SHOP
========================= */

function renderShop() {

    const searchTerm =
        searchInput.value
            .toLowerCase()
            .trim();


    let filteredProducts =
        products.filter(product => {

            const categoryMatch =
                activeCategory === "all" ||
                product.category ===
                    activeCategory;


            const searchMatch =
                product.name
                    .toLowerCase()
                    .includes(searchTerm) ||

                product.category
                    .toLowerCase()
                    .includes(searchTerm) ||

                product.description
                    .toLowerCase()
                    .includes(searchTerm);


            return (
                categoryMatch &&
                searchMatch
            );

        });


    const sortValue =
        sortSelect.value;


    if (sortValue === "price-low") {

        filteredProducts.sort(
            (a, b) =>
                a.price - b.price
        );

    }


    if (sortValue === "price-high") {

        filteredProducts.sort(
            (a, b) =>
                b.price - a.price
        );

    }


    if (sortValue === "rating") {

        filteredProducts.sort(
            (a, b) =>
                b.rating - a.rating
        );

    }


    if (sortValue === "newest") {

        filteredProducts.sort(
            (a, b) =>
                b.id - a.id
        );

    }


    renderProducts(
        filteredProducts,
        shopProductsContainer
    );

}


/* =========================
   ADD TO CART
========================= */

function addToCart(productId) {

    const product =
        products.find(
            p => p.id === productId
        );


    if (!product) return;


    const existingItem =
        cart.find(
            item => item.productId === productId
        );


    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({

            productId: productId,

            quantity: 1

        });

    }


    saveData();


    showToast(
        `${product.name} added to your bag`
    );

}


/* =========================
   WISHLIST
========================= */

function toggleWishlist(productId) {

    if (wishlist.includes(productId)) {

        wishlist =
            wishlist.filter(
                id => id !== productId
            );

        showToast(
            "Removed from wishlist"
        );

    } else {

        wishlist.push(productId);

        showToast(
            "Added to wishlist"
        );

    }


    saveData();

    renderHomeProducts();

    renderShop();

}


/* =========================
   HOME PRODUCTS
========================= */

function renderHomeProducts() {

    const newArrivals =
        products
            .filter(
                product =>
                    product.badge === "NEW"
            )
            .slice(0, 4);


    const saleProducts =
        products
            .filter(
                product =>
                    product.badge === "SALE"
            )
            .slice(0, 4);


    renderProducts(
        newArrivals,
        newProductsContainer
    );


    renderProducts(
        saleProducts,
        saleProductsContainer
    );

}


/* =========================
   CART DRAWER
========================= */

function openCart() {

    renderCart();

    document
        .getElementById("cartDrawer")
        .classList.add("open");


    document
        .getElementById("overlay")
        .classList.add("show");

}


function renderCart() {

    const container =
        document.getElementById(
            "cartItems"
        );


    if (cart.length === 0) {

        container.innerHTML = `

            <div class="empty-state">

                <h3>
                    Your bag is empty
                </h3>

                <p>
                    Add something beautiful.
                </p>

            </div>

        `;

        document.getElementById(
            "cartTotal"
        ).textContent = "$0.00";

        return;

    }


    let total = 0;


    container.innerHTML =
        cart
            .map(item => {

                const product =
                    products.find(
                        p =>
                            p.id ===
                            item.productId
                    );


                total +=
                    product.price *
                    item.quantity;


                return `

                    <div class="cart-item">

                        <img
                            src="${product.image}"
                            alt="${product.name}"
                        >

                        <div>

                            <h4>
                                ${product.name}
                            </h4>

                            <p>
                                ${formatPrice(
                                    product.price
                                )}
                            </p>

                            <div class="quantity">

                                <button
                                    data-minus="${product.id}"
                                >
                                    −
                                </button>

                                <span>
                                    ${item.quantity}
                                </span>

                                <button
                                    data-plus="${product.id}"
                                >
                                    +
                                </button>

                            </div>

                        </div>


                        <button
                            class="remove-btn"
                            data-remove="${product.id}"
                        >
                            ×
                        </button>

                    </div>

                `;

            })
            .join("");


    document.getElementById(
        "cartTotal"
    ).textContent =
        formatPrice(total);

}


/* =========================
   PRODUCT MODAL
========================= */

function openProduct(productId) {

    const product =
        products.find(
            p => p.id === productId
        );


    if (!product) return;


    const modalContent =
        document.getElementById(
            "productModalContent"
        );


    modalContent.innerHTML = `

        <div class="modal-grid">

            <img
                src="${product.image}"
                alt="${product.name}"
            >


            <div class="modal-info">

                <span class="eyebrow">
                    ${product.category}
                </span>


                <h2>
                    ${product.name}
                </h2>


                <div class="product-rating">

                    ★ ${product.rating}

                    (${product.reviews}
                    reviews)

                </div>


                <h3>

                    ${formatPrice(
                        product.price
                    )}

                    <del>
                        ${formatPrice(
                            product.originalPrice
                        )}
                    </del>

                </h3>


                <p>
                    ${product.description}
                </p>


                <p class="stock">
                    ${
                        product.stock < 6
                            ? `Only ${product.stock} left`
                            : "In stock"
                    }
                </p>


                <button
                    class="btn primary-btn"
                    data-modal-add="${product.id}"
                >
                    Add to bag
                </button>

            </div>

        </div>

    `;


    document
        .getElementById("productModal")
        .classList.add("open");


    document
        .getElementById("overlay")
        .classList.add("show");

}


/* =========================
   TOAST
========================= */

function showToast(message) {

    const toast =
        document.getElementById("toast");


    toast.textContent = message;


    toast.classList.add("show");


    setTimeout(() => {

        toast.classList.remove(
            "show"
        );

    }, 2000);

}


/* =========================
   CLOSE ALL
========================= */

function closeAll() {

    document
        .getElementById("cartDrawer")
        .classList.remove("open");


    document
        .getElementById("wishlistDrawer")
        .classList.remove("open");


    document
        .getElementById("productModal")
        .classList.remove("open");


    document
        .getElementById("overlay")
        .classList.remove("show");

}


/* =========================
   EVENT LISTENERS
========================= */

document.addEventListener(
    "click",
    event => {


        const addButton =
            event.target.closest(
                "[data-add-cart]"
            );


        if (addButton) {

            addToCart(
                Number(
                    addButton.dataset.addCart
                )
            );

            return;

        }


        const wishButton =
            event.target.closest(
                "[data-wishlist-id]"
            );


        if (wishButton) {

            event.stopPropagation();

            toggleWishlist(
                Number(
                    wishButton.dataset.wishlistId
                )
            );

            return;

        }


        const productElement =
            event.target.closest(
                "[data-product-id]"
            );


        if (
            productElement &&
            !event.target.closest(
                ".wishlist-btn"
            )
        ) {

            openProduct(
                Number(
                    productElement.dataset.productId
                )
            );

        }


        const filterButton =
            event.target.closest(
                "[data-filter]"
            );


        if (filterButton) {

            activeCategory =
                filterButton.dataset.filter;

            renderFilters();

            renderShop();

        }


        const category =
            event.target.closest(
                "[data-category]"
            );


        if (category) {

            activeCategory =
                category.dataset.category;

            renderFilters();

            renderShop();

        }

    }
);


/* =========================
   CART QUANTITY
========================= */

document.addEventListener(
    "click",
    event => {

        const plusButton =
            event.target.closest(
                "[data-plus]"
            );


        const minusButton =
            event.target.closest(
                "[data-minus]"
            );


        const removeButton =
            event.target.closest(
                "[data-remove]"
            );


        if (
            plusButton ||
            minusButton
        ) {

            const productId =
                Number(
                    (
                        plusButton ||
                        minusButton
                    ).dataset[
                        plusButton
                            ? "plus"
                            : "minus"
                    ]
                );


            const item =
                cart.find(
                    i =>
                        i.productId ===
                        productId
                );


            if (!item) return;


            if (plusButton) {

                item.quantity++;

            } else {

                item.quantity--;

            }


            if (item.quantity <= 0) {

                cart =
                    cart.filter(
                        i =>
                            i.productId !==
                            productId
                    );

            }


            saveData();

            renderCart();

        }


        if (removeButton) {

            const productId =
                Number(
                    removeButton.dataset.remove
                );


            cart =
                cart.filter(
                    item =>
                        item.productId !==
                        productId
                );


            saveData();

            renderCart();

        }

    }
);


/* =========================
   HEADER
========================= */

document
    .getElementById("cartBtn")
    .addEventListener(
        "click",
        openCart
    );


document
    .getElementById("wishlistBtn")
    .addEventListener(
        "click",
        () => {

            const container =
                document.getElementById(
                    "wishlistItems"
                );


            if (
                wishlist.length === 0
            ) {

                container.innerHTML = `
                    <div class="empty-state">
                        Your wishlist is empty.
                    </div>
                `;

            } else {

                container.innerHTML =
                    wishlist
                        .map(id => {

                            const product =
                                products.find(
                                    p =>
                                        p.id === id
                                );


                            return `
                                <div class="wishlist-item">

                                    <img
                                        src="${product.image}"
                                        alt="${product.name}"
                                    >

                                    <div>

                                        <h4>
                                            ${product.name}
                                        </h4>

                                        <p>
                                            ${formatPrice(
                                                product.price
                                            )}
                                        </p>

                                        <button
                                            class="add-cart-btn"
                                            data-add-cart="${product.id}"
                                        >
                                            Add to bag
                                        </button>

                                    </div>

                                </div>
                            `;

                        })
                        .join("");

            }


            document
                .getElementById(
                    "wishlistDrawer"
                )
                .classList.add("open");


            document
                .getElementById(
                    "overlay"
                )
                .classList.add("show");

        }
    );


document
    .getElementById("closeCart")
    .addEventListener(
        "click",
        closeAll
    );


document
    .getElementById("closeWishlist")
    .addEventListener(
        "click",
        closeAll
    );


document
    .getElementById("closeModal")
    .addEventListener(
        "click",
        closeAll
    );


document
    .getElementById("overlay")
    .addEventListener(
        "click",
        closeAll
    );


/* Search */

document
    .getElementById("searchBtn")
    .addEventListener(
        "click",
        () => {

            document
                .getElementById("shop")
                .scrollIntoView({
                    behavior: "smooth"
                });


            setTimeout(() => {

                searchInput.focus();

            }, 500);

        }
    );


/* Filters */

searchInput.addEventListener(
    "input",
    renderShop
);


sortSelect.addEventListener(
    "change",
    renderShop
);


/* Mobile menu */

document
    .getElementById("menu")
    .addEventListener(
        "click",
        () => {

            document
                .getElementById("nav")
                .classList.toggle(
                    "open"
                );

        }
    );


/* Newsletter */

document
    .getElementById("newsletterForm")
    .addEventListener(
        "submit",
        event => {

            event.preventDefault();


            document.getElementById(
                "newsletterMessage"
            ).textContent =
                "You're on the list — welcome to AUREL ✨";


            document.getElementById(
                "emailInput"
            ).value = "";

        }
    );


 /* =========================
   ACTIVE NAVIGATION
========================= */

const navLinks = document.querySelectorAll(".nav a");

function setActiveNav() {

    const currentHash =
        window.location.hash || "#home";

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === currentHash) {
            link.classList.add("active");
        }

    });

}

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});

window.addEventListener(
    "hashchange",
    setActiveNav
);

setActiveNav();

/* =========================
   INITIAL RENDER
========================= */

renderCategories();

renderHomeProducts();

renderFilters();

renderShop();

updateCounts();