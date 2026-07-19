// Smooth scrolling for navigation links

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener('click', function(e){

        const target = document.querySelector(
            this.getAttribute('href')
        );

        if(target){

            e.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth'
            });

        }

    });

});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if(menuToggle){

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

    });

}

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});

// Simple contact form message

const form = document.querySelector("form");

if(form){

    form.addEventListener("submit", function(e){

        e.preventDefault();

        alert(
            "Thank you for contacting TaylorMade Solutions. We will get back to you shortly."
        );

        form.reset();

    });

}


// Add current year automatically in footer

const footer = document.querySelector("footer p");

if(footer){

    const year = new Date().getFullYear();

    footer.innerHTML =
    `© ${year} TaylorMade Solutions. All Rights Reserved.`;

}

// =========================
// LOAD WEBSITE SETTINGS
// =========================

async function loadWebsiteSettings(){

    const response = await fetch("/api/settings");

    const settings = await response.json();

    // Dynamic website title

if (settings.websiteTitle) {
    document.title = settings.websiteTitle;
}

// Dynamic favicon

if(settings.favicon){

    document.getElementById("favicon").href =
    `/uploads/${settings.favicon}`;

}

console.log("Favicon:", settings.favicon);


    const logoContainer = document.getElementById("websiteLogo");


    if(settings.logo){

    document.getElementById("companyLogo").src =
    `/uploads/${settings.logo}`;
}

// Dynamic hero image

if(settings.heroImage){

    document.getElementById("heroSlider").src =
    `/uploads/${settings.heroImage}`;

}


// Load company information

const address = document.getElementById("websiteAddress");
const phone = document.getElementById("websitePhone");
const phone2 = document.getElementById("websitePhone2");
const phone3 = document.getElementById("websitePhone3");
const email = document.getElementById("websiteEmail");

if(address) address.textContent = settings.address || "";
if(phone) phone.textContent = settings.phone || "";
if(phone2) phone2.textContent = settings.phone2 || "";
if(phone3) phone3.textContent = settings.phone3 || "";
if(email) email.textContent = settings.email || "";

// Dynamic WhatsApp number

window.whatsappNumber = settings.whatsapp || "254718613858";

// Update floating WhatsApp button

const floatingWhatsApp = document.getElementById("floatingWhatsApp");

if (floatingWhatsApp) {
    floatingWhatsApp.href = `https://wa.me/${window.whatsappNumber}`;
}

// Update Hero WhatsApp button

const heroWhatsappBtn = document.getElementById("heroWhatsappBtn");

if (heroWhatsappBtn) {
    heroWhatsappBtn.href = `https://wa.me/${window.whatsappNumber}`;
}

// Social media links

if(settings.facebook){
    document.getElementById("facebookLink").href = settings.facebook;
}

if(settings.instagram){
    document.getElementById("instagramLink").href = settings.instagram;
}

if(settings.tiktok){
    document.getElementById("tiktokLink").href = settings.tiktok;
}

if(settings.youtube){
    document.getElementById("youtubeLink").href = settings.youtube;
}

if(settings.linkedin){
    document.getElementById("linkedinLink").href = settings.linkedin;
}
}

loadWebsiteSettings();

// =========================
// LOAD PRODUCTS TO WEBSITE
// =========================

let websiteProducts = [];


async function loadWebsiteProducts(){

    const spinner = document.getElementById("loadingSpinner");
const container = document.getElementById("websiteProducts");

spinner.style.display = "block";
container.innerHTML = "";

    const response = await fetch("/api/products");

    websiteProducts = await response.json();
spinner.style.display = "none";
    

    const products = websiteProducts;

    container.innerHTML = "";

    products.forEach(product => {

        const card = document.createElement("div");

        card.className =
    `card fade-in ${
        product.stock === "Out of Stock"
            ? "out-of-stock"
            : ""
    }`;

        card.onclick = function(){

    openProduct(product.id);

};

        card.innerHTML = `

<div class="product-image">

${
    product.images && product.images.length > 0
    ? `<img loading="lazy" src="/uploads/${product.images[0]}" alt="${product.name}">`
    : `<div class="no-image">No Image Available</div>`
}

</div>

<div class="product-content">

<div class="product-badges">
    <span class="brand-badge">${product.brand || ""}</span>
    <span class="category-badge">${product.category || ""}</span>
</div>

<h3>${product.name}</h3>

<p class="condition">
    ${product.condition || ""}
</p>

<div class="price-section">

    <span class="old-price">
    ${
        product.regularPrice
        ? `KSh ${Number(product.regularPrice).toLocaleString()}`
        : ""
    }
</span>

    <h2 class="selling-price">
    KSh ${Number(product.sellingPrice).toLocaleString()}
</h2>

</div>

<span class="${
    product.stock === "In Stock"
        ? "stock-green"
        : "stock-red"
}">
    ${product.stock}
</span>

${
product.stock === "Out of Stock"

?

`<a class="btn">
<i class="fa-solid fa-ban"></i>
Out of Stock
</a>`

:

`<a
href="https://wa.me/${window.whatsappNumber}?text=I%20am%20interested%20in%20${encodeURIComponent(product.name)}"
class="btn">

<i class="fab fa-whatsapp"></i>

Ask on WhatsApp

</a>`
}

</div>

`;

        container.appendChild(card);

if(window.observeFadeElements){
    window.observeFadeElements();
}

    });

}


