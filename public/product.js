// Load website settings

async function loadProductPageSettings(){

    const response = await fetch("/api/settings");

    const settings = await response.json();


    // Logo

    if(settings.logo){

        const logo = document.getElementById("companyLogo");

        if(logo){

            logo.src = `/uploads/${settings.logo}`;

        }

    }


    // Website title

    if(settings.websiteTitle){

        document.title = settings.websiteTitle;

    }


   // Save WhatsApp number globally

window.whatsappNumber = settings.whatsapp || "254718613858"

}


loadProductPageSettings();


const productContainer = document.getElementById("productDetails");

const urlParams = new URLSearchParams(window.location.search);

const productId = urlParams.get("id");


fetch("/api/products")

.then(res => res.json())

.then(products => {


    const product = products.find(
        item => item.id == productId
    );


    if(!product){

        productContainer.innerHTML = `
        <h2>Product not found</h2>
        `;

        return;

    }


    productContainer.innerHTML = `

    <div class="product-detail-card">


        <div class="detail-image">

${
    product.images && product.images.length > 0

    ?

    `

    <img 
    id="mainProductImage"
    src="/uploads/${product.images[0]}" 
    alt="${product.name}">


    <div class="product-thumbnails">

    ${
        product.images.map(image => `

        <img 
        class="thumbnail"
        src="/uploads/${image}"
        onclick="changeProductImage('/uploads/${image}')">

        `).join("")
    }

    </div>

    `

    :

    `<div class="no-image">
    No Image Available
    </div>`

}

</div>



        <div class="detail-info">


        <h1>${product.name}</h1>


        <div class="product-badges">

        <span class="brand-badge">
        ${product.brand || ""}
        </span>


        <span class="category-badge">
        ${product.category || ""}
        </span>


        </div>



        <p>
        Condition:
        <b>${product.condition || ""}</b>
        </p>



        <div class="price-section">


        ${
            product.regularPrice

            ?

            `<span class="old-price">
            KSh ${Number(product.regularPrice).toLocaleString()}
            </span>`

            :

            ""

        }



        <span class="selling-price">

        KSh ${Number(product.sellingPrice).toLocaleString()}

        </span>


        </div>



        <p>

        ${product.description || "No description available"}

        </p>



       <a id="productWhatsApp"
class="btn">

<i class="fab fa-whatsapp"></i>

Chat on WhatsApp

</a>


        <br><br>


        <a href="index.html#products"
        class="btn">

        ← Back to Products

        </a>


        </div>


    </div>

        `;


loadRelatedProducts(product, products);


const productWhatsApp = document.getElementById("productWhatsApp");

if(productWhatsApp){

    productWhatsApp.href =
    `https://wa.me/${window.whatsappNumber}?text=I am interested in ${encodeURIComponent(product.name)}`;

}


})

.catch(error => {

    console.log(error);

    productContainer.innerHTML = `
    <h2>Error loading product</h2>
    `;

});

function changeProductImage(image){

    document.getElementById("mainProductImage").src = image;

}

// =========================
// RELATED PRODUCTS
// =========================

function loadRelatedProducts(currentProduct, products){

    const container = document.getElementById("relatedProducts");

    if(!container) return;


    const related = products.filter(product =>

        product.category === currentProduct.category &&
        product.id != currentProduct.id

    ).slice(0,4);



    if(related.length === 0){

        container.innerHTML = "";

        return;

    }



    container.innerHTML = related.map(product => `

        <div class="related-card"
        onclick="window.location.href='product.html?id=${product.id}'">


            ${
    product.images && product.images.length > 0

    ?

    `<img src="/uploads/${product.images[0]}" alt="${product.name}">`

    :

    `<div class="no-image">
    No Image
    </div>`

}


            <h3>${product.name}</h3>


            <p>
            KSh ${Number(product.sellingPrice).toLocaleString()}
            </p>


        </div>


    `).join("");

}