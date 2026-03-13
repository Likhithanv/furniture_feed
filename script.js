const shareButtons = document.querySelectorAll(".share");

shareButtons.forEach(button => {
button.addEventListener("click", () => {

navigator.clipboard.writeText(window.location.href);

alert("Product link copied!");

});
});
document.getElementById("loginForm").addEventListener("submit", function(e){

e.preventDefault();

let email = document.getElementById("email").value;
let password = document.getElementById("password").value;
let message = document.getElementById("message");

if(email === "" || password === ""){
message.textContent = "Please fill all fields";
return;
}

let user = {
email: email,
password: password
};

localStorage.setItem("user", JSON.stringify(user));

message.style.color = "green";
message.textContent = "Login successful! Redirecting...";

setTimeout(()=>{
window.location.href = "index.html";
},1500);

});

const registerForm = document.getElementById("registerForm");

if(registerForm){

registerForm.addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let password = document.getElementById("password").value;
let confirmPassword = document.getElementById("confirmPassword").value;

let message = document.getElementById("registerMessage");

if(name === "" || email === "" || password === "" || confirmPassword === ""){
message.textContent = "Please fill all fields";
return;
}

if(password !== confirmPassword){
message.textContent = "Passwords do not match";
return;
}

let user = {
name:name,
email:email,
password:password
};

localStorage.setItem("user", JSON.stringify(user));

message.style.color = "green";
message.textContent = "Registration successful!";

});
}
const products = [

{
title:"Luxury Sofa",
category:"Living Room",
description:"Comfortable modern sofa perfect for relaxing.",
image:"https://images.unsplash.com/photo-1586023492125-27b2c045efd7"
},

{
title:"Wooden Bed",
category:"Bedroom",
description:"Strong wooden bed designed for comfortable sleep.",
image:"https://images.unsplash.com/photo-1505691938895-1758d7feb511"
},

{
title:"Dining Table",
category:"Dining",
description:"Elegant dining table perfect for family meals.",
image:"https://images.unsplash.com/photo-1615874959474-d609969a20ed"
},

{
title:"Office Chair",
category:"Office",
description:"Ergonomic chair ideal for office work and comfort.",
image:"https://images.unsplash.com/photo-1598300056393-4aac492f4344"
},

{
title:"Garden Chair",
category:"Outdoor",
description:"Stylish outdoor chair perfect for garden relaxation.",
image:"https://images.unsplash.com/photo-1560185127-6ed189bf02f4"
}

];

function displayProducts(list){

const container = document.getElementById("productsContainer");

if(!container) return;

container.innerHTML = "";

list.forEach(product => {

container.innerHTML += `
<div class="product-card">

<img src="${product.image}">

<div class="product-content">

<span class="category-tag">${product.category}</span>

<h3>${product.title}</h3>

<p>${product.description}</p>

</div>

</div>
`;

});

}

function filterCategory(category){

const filtered = products.filter(product => product.category === category);

displayProducts(filtered);

}

displayProducts(products);