
// Create Array
let products = [];

// Create Class
class Product {

    constructor(name, price, quantity, category) {

        this.name = name;
        this.price = price;
        this.quantity = quantity;
        this.category = category;

    }

}

// Add Product Function
function addProduct(event) {

    event.preventDefault();

    let name = document.getElementById("pname").value;
    let price = document.getElementById("price").value;
    let quantity = document.getElementById("quantity").value;
    let category = document.getElementById("category").value;

    // Create Object
    let product1 = new Product(name, price, quantity, category);

    // Add Object into Array
    products.push(product1);

    // Display Products
    displayProducts();

    document.querySelector("form").reset();

}

// Display Product Function
function displayProducts() {

    let output = "";

    products.forEach(function(product, index) {

        output += `
            <div>
                <h3>Product ${index + 1}</h3>
                <p>Name: ${product.name}</p>
                <p>Price: ${product.price}</p>
                <p>Quantity: ${product.quantity}</p>
                <p>Category: ${product.category}</p>
                <hr>
            </div>
        `;

    });

    document.getElementById("output").innerHTML = output;

}
