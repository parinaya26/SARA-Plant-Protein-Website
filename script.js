
/* =========================
   NAVIGATION MENU
========================= */

const navArrow = document.getElementById("navArrow");
const extraLinks = document.getElementById("extraLinks");

if (navArrow && extraLinks) {

    navArrow.addEventListener("click", function(event) {

        event.stopPropagation();

        extraLinks.classList.toggle("show");

        if (extraLinks.classList.contains("show")) {
            navArrow.innerHTML = "⌃";
        } else {
            navArrow.innerHTML = "⌄";
        }

    });

    // Close menu when clicking outside

    document.addEventListener("click", function(event) {

        if (!event.target.closest(".nav-links")) {

            extraLinks.classList.remove("show");
            navArrow.innerHTML = "⌄";

        }

    });

}


/* =========================
   CUSTOM CURSOR
========================= */

const cursor = document.getElementById("customCursor");

if (cursor && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {

    document.addEventListener("mousemove", function(event) {

        cursor.style.left = event.clientX + "px";
        cursor.style.top = event.clientY + "px";

    });

    // Cursor enlarges over interactive elements

    const hoverElements = document.querySelectorAll(
        "a, button, .philosophy-card, .product-jar, .social-item"
    );

    hoverElements.forEach(function(element) {

        element.addEventListener("mouseenter", function() {

            cursor.classList.add("hover");

        });

        element.addEventListener("mouseleave", function() {

            cursor.classList.remove("hover");

        });

    });

}

/* =================================
   SARA - ACCOUNT PROFILE
================================= */

const editProfileBtn = document.getElementById("editProfileBtn");
const profileForm = document.getElementById("profileForm");

if (editProfileBtn && profileForm) {

    // Load saved profile information
    let profile = JSON.parse(
        localStorage.getItem("saraProfile")
    ) || {
        name: "Alex Morgan",
        email: "alex@example.com",
        phone: "+91 98765 43210"
    };

    function displayProfile() {
        document.getElementById("profileName").textContent = profile.name;
        document.getElementById("profileEmail").textContent = profile.email;
        document.getElementById("profilePhone").textContent = profile.phone;
    }

    displayProfile();

    // Open edit form
    editProfileBtn.addEventListener("click", function() {

        document.getElementById("editName").value = profile.name;
        document.getElementById("editEmail").value = profile.email;
        document.getElementById("editPhone").value = profile.phone;

        profileForm.hidden = !profileForm.hidden;

        editProfileBtn.innerHTML = profileForm.hidden
            ? '<i class="fa-regular fa-pen-to-square"></i> Edit Profile'
            : 'Close Form';
    });

    // Save updated information
    profileForm.addEventListener("submit", function(event) {

        event.preventDefault();

        profile = {
            name: document.getElementById("editName").value.trim(),
            email: document.getElementById("editEmail").value.trim(),
            phone: document.getElementById("editPhone").value.trim()
        };

        localStorage.setItem("saraProfile", JSON.stringify(profile));

        displayProfile();

        profileForm.hidden = true;

        editProfileBtn.innerHTML =
            '<i class="fa-regular fa-pen-to-square"></i> Edit Profile';

        alert("Your profile has been updated!");
    });

}



/* =================================
   SARA - ADDRESS MANAGEMENT
================================= */

const addressForm = document.getElementById("addressForm");
const addressList = document.getElementById("addressList");
const addAddressBtn = document.getElementById("addAddressBtn");

if (addressForm && addressList && addAddressBtn) {

    let addresses = JSON.parse(
        localStorage.getItem("saraAddresses")
    ) || [
        {
            id: 1,
            title: "Home Address",
            name: "Alex Morgan",
            house: "Flat 204, Green Residency",
            street: "Electronic City",
            city: "Bengaluru",
            state: "Karnataka",
            pin: "560100",
            isDefault: true
        }
    ];

    let editingAddressId = null;

    function saveAddresses() {
        localStorage.setItem(
            "saraAddresses",
            JSON.stringify(addresses)
        );
    }

    function renderAddresses() {

        addressList.innerHTML = "";

        addresses.forEach(function(address) {

            const card = document.createElement("div");
            card.className = "saved-address";

            const title = document.createElement("h3");
            title.textContent = address.title;

            const details = document.createElement("div");

            [
                address.name,
                address.house,
                address.street,
                address.city,
                address.state + " - " + address.pin,
                "India"
            ].forEach(function(line) {
                const p = document.createElement("p");
                p.textContent = line;
                details.appendChild(p);
            });

            card.appendChild(title);
            card.appendChild(details);

            if (address.isDefault) {
                const tag = document.createElement("span");
                tag.className = "address-tag";
                tag.textContent = "DEFAULT ADDRESS";
                card.appendChild(tag);
            }

            const actions = document.createElement("div");
            actions.className = "address-actions";

            const editBtn = document.createElement("button");
            editBtn.className = "address-action-btn";
            editBtn.textContent = "Edit";
            editBtn.addEventListener("click", function() {
                editAddress(address.id);
            });

            const deleteBtn = document.createElement("button");
            deleteBtn.className = "address-action-btn";
            deleteBtn.textContent = "Delete";
            deleteBtn.addEventListener("click", function() {
                deleteAddress(address.id);
            });

            actions.appendChild(editBtn);
            actions.appendChild(deleteBtn);

            if (!address.isDefault) {

                const defaultBtn = document.createElement("button");
                defaultBtn.className = "address-action-btn";
                defaultBtn.textContent = "Set as Default";

                defaultBtn.addEventListener("click", function() {
                    setDefaultAddress(address.id);
                });

                actions.appendChild(defaultBtn);
            }

            card.appendChild(actions);
            addressList.appendChild(card);

        });
    }

    // Add a new address
    addAddressBtn.addEventListener("click", function() {

        editingAddressId = null;
        addressForm.reset();
        addressForm.hidden = !addressForm.hidden;

        addAddressBtn.textContent = addressForm.hidden
            ? "Add New Address"
            : "Close Form";

    });

    // Edit an existing address
    function editAddress(id) {

        const address = addresses.find(function(item) {
            return item.id === id;
        });

        if (!address) return;

        editingAddressId = id;

        document.getElementById("addressName").value = address.title;
        document.getElementById("addressFullName").value = address.name;
        document.getElementById("addressHouse").value = address.house;
        document.getElementById("addressStreet").value = address.street;
        document.getElementById("addressCity").value = address.city;
        document.getElementById("addressState").value = address.state;
        document.getElementById("addressPin").value = address.pin;

        addressForm.hidden = false;
        addAddressBtn.textContent = "Close Form";

        addressForm.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }

    // Delete an address
    function deleteAddress(id) {

        if (!confirm("Are you sure you want to delete this address?")) {
            return;
        }

        addresses = addresses.filter(function(item) {
            return item.id !== id;
        });

        // Choose another default if necessary
        if (addresses.length > 0 &&
            !addresses.some(item => item.isDefault)) {
            addresses[0].isDefault = true;
        }

        saveAddresses();
        renderAddresses();
    }

    // Set default address
    function setDefaultAddress(id) {

        addresses.forEach(function(address) {
            address.isDefault = address.id === id;
        });

        saveAddresses();
        renderAddresses();
    }

    // Save new or edited address
    addressForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const addressData = {
            id: editingAddressId || Date.now(),
            title: document.getElementById("addressName").value.trim(),
            name: document.getElementById("addressFullName").value.trim(),
            house: document.getElementById("addressHouse").value.trim(),
            street: document.getElementById("addressStreet").value.trim(),
            city: document.getElementById("addressCity").value.trim(),
            state: document.getElementById("addressState").value.trim(),
            pin: document.getElementById("addressPin").value.trim(),
            isDefault: editingAddressId
                ? addresses.find(item => item.id === editingAddressId).isDefault
                : addresses.length === 0
        };

        if (editingAddressId) {

            addresses = addresses.map(function(address) {
                return address.id === editingAddressId
                    ? addressData
                    : address;
            });

        } else {

            addresses.push(addressData);

        }

        saveAddresses();
        renderAddresses();

        addressForm.reset();
        addressForm.hidden = true;
        editingAddressId = null;
        addAddressBtn.textContent = "Add New Address";

        alert("Address saved successfully!");

    });

    // Initial display
    renderAddresses();

}


