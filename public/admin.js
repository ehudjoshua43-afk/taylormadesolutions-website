let editingProductId = null;
let allProducts = [];

const form = document.getElementById("productForm");

form.addEventListener("submit", async function(e){

    e.preventDefault();


    const formData = new FormData();

formData.append("name", document.getElementById("name").value);
formData.append("category", document.getElementById("category").value);
formData.append("brand", document.getElementById("brand").value);
formData.append("condition", document.getElementById("condition").value);
formData.append("regularPrice", document.getElementById("regularPrice").value);
formData.append("sellingPrice", document.getElementById("sellingPrice").value);
formData.append("stock", document.getElementById("stock").value);
formData.append("description", document.getElementById("description").value);


const images = document.getElementById("images").files;

for (let i = 0; i < images.length; i++) {
    formData.append("images", images[i]);
}


    const url = editingProductId
    ? `/api/products/${editingProductId}`
    : "/api/products";

const method = editingProductId
    ? "PUT"
    : "POST";

const response = await fetch(url, {

    method,

    body: formData

});


    const result = await response.json();


    alert(result.message);

    editingProductId = null;
    
    loadProducts();


    form.reset();


});

// Load products into admin table

async function loadProducts(){

    const response = await fetch("/api/products");

   allProducts = await response.json();

const products = allProducts;

displayProducts(products);

updateDashboard();

}


// Run when page opens

// Run when page opens

loadProducts();
loadSettings();

async function deleteProduct(id) {

    const confirmed = confirm("Are you sure you want to delete this product?");

    if (!confirmed) return;

    const response = await fetch(`/api/products/${id}`, {
        method: "DELETE"
    });

    const result = await response.json();

    alert(result.message);

    loadProducts();

}

