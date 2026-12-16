const products = [
    {
        name: "Chocolate Cake",
        description: "Rich chocolate cake for every celebration.",
        price: 500,
        image: "Assets/images.jpg"
    },
    {
        name: "Vanilla Cupcakes",
        description: "Soft vanilla cupcakes with creamy topping.",
        price: 250,
        image: "Assets/VanillaCupcakes2.jpg"
    },
    {
        name: "Strawberry Cake",
        description: "Sweet strawberry cake made for special moments.",
        price: 450,
        image: "Assets/strawberrycake image.jpg"
    },
    {
        name: "Blue Berry Cake",
        description: "A delicious butterscotch treat for your loved ones.",
        price: 550,
        image: "Assets/blueberry.jpg"
    },
    {
        name: "Mango Cake",
        description: "Chocolate-flavoured cupcakes for a little happiness.",
        price: 280,
        image: "Assets/mangocak.jpg"
    },
    {
        name: "Red Velvet Cake",
        description: "A fruity cupcake treat with a lovely finish.",
        price: 300,
        image: "Assets/redcake.jpg"
    }
];

let cartCount = 0;

// Time-based greeting in the hero section.
const greeting = document.getElementById("greeting");
const hour = new Date().getHours();

if (hour < 12) {
    greeting.textContent = "Good Morning! Start your day with something sweet.";
} else if (hour < 17) {
    greeting.textContent = "Good Afternoon! Treat yourself to a sweet moment.";
} else {
    greeting.textContent = "Good Evening! Make tonight a little sweeter.";
}

// Generate product cards from the array using a loop.
const productList = document.getElementById("product-list");

products.forEach(function (product) {
    const card = document.createElement("article");
    card.className = "card";

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name;

    const heading = document.createElement("h3");
    heading.textContent = product.name;

    const description = document.createElement("p");
    description.textContent = product.description;

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = "₹" + product.price;

    const addButton = document.createElement("button");
    addButton.type = "button";
    addButton.textContent = "Add to Cart";

    addButton.addEventListener("click", function () {
        cartCount++;
        document.getElementById("cart-count").textContent = "Cart (" + cartCount + ")";
        document.getElementById("cart-message").textContent =
            product.name + " added to your cart!";
    });

    card.appendChild(image);
    card.appendChild(heading);
    card.appendChild(description);
    card.appendChild(price);
    card.appendChild(addButton);
    productList.appendChild(card);
});

// Insert the current year automatically.
document.getElementById("current-year").textContent = new Date().getFullYear();

// Switch between light and dark themes.
document.getElementById("theme-toggle").addEventListener("click", function () {
    document.body.classList.toggle("dark");
});

// Validate the enquiry form and show messages on the page.
document.getElementById("enquiry-form").addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("customer-name").value.trim();
    const email = document.getElementById("customer-email").value.trim();
    const message = document.getElementById("customer-message").value.trim();

    document.getElementById("name-error").textContent = "";
    document.getElementById("email-error").textContent = "";
    document.getElementById("message-error").textContent = "";
    document.getElementById("form-message").textContent = "";

    let valid = true;

    if (name.length < 3) {
        document.getElementById("name-error").textContent = "Name must contain at least 3 characters.";
        valid = false;
    }

    const emailPattern = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
    if (!emailPattern.test(email)) {
        document.getElementById("email-error").textContent = "Please enter a valid email address.";
        valid = false;
    }

    if (message.length < 10) {
        document.getElementById("message-error").textContent = "Message must contain at least 10 characters.";
        valid = false;
    }

    if (valid) {
        document.getElementById("form-message").textContent =
            "Thank you, " + name + "! Your enquiry has been checked successfully.";
        this.reset();
    }
});

// Back to Top button appears after scrolling 300 pixels.
const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// Ask before opening external social links.
document.querySelectorAll(".external-link").forEach(function (link) {
    link.addEventListener("click", function (event) {
        const shouldOpen = confirm("Do you want to open " + link.textContent + "?");
        if (!shouldOpen) {
            event.preventDefault();
        }
    });
});

// A simple welcome alert shown once when the page loads.
window.addEventListener("load", function () {
    alert("Welcome to Delight Desserts! Thank you for visiting.");
});
// Prompt interaction for custom dessert enquiries
document.getElementById("custom-order").addEventListener("click", function () {
    const dessert = prompt("Which dessert would you like to order?");

    if (dessert === null) {
        return;
    }

    if (dessert.trim() === "") {
        alert("Please enter a dessert name.");
        return;
    }

    document.getElementById("customer-message").value =
        "I would like to enquire about " + dessert.trim() + ".";
});

// User-controlled background music
const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", function () {
    if (music.paused) {
        music.play().then(function () {
            musicButton.textContent = "Turn Music Off";
        }).catch(function () {
            alert("Please check your audio file.");
        });
    } else {
        music.pause();
        musicButton.textContent = "Turn Music On";
    }
});

// Confirmation before submitting an enquiry
document.getElementById("enquiry-form").addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("customer-name").value.trim();
    const email = document.getElementById("customer-email").value.trim();
    const message = document.getElementById("customer-message").value.trim();

    if (name.length < 3 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
        alert("Please enter valid details in all fields.");
        return;
    }

    if (confirm("Are you sure you want to submit your enquiry?")) {
        document.getElementById("form-message").textContent =
            "Thank you, " + name + "! Your enquiry was checked successfully.";
        alert("Enquiry submitted successfully!");
        this.reset();
    }
});
