// ========================================
// PRODUCT DATABASE
// ========================================

let products = [];


// ========================================
// NAVIGATION BUTTONS
// ========================================

const createBtn = document.getElementById("create");
const readBtn = document.getElementById("read");
const updateBtn = document.getElementById("update");
const deleteBtn = document.getElementById("delete");


// Get the different sections

const createSection = document.getElementById("createSection");
const readSection = document.getElementById("readSection");
const updateSection = document.getElementById("updateSection");
const deleteSection = document.getElementById("deleteSection");


// Hide all sections

function hideSections() {

    createSection.hidden = true;
    readSection.hidden = true;
    updateSection.hidden = true;
    deleteSection.hidden = true;

}


// Navigation events

createBtn.onclick = function() {

    hideSections();
    createSection.hidden = false;

};


readBtn.onclick = function() {

    hideSections();
    readSection.hidden = false;

    readProducts();

};


updateBtn.onclick = function() {

    hideSections();
    updateSection.hidden = false;

    loadUpdateProducts();

};


deleteBtn.onclick = function() {

    hideSections();
    deleteSection.hidden = false;

    loadDeleteProducts();

};


// ========================================
// CREATE PRODUCT
// ========================================


// Get product input fields

const productName = document.getElementById("product-name");
const productPrice = document.getElementById("product-price");
const productDescription = document.getElementById("product-description");

const createProductBtn = document.getElementById("createProduct");


function createProduct() {

    // Check for empty fields

    if (
        productName.value.trim() === "" ||
        productPrice.value === "" ||
        productDescription.value.trim() === ""
    ) {

        alert("Please fill in all product fields.");
        return;

    }


    // Create product object

    const product = {

        id: Date.now(),

        name: productName.value.trim(),

        price: Number(productPrice.value),

        description: productDescription.value.trim()

    };


    // Add product to array

    products.push(product);


    // Clear input fields

    productName.value = "";
    productPrice.value = "";
    productDescription.value = "";


    alert("Product created successfully!");

}


// Connect Create button

createProductBtn.onclick = createProduct;


// ========================================
// READ PRODUCTS
// ========================================


const productList = document.getElementById("productList");


function readProducts() {

    // Clear existing table

    productList.innerHTML = "";


    // Loop through products

    for (let i = 0; i < products.length; i++) {

        let row = document.createElement("tr");

        let nameCell = document.createElement("td");
        let priceCell = document.createElement("td");
        let descriptionCell = document.createElement("td");


        // Add product information

        nameCell.textContent = products[i].name;

        priceCell.textContent = "$" + products[i].price.toFixed(2);

        descriptionCell.textContent = products[i].description;


        // Add cells to row

        row.appendChild(nameCell);
        row.appendChild(priceCell);
        row.appendChild(descriptionCell);


        // Add row to table

        productList.appendChild(row);

    }

}


// Refresh button

const refreshBtn = document.getElementById("refreshProducts");

refreshBtn.onclick = readProducts;


// ========================================
// UPDATE PRODUCTS
// ========================================


const updateSelect = document.getElementById("updateSelect");

const updateName = document.getElementById("updateName");

const updatePrice = document.getElementById("updatePrice");

const updateDescription = document.getElementById("updateDescription");

const updateProductBtn = document.getElementById("updateProduct");


// Load products into dropdown

function loadUpdateProducts() {

    updateSelect.innerHTML = '<option value="">Choose a product</option>';


    for (let i = 0; i < products.length; i++) {

        let option = document.createElement("option");

        option.value = products[i].id;

        option.textContent = products[i].name;

        updateSelect.appendChild(option);

    }

}


// Display selected product information

updateSelect.onchange = function() {

    const selectedID = Number(updateSelect.value);

    const selectedProduct = products.find(function(product) {

        return product.id === selectedID;

    });


    if (selectedProduct) {

        updateName.value = selectedProduct.name;

        updatePrice.value = selectedProduct.price;

        updateDescription.value = selectedProduct.description;

    } else {

        updateName.value = "";
        updatePrice.value = "";
        updateDescription.value = "";

    }

};


// Save updated product

function updateProduct() {

    const selectedID = Number(updateSelect.value);


    if (!updateSelect.value) {

        alert("Please select a product.");
        return;

    }


    if (
        updateName.value.trim() === "" ||
        updatePrice.value === "" ||
        updateDescription.value.trim() === ""
    ) {

        alert("Please fill in all product fields.");
        return;

    }


    // Find existing product

    const selectedProduct = products.find(function(product) {

        return product.id === selectedID;

    });


    if (selectedProduct) {

        selectedProduct.name = updateName.value.trim();

        selectedProduct.price = Number(updatePrice.value);

        selectedProduct.description = updateDescription.value.trim();


        alert("Product updated successfully!");

        loadUpdateProducts();

        updateSelect.value = "";

        updateName.value = "";
        updatePrice.value = "";
        updateDescription.value = "";

    }

}


// Connect Update button

updateProductBtn.onclick = updateProduct;


// ========================================
// DELETE PRODUCTS
// ========================================


const deleteList = document.getElementById("deleteList");


function loadDeleteProducts() {

    // Clear previous list

    deleteList.innerHTML = "";


    // Loop through products

    for (let i = 0; i < products.length; i++) {

        let productDiv = document.createElement("div");

        productDiv.className = "deleteItem";


        let productInfo = document.createElement("span");

        productInfo.textContent =
            products[i].name + " - $" + products[i].price.toFixed(2);


        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";


        // Delete selected product

        deleteButton.onclick = function() {

            let confirmation = confirm(
                "Are you sure you want to delete " + products[i].name + "?"
            );


            if (confirmation) {

                products.splice(i, 1);

                loadDeleteProducts();

                alert("Product deleted successfully!");

            }

        };


        productDiv.appendChild(productInfo);

        productDiv.appendChild(deleteButton);

        deleteList.appendChild(productDiv);

    }

}