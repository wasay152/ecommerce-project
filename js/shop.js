document.addEventListener("DOMContentLoaded", function () {

    const grid = document.getElementById("shop-products-grid");
    const resultCount = document.querySelector(".result-count");

    if (!grid) return;

    // 🔹 ALL PRODUCTS DATA
    const products = [
        { id: 1, name: "Women Jacket", price: 220, tag: "new" },
        { id: 2, name: "Men Shirt", price: 120, tag: "" },
        { id: 3, name: "Kids Hoodie", price: 90, tag: "sale" },
        { id: 4, name: "Leather Bag", price: 300, tag: "" },
        { id: 5, name: "Women Dress", price: 180, tag: "sale" },
        { id: 6, name: "Men Jeans", price: 160, tag: "new" }
    ];

    // 🔹 URL filter (sirf agar ho)
    const params = new URLSearchParams(window.location.search);
    const filter = params.get("filter"); // new / sale / null

    // ✅ DEFAULT: ALL PRODUCTS
    let productsToShow = products;

    // ✅ Filter tabhi lage jab URL mein filter ho
    if (filter === "new" || filter === "sale") {
        productsToShow = products.filter(p => p.tag === filter);
    }

    renderProducts(productsToShow);

    function renderProducts(list) {
        grid.innerHTML = "";
        resultCount.textContent = `Showing ${list.length} results`;

        list.forEach(p => {
            grid.innerHTML += `
                <div class="product-card">
                    <img src="../images/product-placeholder.jpg" alt="${p.name}">
                    <h4>${p.name}</h4>
                    <p>$${p.price}</p>
                </div>
            `;
        });
    }
});
