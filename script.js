// Simple Login System
function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let error = document.getElementById("error-message");

    if (username === "user" && password === "1234") {
        window.location.href = "home.html";
    } else {
        error.innerText = "❌ Invalid Username or Password";
        error.style.color = "red";
    }
}

// Jewellery Products Data
const products = {
    necklaces: [
        { name: "Gold Necklace", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAeWvJRBz27Vyl86spwcoXxWDtIHTFVMSVvQ&s" },
        { name: "Diamond Necklace", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGYSUmHHmO9O44dnZ59yvU093L5ZLEOM2y1w&s" }
    ],
    earrings: [
        { name: "Gold Earrings", img: "https://priyaasi.com/cdn/shop/files/EAR-PR-52245-2.jpg?v=1724819429" },
        { name: "Pearl Earrings", img: "https://yugosmile.in/cdn/shop/files/1000190316.jpg?v=1700822891" }
    ],
    bangles: [
        { name: "Gold Bangles", img: "https://manubhai.in/SocialMedia/post_artworks/DJBD17342.jpg" },
        { name: "Diamond Bangles", img: "https://www.sneharateria.com/cdn/shop/files/DiamondLookPacheli2_1200x1200.jpg?v=1706782346" }
    ]
};

// Show products by category
function showCategory(category) {
    let section = document.getElementById("products");
    section.innerHTML = "";

    products[category].forEach(item => {
        let card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `<img src="${item.img}" alt="${item.name}">
                          <h3>${item.name}</h3>`;
        section.appendChild(card);
    });
}