async function editProduct(id) {

    const response = await fetch("/api/products");

    const products = await response.json();

    const product = products.find(p => p.id === id);

    if (!product) return;

    editingProductId = id;

    document.getElementById("name").value = product.name;
    document.getElementById("category").value = product.category;
    document.getElementById("brand").value = product.brand;
    document.getElementById("condition").value = product.condition;
    document.getElementById("regularPrice").value = product.regularPrice;
    document.getElementById("sellingPrice").value = product.sellingPrice;
    document.getElementById("stock").value = product.stock;
    document.getElementById("description").value = product.description;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

function displayProducts(products){

    const container = document.getElementById("productsContainer");

container.innerHTML = "";
    if (products.length === 0) {

    container.innerHTML = `
        <h3 style="text-align:center;">
            No products found.
        </h3>
    `;

    return;

}

    products.forEach(product => {

    const card = document.createElement("div");

    card.className = "product-card";

    card.innerHTML = `
        <div class="product-image">
            ${
                product.images && product.images.length > 0
                ? `<img src="/uploads/${product.images[0]}" alt="${product.name}">`
                : `<div class="no-image">No Image</div>`
            }
        </div>

        <div class="product-details">
            <h3>${product.name}</h3>

            <p>${product.brand} • ${product.condition} • ${product.category}</p>

            <h2>KSh ${product.sellingPrice}</h2>

            <span class="${product.stock === "In Stock" ? "stock-green" : "stock-red"}">
                ${product.stock}
            </span>
        </div>

        <div class="product-actions">
            <button class="edit-btn" onclick="editProduct(${product.id})">
    <i class="fa-solid fa-pen"></i> Edit
</button>

            <button class="delete-btn" onclick="deleteProduct(${product.id})">
    <i class="fa-solid fa-trash"></i> Delete
</button>
        </div>
    `;

    container.appendChild(card);

});


}

document.getElementById("search").addEventListener("input", function(){

    const searchText = this.value.toLowerCase();

    const filteredProducts = allProducts.filter(product => {

        return (
    product.name.toLowerCase().includes(searchText) ||
    product.brand.toLowerCase().includes(searchText) ||
    product.category.toLowerCase().includes(searchText) ||
    product.description.toLowerCase().includes(searchText) ||
    product.stock.toLowerCase().includes(searchText)
);

    });

    displayProducts(filteredProducts);

});

// =========================
// ADMIN TAB SWITCHING
// =========================

const productsTab = document.getElementById("productsTab");
const settingsTab = document.getElementById("settingsTab");
const dashboardTab = document.getElementById("dashboardTab");

const settingsSection = document.getElementById("settingsSection");

const dashboardSection = document.getElementById("dashboardSection");

const productSection = document.querySelector(".products-table");
const productForm = document.querySelector(".product-form");


function showProducts(){

    productSection.style.display = "block";

    productForm.style.display = "block";

    settingsSection.style.display = "none";

    dashboardSection.style.display = "none";

}

function showSettings(){

    productSection.style.display = "none";

    productForm.style.display = "none";

    settingsSection.style.display = "block";

    dashboardSection.style.display = "none";

}


function showDashboard(){

    productSection.style.display = "none";

    productForm.style.display = "none";

    settingsSection.style.display = "none";

    dashboardSection.style.display = "block";

}


if(productsTab){

    productsTab.addEventListener("click", showProducts);

}


if(settingsTab){

    settingsTab.addEventListener("click", showSettings);

}

if(dashboardTab){

    dashboardTab.addEventListener("click", showDashboard);

}


// =========================
// SAVE SETTINGS
// =========================

const settingsForm = document.getElementById("settingsForm");

settingsForm.addEventListener("submit", async function(e){

    e.preventDefault();

    const formData = new FormData();

    formData.append("companyName", document.getElementById("companyName").value);
formData.append("websiteTitle", document.getElementById("websiteTitle").value);
formData.append("metaDescription", document.getElementById("metaDescription").value);
    formData.append("phone", document.getElementById("phone").value);
formData.append("phone2", document.getElementById("phone2").value);
formData.append("phone3", document.getElementById("phone3").value);
    formData.append("email", document.getElementById("email").value);
    formData.append("address", document.getElementById("address").value);

    formData.append("facebook", document.getElementById("facebook").value);
    formData.append("instagram", document.getElementById("instagram").value);
    formData.append("tiktok", document.getElementById("tiktok").value);
    formData.append("youtube", document.getElementById("youtube").value);
    formData.append("linkedin", document.getElementById("linkedin").value);
    formData.append("whatsapp", document.getElementById("whatsapp").value);

    const logo = document.getElementById("logo").files[0];

if (logo) {
    formData.append("logo", logo);
}


const favicon = document.getElementById("favicon").files[0];

if (favicon) {
    formData.append("favicon", favicon);
}


const heroImage = document.getElementById("heroImage").files[0];

if (heroImage) {
    formData.append("heroImage", heroImage);
}

    const response = await fetch("/api/settings", {
        method: "PUT",
        body: formData
    });

    const result = await response.json();

    alert(result.message);

});

// =========================
// LOAD SETTINGS
// =========================

async function loadSettings(){

    const response = await fetch("/api/settings");

    const settings = await response.json();
    document.getElementById("websiteTitle").value = settings.websiteTitle || "";
document.getElementById("metaDescription").value = settings.metaDescription || "";
    document.getElementById("companyName").value = settings.companyName || "";
    document.getElementById("phone").value = settings.phone || "";
document.getElementById("phone2").value = settings.phone2 || "";
document.getElementById("phone3").value = settings.phone3 || "";
    document.getElementById("email").value = settings.email || "";
    document.getElementById("address").value = settings.address || "";

    document.getElementById("facebook").value = settings.facebook || "";
    document.getElementById("instagram").value = settings.instagram || "";
    document.getElementById("tiktok").value = settings.tiktok || "";
    document.getElementById("youtube").value = settings.youtube || "";
    document.getElementById("linkedin").value = settings.linkedin || "";
    document.getElementById("whatsapp").value = settings.whatsapp || "";

}

// =========================
// LOGO PREVIEW
// =========================

const logoInput = document.getElementById("logo");
const logoPreview = document.getElementById("logoPreview");

logoInput.addEventListener("change", function(){

    const file = this.files[0];

    if (file) {

        logoPreview.src = URL.createObjectURL(file);

    }

});

// =========================
// LOGOUT
// =========================

const logoutBtn = document.getElementById("logoutBtn");

if(logoutBtn){

    logoutBtn.addEventListener("click", async () => {

        const confirmed = confirm("Are you sure you want to logout?");

        if(!confirmed) return;

        await fetch("/api/logout", {

            method: "POST"

        });

        window.location.href = "login.html";

    });

}

// =========================
// DASHBOARD STATISTICS
// =========================

function updateDashboard(){

    const total = document.getElementById("totalProducts");
    const inStock = document.getElementById("inStockProducts");
    const outStock = document.getElementById("outStockProducts");
    const categories = document.getElementById("totalCategories");
    const inventory = document.getElementById("inventoryValue");


    if(total){

        total.textContent = allProducts.length;

    }


    if(inStock){

        inStock.textContent =
        allProducts.filter(product =>
            product.stock === "In Stock"
        ).length;

    }


    if(outStock){

        outStock.textContent =
        allProducts.filter(product =>
            product.stock === "Out of Stock"
        ).length;

    }


    if(categories){

        const uniqueCategories =
        [...new Set(
            allProducts.map(product =>
                product.category
            )
        )];

        categories.textContent =
        uniqueCategories.length;

    }


    if(inventory){

        const totalValue = allProducts.reduce((total, product) => {

            return total + Number(product.sellingPrice || 0);

        },0);


        inventory.textContent =
        "KSh " + totalValue.toLocaleString();

    }

}