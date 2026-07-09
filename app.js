// Firebase Imports

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";

import {
getAuth,
createUserWithEmailAndPassword,
signInWithEmailAndPassword,
signOut
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

import {
getFirestore,
collection,
addDoc
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";


// Firebase Config

 const firebaseConfig = {
    apiKey: "AIzaSyDbDgzkjjgCyqKW5t_ByQkRfavIstBMbTs",
    authDomain: "shopehub-38bc3.firebaseapp.com",
    projectId: "shopehub-38bc3",
    storageBucket: "shopehub-38bc3.firebasestorage.app",
    messagingSenderId: "139156424545",
    appId: "1:139156424545:web:8a44f7344d2fec1cc7e720",
    measurementId: "G-TC9177FDT3"
  };


// Initialize Firebase

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const db = getFirestore(app);


// Register User

window.registerUser = async function () {

const email =
document.getElementById("email").value;

const password =
document.getElementById("password").value;

try {

await createUserWithEmailAndPassword(
auth,
email,
password
);

alert("Registration Successful");

window.location.href = "login.html";

}
catch(error){

alert(error.message);

}

};


// Login User

window.loginUser = async function(){

const email =
document.getElementById("email").value;

const password =
document.getElementById("password").value;

try{

await signInWithEmailAndPassword(
auth,
email,
password
);

alert("Login Successful");

window.location.href = "products.html";

}
catch(error){

alert(error.message);

}

};


// Logout

window.logoutUser = async function(){

await signOut(auth);

alert("Logged Out");

window.location.href = "login.html";

};


// Add To Cart

window.addToCart = function(name,price){

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

cart.push({
name:name,
price:price
});

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

alert(name + " added to cart");

};


// Show Cart

function displayCart(){

const cartItems =
document.getElementById("cartItems");

const totalPrice =
document.getElementById("totalPrice");

if(!cartItems) return;

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

let total = 0;

cartItems.innerHTML = "";

cart.forEach(item => {

total += item.price;

cartItems.innerHTML += `
<div class="cart-item">
<span>${item.name}</span>
<span>₹${item.price}</span>
</div>
`;

});

totalPrice.innerHTML =
"Total: ₹" + total;

}

displayCart();


// Place Order

window.placeOrder = async function(){

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

if(cart.length === 0){

alert("Cart is Empty");

return;

}

try{

await addDoc(
collection(db,"orders"),
{
products: cart,
user:
auth.currentUser
? auth.currentUser.email
: "Guest",
createdAt:
new Date()
}
);

alert(
"Order Placed Successfully"
);

localStorage.removeItem("cart");

window.location.reload();

}
catch(error){

alert(error.message);

}

};
window.toggleMenu = function(){

const menu =
document.getElementById("nav-links");

menu.classList.toggle("active");

};
window.searchProducts = function(){

let input =
document.getElementById("searchInput")
.value.toLowerCase();

let cards =
document.querySelectorAll(".card");

cards.forEach(card => {

let product =
card.querySelector("h3")
.innerText.toLowerCase();

if(product.includes(input)){
card.style.display = "block";
}
else{
card.style.display = "none";
}

});

};
const paymentMethod =
document.getElementById("paymentMethod").value;
window.toggleDarkMode = function(){

document.body.classList.toggle("dark-mode");

localStorage.setItem(
"theme",
document.body.classList.contains("dark-mode")
? "dark"
: "light"
);

};


window.addToWishlist = function(product){

let wishlist =
JSON.parse(
localStorage.getItem("wishlist")
) || [];

wishlist.push(product);

localStorage.setItem(
"wishlist",
JSON.stringify(wishlist)
);

alert(product + " added to Wishlist");

};

function displayWishlist(){

const wishlistDiv =
document.getElementById("wishlistItems");

if(!wishlistDiv) return;

let wishlist =
JSON.parse(
localStorage.getItem("wishlist")
) || [];

wishlistDiv.innerHTML = "";

wishlist.forEach(item => {

wishlistDiv.innerHTML += `
<div class="cart-item">
❤️ ${item}
</div>
`;

});

}

displayWishlist();

window.downloadInvoice = function(){

const { jsPDF } = window.jspdf;

const doc = new jsPDF();

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

let total = 0;
let y = 60;

// Company Header
doc.setFontSize(22);
doc.text("ShopHub", 20, 20);

doc.setFontSize(10);
doc.text("Email: support@shophub.com", 20, 30);
doc.text("Phone: +91 9876543210", 20, 36);
doc.text("Website: www.shophub.com", 20, 42);

doc.line(20, 48, 190, 48);

// Invoice Details
const orderId =
"ORD" + Date.now();

doc.setFontSize(14);
doc.text("INVOICE", 150, 20);

doc.setFontSize(10);
doc.text("Order ID: " + orderId, 130, 30);
doc.text(
"Date: " +
new Date().toLocaleDateString(),
130,
36
);

// Customer Details
const customerEmail =
localStorage.getItem("customerEmail")
|| "customer@example.com";

doc.text(
"Customer: " + customerEmail,
20,
54
);

// Products
doc.setFontSize(12);

cart.forEach(item => {

doc.text(
item.name,
20,
y
);

doc.text(
"₹" + item.price,
160,
y
);

total += item.price;

y += 10;

});

// Total
doc.line(20, y, 190, y);

doc.setFontSize(14);

doc.text(
"Total Amount: ₹" + total,
20,
y + 15
);

// Footer
doc.setFontSize(10);

doc.text(
"Thank you for shopping with ShopHub!",
20,
y + 35
);

doc.text(
"Secure Shopping | Fast Delivery",
20,
y + 42
);

doc.save(
"ShopHub_Invoice.pdf"
);

};