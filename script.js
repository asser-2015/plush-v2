// ==============================
// ELEMENTS
// ==============================

const productGrid = document.getElementById("productGrid");

const popup = document.getElementById("productPopup");
const popupImage = document.getElementById("popupImage");
const popupTitle = document.getElementById("popupTitle");
const popupPrice = document.getElementById("popupPrice");
const popupDescription = document.getElementById("popupDescription");
const popupColors = document.getElementById("popupColors");
const popupGallery = document.getElementById("popupGallery");

const closePopup = document.getElementById("closePopup");

// ==============================
// LOAD PRODUCTS
// ==============================

function loadProducts(){

    productGrid.innerHTML="";

    products.forEach(product=>{

        const firstColor=Object.keys(product.colors)[0];

        const firstImage=product.colors[firstColor][0];

        productGrid.innerHTML+=`

        <div class="product-card">

    <button class="favorite-btn">🤍</button>

    <img src="${firstImage}" alt="${product.name}">

            <div class="product-info">

                <small>${product.category}</small>

                <h3>${product.name}</h3>

                <div class="price">
                    EGP ${product.price}
                </div>

                <button
                    class="view-btn"
                    data-id="${product.id}"
                >
                    View Details
                </button>

            </div>

        </div>

        `;

    });

    addButtonEvents();

}

loadProducts();

// ==============================
// BUTTON EVENTS
// ==============================

function addButtonEvents(){

    // View Details buttons
    document.querySelectorAll(".view-btn").forEach(button=>{

        button.onclick=()=>{

            const id = Number(button.dataset.id);

            const product = products.find(p => p.id === id);

            openPopup(product);

        };

    });

    // Favorite buttons
    document.querySelectorAll(".favorite-btn").forEach(button=>{

        button.onclick=()=>{

            if(button.innerHTML==="🤍"){

                button.innerHTML="❤️";

            }else{

                button.innerHTML="🤍";

            }

        };

    });

}

// ==============================
// OPEN POPUP
// ==============================

function openPopup(product){

    popup.style.display="flex";

    popupTitle.textContent=product.name;

    popupPrice.textContent="EGP "+product.price;

    popupDescription.textContent=product.description;

    const firstColor=Object.keys(product.colors)[0];

    popupImage.src=product.colors[firstColor][0];

    createColors(product);

    createGallery(product,firstColor);

}

// ==============================
// CREATE COLORS
// ==============================

function createColors(product){

    popupColors.innerHTML="";

    Object.keys(product.colors).forEach(color=>{

        const circle=document.createElement("span");

        circle.style.background=color.toLowerCase();

        circle.title=color;

        circle.onclick=()=>{

            popupImage.src=product.colors[color][0];

            createGallery(product,color);

        };

        popupColors.appendChild(circle);

    });

}

// ==============================
// CREATE GALLERY
// ==============================

function createGallery(product,color){

    popupGallery.innerHTML="";

    product.colors[color].forEach(image=>{

        const thumb=document.createElement("img");

        thumb.src=image;

        thumb.onclick=()=>{

            popupImage.src=image;

        };

        popupGallery.appendChild(thumb);

    });

}

// ==============================
// CLOSE POPUP
// ==============================

closePopup.onclick=()=>{

    popup.style.display="none";

}

window.onclick=e=>{

    if(e.target===popup){

        popup.style.display="none";

    }

}