/* =================================
   SARA HERO SCROLL ANIMATION
================================= */

document.addEventListener("DOMContentLoaded", function () {

    const hero = document.querySelector(".hero");

    if (!hero) return;

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                // Start or replay the animation
                hero.classList.add("is-animating");

            } else {

                // Reset when leaving the hero
                hero.classList.remove("is-animating");

            }

        });

    }, {
        threshold: 0.35
    });

    observer.observe(hero);

});

// PRODUCT DETAIL GALLERY


const productData = {
    pea: {
        name: "Black-Eyed Pea Protein",
        category: "UNFLAVOURED",
        description: "Clean plant protein ingredient",

        overview: "A premium, functional plant protein made from high-quality black-eyed peas. Designed for food formulations, it helps enhance protein and fibre content while maintaining the original taste of your formulations.",

        benefits: [
            "100% plant based",
            "Single ingredient",
            "Water-soluble protein",
            "Patented technology",
            "Contains all 9 essential amino acids",
            "1.1g BCAA and 3.2g EAA per 100g"
        ],

        nutrition: [
            ["Energy", "329 kcal", "65.8 kcal", "3%"],
            ["Protein", "60g", "12g", "22%"],
            ["Carbohydrate", "15g", "3g", "0%"],
            ["Total sugar", "2.5g", "0.5g", "0%"],
            ["Dietary fibre", "10g", "2g", "5%"],
            ["Total fat", "1g", "0.2g", "0%"],
            ["Saturated fat", "1g", "0.2g", "1%"],
            ["Trans fat", "0g", "0g", "0%"],
            ["Cholesterol", "0mg", "0mg", "0%"]
        ],

        ingredients: "Black-eyed pea protein (single-ingredient product, as stated on the label).",

        allergens: "No allergen declaration is visible in the supplied label image. Confirm the approved packaging before publishing an allergen-free statement.",

        usageTitle: "Versatile Applications",
        usageLabel: "IDEAL PROTEIN INGREDIENT FOR FOOD FORMULATIONS",

        usage: [
            "Beverage formulations — shakes and smoothies",
            "Nutrition bars and snacks",
            "Bakery formulations — breads, biscuits and cookies",
            "Protein enrichment of foods"
        ],

        images: [
            "images/pea-product.png.jpeg",
            "images/pea-ingredients.png.jpeg",
            "images/pea-preparation.png.jpeg"
        ]
    },

    mung: {
        name: "Mung Bean Protein",
        category: "UNFLAVOURED",
        description: "Clean plant protein ingredient",

        overview: "A premium, functional plant protein made from high-quality mung beans. Designed for food formulations, it helps enhance protein and fibre content while maintaining the original taste of your formulations.",

        benefits: [
            "100% plant based",
            "Single ingredient",
            "Water-soluble protein",
            "Patented technology",
            "Contains all 9 essential amino acids",
            "1.1g BCAA and 3.2g EAA per 100g"
        ],

        nutrition: [
            ["Energy", "353 kcal", "70 kcal", "—"],
            ["Protein", "60g", "12g", "—"],
            ["Carbohydrate", "15g", "3g", "—"],
            ["Total sugars", "2g", "0.4g", "—"],
            ["Dietary fibre", "10g", "2g", "—"],
            ["Total fat", "2g", "0.4g", "—"],
            ["Saturated fat", "0.4g", "0.08g", "—"],
            ["Trans fat", "0g", "0g", "—"],
            ["Cholesterol", "0mg", "0mg", "—"],
            ["Sodium", "10mg", "2mg", "—"]
        ],

        ingredients: "Mung bean protein (single-ingredient product, as stated on the label).",

        allergens: "No allergen declaration is visible in the supplied label image. Confirm the approved packaging before publishing an allergen-free statement.",

        usageTitle: "Versatile Applications",
        usageLabel: "IDEAL PROTEIN INGREDIENT FOR FOOD FORMULATIONS",

        usage: [
            "Beverage formulations — shakes and smoothies",
            "Nutrition bars and snacks",
            "Bakery formulations — breads, biscuits and cookies",
            "Protein enrichment of foods"
        ],

        images: [
            "images/mung-product.png.jpeg",
            "images/mung-ingredients.png.jpeg",
            "images/mung-preparation.png.jpeg"
        ]
    },

    cocoa: {
        name: "Cocoa Protein Drink Premix",
        category: "COCOA FLAVOUR",
        description: "A creamy, cocoa-flavoured protein drink premix",

        overview: "A delicious, creamy protein drink premix made with mung bean protein concentrate, cocoa powder and skimmed milk powder. Designed for convenient preparation as an everyday cocoa protein drink.",

        benefits: [
            "10.4g protein per 20g serving",
            "14g dietary fibre per 100g, as stated on the front label",
            "No added sugar",
            "Gluten free",
            "No artificial flavours",
            "Complete solubility — easy to mix",
            "Patented technology"
        ],

        nutrition: [
            ["Energy", "368.2 kcal", "73.6 kcal", "3.7%"],
            ["Protein", "52g", "10.4g", "19.3%"],
            ["Carbohydrates", "26.7g", "5.3g", "0.0%"],
            ["Total sugar", "17.2g", "3.4g", "0.0%"],
            ["Added sugar", "0g", "0g", "0.0%"],
            ["Dietary fibre", "9.4g", "1.9g", "4.7%"],
            ["Total fat", "3.8g", "0.8g", "1.1%"],
            ["Saturated fat", "1.5g", "0.3g", "1.4%"]
        ],

        ingredients: "Mung bean protein concentrate, cocoa powder and skimmed milk powder.",

        allergens: "Contains milk solids. Processed in a facility that may handle nuts.",

        usageTitle: "How to Prepare",
        usageLabel: "YOUR COCOA PROTEIN DRINK",

        usage: [
            "Serving size: 20g (2 scoops).",
            "Add 2 scoops (20g) to 100–150ml cold water or milk.",
            "Shake or blend well until smooth.",
            "Enjoy your cocoa protein drink."
        ],

        images: [
            "images/cocoa-product.png.jpeg",
            "images/cocoa-ingredients.png.jpeg",
            "images/cocoa-preparation.png.jpeg"
        ]
    }
};


