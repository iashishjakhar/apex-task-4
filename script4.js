// ===== TO-DO LIST WITH LOCAL STORAGE =====

document.addEventListener("DOMContentLoaded", loadTasks);

function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") return;

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    input.value = "";
    loadTasks();
}

function loadTasks() {
    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach((task, index) => {
        let li = document.createElement("li");
        li.textContent = task;

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.onclick = function () {
            deleteTask(index);
        };

        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

function deleteTask(index) {
    let tasks = JSON.parse(localStorage.getItem("tasks"));
    tasks.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    loadTasks();
}

// ===== PRODUCT LISTING WITH FILTER & SORT =====

let products = [
    { name: "Laptop", category: "electronics", price: 600 },
    { name: "Mobile", category: "electronics", price: 300 },
    { name: "T-Shirt", category: "clothing", price: 25 },
    { name: "Jeans", category: "clothing", price: 40 }
];

function displayProducts(productArray) {
    let container = document.getElementById("productContainer");
    container.innerHTML = "";

    productArray.forEach(product => {
        let div = document.createElement("div");
        div.classList.add("product-card");
        div.innerHTML = `
            <h3>${product.name}</h3>
            <p>Category: ${product.category}</p>
            <p>Price: $${product.price}</p>
        `;
        container.appendChild(div);
    });
}

function filterProducts() {
    let category = document.getElementById("filterCategory").value;

    if (category === "all") {
        displayProducts(products);
    } else {
        let filtered = products.filter(p => p.category === category);
        displayProducts(filtered);
    }
}

function sortProducts() {
    let option = document.getElementById("sortOption").value;
    let sorted = [...products];

    if (option === "priceLow") {
        sorted.sort((a, b) => a.price - b.price);
    } else if (option === "priceHigh") {
        sorted.sort((a, b) => b.price - a.price);
    }

    displayProducts(sorted);
}

// Initial Load
displayProducts(products);