loadWebsiteProducts();

// =========================
// PRODUCT CATEGORY FILTER
// =========================

function filterProducts(category){

    const container = document.getElementById("websiteProducts");

    container.innerHTML = "";


    const filteredProducts = category === "All"
    ? websiteProducts
    : websiteProducts.filter(product => 
        product.category === category
    );


    filteredProducts.forEach(product => {

        const card = document.createElement("div");

        card.className =
    `card fade-in ${
        product.stock === "Out of Stock"
            ? "out-of-stock"
            : ""
    }`;

        card.onclick = function(){

    openProduct(product.id);

};

       card.innerHTML = `

<div class="product-image">

${
    product.images && product.images.length > 0
    ? `<img loading="lazy" src="/uploads/${product.images[0]}" alt="${product.name}">`
    : `<div class="no-image">No Image Available</div>`
}

</div>

<div class="product-content">

<div class="product-badges">
    <span class="brand-badge">${product.brand || ""}</span>
    <span class="category-badge">${product.category || ""}</span>
</div>

<h3>${product.name}</h3>

<p class="condition">
    ${product.condition || ""}
</p>

<div class="price-section">

    <span class="old-price">
    ${
        product.regularPrice
        ? `KSh ${Number(product.regularPrice).toLocaleString()}`
        : ""
    }
</span>

    <h2 class="selling-price">
    KSh ${Number(product.sellingPrice).toLocaleString()}
</h2>

</div>

<span class="${
    product.stock === "In Stock"
        ? "stock-green"
        : "stock-red"
}">
    ${product.stock}
</span>

${
product.stock === "Out of Stock"

?

`<a class="btn">
<i class="fa-solid fa-ban"></i>
Out of Stock
</a>`

:

`<a
href="https://wa.me/${window.whatsappNumber}?text=I%20am%20interested%20in%20${encodeURIComponent(product.name)}"
class="btn">

<i class="fab fa-whatsapp"></i>

Ask on WhatsApp

</a>`
}

</div>

`;


        container.appendChild(card);

if(window.observeFadeElements){
    window.observeFadeElements();
}

    });

}

// =========================
// OPEN PRODUCT DETAILS PAGE
// =========================

function openProduct(id){

    window.location.href = `product.html?id=${id}`;

}

// =========================
// HERO IMAGE SLIDER
// =========================

const heroImages = [

    "images/hero1.jpg",
    "images/hero2.jpg",
    "images/hero3.jpg",
    "images/hero4.jpg"

];

let currentHero = 0;

const heroSlider = document.getElementById("heroSlider");

if(heroSlider){

    setInterval(() => {

        currentHero++;

        if(currentHero >= heroImages.length){

            currentHero = 0;

        }

        heroSlider.style.opacity = "0";

        setTimeout(() => {

            heroSlider.src = heroImages[currentHero];

            heroSlider.style.opacity = "1";

        },500);

    },4000);

}

// =========================
// ACTIVE NAVIGATION
// =========================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight) {

            current = section.getAttribute("id");
        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// =========================
// NAVBAR SCROLL EFFECT
// =========================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.boxShadow =
            "0 8px 30px rgba(0,0,0,.18)";

        header.style.background =
            "rgba(0,59,115,.88)";

    } else {

        header.style.boxShadow = "none";

        header.style.background =
            "rgba(0,59,115,.82)";

    }

});