const productCards = document.querySelector(".products-container");
const productsHeader = document.querySelector(".products-header");
const productDetail = document.getElementById("productDetail");

const mainImage = document.getElementById("mainProductImage");
const galleryCounter = document.getElementById("galleryCounter");

let currentImages = [];
let currentImageIndex = 0;
let currentProductKey = null;


// OPEN PRODUCT

document.querySelectorAll(".product-open").forEach(button => {

    button.addEventListener("click", () => {

        const product = productData[button.dataset.product];
        currentProductKey = button.dataset.product;

        if (!product) return;

        document.getElementById("detailName").textContent = product.name;
        document.getElementById("detailCategory").textContent = product.category;
        document.getElementById("detailDescription").textContent = product.description;
        document.getElementById("detailOverview").textContent =
    product.overview;

document.getElementById("detailBenefits").innerHTML =
    product.benefits.map(item => `<li>${item}</li>`).join("");

document.getElementById("detailNutrition").innerHTML = `
    <div class="nutrition-table-wrap">
        <table class="nutrition-table">
            <thead>
                <tr>
                    <th>Nutrient</th>
                    <th>Per 100g</th>
                    <th>Per 20g</th>
                    <th>%RDA</th>
                </tr>
            </thead>
            <tbody>
                ${product.nutrition.map(row => `
                    <tr>
                        <td>${row[0]}</td>
                        <td>${row[1]}</td>
                        <td>${row[2]}</td>
                        <td>${row[3]}</td>
                    </tr>
                `).join("")}
            </tbody>
        </table>
    </div>
`;

document.getElementById("detailIngredients").textContent =
    product.ingredients;

document.getElementById("detailAllergens").textContent =
    product.allergens;

document.getElementById("detailUsageTitle").textContent =
    product.usageTitle;

document.getElementById("detailUsageLabel").textContent =
    product.usageLabel;

document.getElementById("detailUsage").innerHTML =
    product.usage.map(item => `<li>${item}</li>`).join("");

        currentImages = product.images;
        currentImageIndex = 0;

        showGalleryImage();

        productCards.hidden = true;
        productsHeader.hidden = true;
        productDetail.hidden = false;

        window.scrollTo({ top: 0, behavior: "smooth" });

    });

});


