// task1
// let products = [];
// let productDiv = document.getElementById("products");
// let search = document.getElementById("search");
// fetch("https://fakestoreapi.com/products")
// .then(res => res.json())
// .then(data => {
//     products = data;
//     displayProducts(products);
// });
// function displayProducts(data){
//     productDiv.innerHTML = "";
//     if(data.length === 0){
//         productDiv.innerHTML = 
//         "<h2>No Products Found</h2>";
//         return;
//     }
//     data.forEach(product => {
//         productDiv.innerHTML += `
//         <div class="product-card">
//             <img src="${product.image}">
//             <h3>
//                 ${product.title}
//             </h3>
//             <p>
//                 ₹${product.price}
//             </p>
//         </div>
//         `;
//     });
// }
// search.addEventListener("keyup",()=>{
//     let value = search.value.toLowerCase();
//     let filteredProducts = products.filter(product =>
//         product.title.toLowerCase().includes(value)
//     );
//     displayProducts(filteredProducts);
// });


// // task2
// const categoryButtons = document.querySelectorAll(".category-btn");
// const productContainer = document.getElementById("products");
// let products = [];
// // Fetch Products
// async function getProducts(){
//     const response = await fetch(
//         "https://fakestoreapi.com/products"
//     );
//     products = await response.json();
//     displayProducts(products);
// }
// getProducts();
// // Dynamic Product Rendering
// function displayProducts(productList){
//     productContainer.innerHTML = "";
//     productList.forEach(product => {
//         let card = document.createElement("div");
//         card.className = "card";
//         card.innerHTML = `
//             <img src="${product.image}" width="150">
//             <h3>${product.title}</h3>
//             <p>₹ ${product.price}</p>
//             <p>${product.category}</p>
//         `;
//         productContainer.appendChild(card);
//     });
// }
// // Category Filter
// categoryButtons.forEach(button => {
//     button.addEventListener("click",()=>{
//         let selectedCategory = button.dataset.category;
//         if(selectedCategory === "all"){
//             displayProducts(products);
//         }
//         else{
//             let filteredProducts = products.filter(product => 
//                 product.category === selectedCategory
//             );
//             displayProducts(filteredProducts);
//         }
//     });
// });


// // task3
// let products = [];
// let productDiv = document.getElementById("products");
// fetch("https://fakestoreapi.com/products")
// .then(res => res.json())
// .then(data => {
//     products = data;
//     displayProducts(products);
// });
// function displayProducts(data) {
//     productDiv.innerHTML = "";
//     data.forEach(product => {
//         productDiv.innerHTML += `
//             <div>
//                 <img src="${product.image}" width="100">
//                 <h3>${product.title}</h3>
//                 <p>₹${product.price}</p>
//             </div>
//             <hr>
//         `;
//     });
// }
// document.getElementById("low").addEventListener("click", () => {
//     let sortedProducts = [...products];
//     sortedProducts.sort((a, b) => a.price - b.price);
//     displayProducts(sortedProducts);
// });
// document.getElementById("high").addEventListener("click", () => {
//     let sortedProducts = [...products];
//     sortedProducts.sort((a, b) => b.price - a.price);
//     displayProducts(sortedProducts);
// });


// // task4
// let products = [];
// let productDiv = document.getElementById("products");
// fetch("https://fakestoreapi.com/products")
// .then(res => res.json())
// .then(data => {
//     products = data;
//     displayProducts(products);
// });
// function displayProducts(data){
//     productDiv.innerHTML = "";
//     data.forEach(product=>{
//         productDiv.innerHTML += `
//         <div class="product-card">
//             <img
//                 src="${product.image}"
//                 data-id="${product.id}"
//             >
//             <h3>${product.title}</h3>
//             <p>₹${product.price}</p>
//         </div>
//         `;
//     });
// }
// // Event Delegation
// productDiv.addEventListener("click",function(e){
//     if(e.target.tagName==="IMG"){
//         let id = e.target.dataset.id;
//         let product = products.find(item=>item.id==id);
//         document.getElementById("modal").style.display="flex";
//         document.getElementById("image").src=product.image;
//         document.getElementById("title").innerHTML=product.title;
//         document.getElementById("description").innerHTML=
//         product.description;
//         document.getElementById("price").innerHTML=
//         "Price : ₹"+product.price;
//         document.getElementById("rating").innerHTML=
//         "Rating : "+product.rating.rate;
//         document.getElementById("category").innerHTML=
//         "Category : "+product.category;
//     }
// });
// document.getElementById("close").addEventListener("click",function(){
//     document.getElementById("modal").style.display="none";
// });


// // task5
let products = [];
let cart = [];
let productDiv = document.getElementById("products");
let cartDiv = document.getElementById("cart");
let count = document.getElementById("count");
fetch("https://fakestoreapi.com/products")
.then(res => res.json())
.then(data => {
    products = data;
    displayProducts(products);
});
function displayProducts(data){
    productDiv.innerHTML = "";
    data.forEach(product => {
        productDiv.innerHTML += `
        <div class="product-card">
            <img src="${product.image}">
            <h3>${product.title}</h3>
            <p>₹${product.price}</p>
            <button class="cartBtn" data-id="${product.id}">
                Add to Cart
            </button>
        </div>
        `;
    });
}
productDiv.addEventListener("click", function(e){
    if(e.target.classList.contains("cartBtn")){
        let id = Number(e.target.dataset.id);
        addToCart(id);
    }
});
function addToCart(id){
    let product = products.find(item => item.id === id);
    let index = cart.findIndex(item => item.id === id);
    if(index === -1){
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            quantity: 1
        });
    }
    else{
        cart[index].quantity++;
    }
    displayCart();
}
function displayCart(){
    cartDiv.innerHTML = "";
    count.innerHTML = cart.length;
    cart.forEach(item => {
        cartDiv.innerHTML += `
        <div class="cart-item">
            <h3>${item.title}</h3>
            <p>Quantity : ${item.quantity}</p>
            <p>Total Price : ₹${(item.price * item.quantity).toFixed(2)}</p>
        </div>
        <hr>
        `;
    });
    let grandTotal = cart.reduce((total, item) => {
        return total + (item.price * item.quantity);
    }, 0);
    cartDiv.innerHTML += `
    <h2>
        Grand Total : ₹${grandTotal.toFixed(2)}
    </h2>
    `;
}