// DISPLAY SELECTED IMAGE

function showGalleryImage() {

    mainImage.src = currentImages[currentImageIndex];

    galleryCounter.textContent =
        `${currentImageIndex + 1} / ${currentImages.length}`;

    currentImages.forEach((image, index) => {

        document.getElementById(`thumb${index}`).src = image;

        document.querySelectorAll(".thumbnail")[index]
            .classList.toggle("active", index === currentImageIndex);

    });

}



// GALLERY CONTROLS

const nextImageButton = document.getElementById("nextImage");
const prevImageButton = document.getElementById("prevImage");

if (nextImageButton && prevImageButton && mainImage && galleryCounter) {

    nextImageButton.addEventListener("click", () => {

        currentImageIndex =
            (currentImageIndex + 1) % currentImages.length;

        showGalleryImage();

    });

    prevImageButton.addEventListener("click", () => {

        currentImageIndex =
            (currentImageIndex - 1 + currentImages.length) % currentImages.length;

        showGalleryImage();

    });

    document.querySelectorAll(".thumbnail").forEach(button => {

        button.addEventListener("click", () => {

            currentImageIndex = Number(button.dataset.index);

            showGalleryImage();

        });

    });

}


// BACK TO PRODUCTS

const backToProductsButton = document.getElementById("backToProducts");

if (backToProductsButton) {

    backToProductsButton.addEventListener("click", () => {

        productDetail.hidden = true;
        productCards.hidden = false;
        productsHeader.hidden = false;

        window.scrollTo({ top: 0, behavior: "smooth" });

    });

}
// PRODUCT SIZE AND PRICE SELECTION

const sizeButtons = document.querySelectorAll(".size-option");
const detailPrice = document.getElementById("detailPrice");

sizeButtons.forEach(button => {

    button.addEventListener("click", () => {

        sizeButtons.forEach(size => {
            size.classList.remove("active");
        });

        button.classList.add("active");

        const price = button.dataset.price;

        detailPrice.textContent =
            "₹" + Number(price).toLocaleString("en-IN");

    });

});


// SARA SHOPPING CART

const CART_KEY = "saraCart";

// ADD PRODUCT TO CART

const addCartButton = document.querySelector(".detail-add-cart");

if (addCartButton) {
    addCartButton.addEventListener("click", () => {

        if (!currentProductKey) {
            alert("Please select a product first.");
            return;
        }

        const product = productData[currentProductKey];
        const selectedSize = document.querySelector(".size-option.active");

        if (!product || !selectedSize) {
            alert("Please select a product size.");
            return;
        }

        const size = selectedSize.textContent.trim();
        const price = Number(selectedSize.dataset.price);

        let cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];

        const existingItem = cart.find(item =>
            item.productId === currentProductKey &&
            item.size === size
        );

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                productId: currentProductKey,
                name: product.name,
                size: size,
                price: price,
                image: product.images[0],
                quantity: 1
            });
        }

        localStorage.setItem(CART_KEY, JSON.stringify(cart));
        updateCartCount();

        alert("Product added to your SARA cart!");

        window.location.href = "cart.html";
    });
}

// DISPLAY CART

function renderCart() {

    const cartContent = document.getElementById("cartContent");

    if (!cartContent) return;

    const cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];

    if (cart.length === 0) {
        cartContent.innerHTML = `
            <div class="empty-cart">
                <p class="products-label">YOUR SARA SELECTION</p>
                <h2>Your cart is waiting.</h2>
                <p>Discover something thoughtfully crafted for you.</p>
                <a href="products.html" class="continue-shopping">
                    Explore Products →
                </a>
            </div>
        `;
        return;
    }

    const subtotal = cart.reduce(
        (total, item) => total + item.price * item.quantity, 0
    );

    cartContent.innerHTML = `
        <div class="cart-layout">
            <div class="cart-items">
                ${cart.map((item, index) => `
                    <div class="cart-item">
                        <img src="${item.image}" alt="${item.name}">

                        <div class="cart-item-info">
                            <h3>${item.name}</h3>
                            <p>Size: ${item.size}</p>
                            <strong>₹${item.price.toLocaleString("en-IN")}</strong>

                            <div class="cart-quantity">
                                <button data-action="decrease" data-index="${index}">−</button>
                                <span>${item.quantity}</span>
                                <button data-action="increase" data-index="${index}">+</button>
                            </div>

                            <button class="remove-item"
                                data-action="remove" data-index="${index}">
                                Remove
                            </button>
                        </div>
                    </div>
                `).join("")}
            </div>

            <div class="cart-summary">
                <p class="products-label">ORDER SUMMARY</p>
                <h2>Order Total</h2>

                <div class="summary-line">
                    <span>Subtotal</span>
                    <span>₹${subtotal.toLocaleString("en-IN")}</span>
                </div>

                <div class="summary-total">
                    <span>Total</span>
                    <strong>₹${subtotal.toLocaleString("en-IN")}</strong>
                </div>

                <button class="checkout-button" disabled>
                    Checkout Coming Soon
                </button>

                <a href="products.html" class="continue-shopping">
                    Continue Shopping →
                </a>
            </div>
        </div>
    `;
}

// QUANTITY AND REMOVE

document.addEventListener("click", event => {

    const button = event.target.closest("[data-action]");
    if (!button) return;

    const cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];
    const index = Number(button.dataset.index);

    if (!cart[index]) return;

    if (button.dataset.action === "increase") {
        cart[index].quantity++;
    }

    if (button.dataset.action === "decrease") {
        cart[index].quantity--;

        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }
    }

    if (button.dataset.action === "remove") {
        cart.splice(index, 1);
    }

    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    renderCart();
    updateCartCount();
});

// LOAD CART
renderCart();
// CART ITEM NOTIFICATION

function updateCartCount() {
    const badge = document.getElementById("cartCount");
    if (!badge) return;

    const cart = JSON.parse(localStorage.getItem("saraCart")) || [];

    const count = cart.reduce((total, item) => total + item.quantity, 0);

    badge.textContent = count;
    badge.style.display = count > 0 ? "flex" : "none";
}

updateCartCount();