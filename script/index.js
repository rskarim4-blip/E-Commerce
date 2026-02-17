
const loadProducts = () => {
    fetch("https://fakestoreapi.com/products")
        .then(res => res.json())
        .then(data => displayProducts(data));
};

const displayProducts = (products) => {
    const container = document.getElementById("products");
    container.innerHTML = "";

    products.forEach(product => {
        const card = document.createElement("div");
        card.style.border = "1px solid #ddd";
        card.style.padding = "10px";
        card.style.borderRadius = "8px";

        card.innerHTML = `
      <img src="${product.image}" style="height:150px; object-fit:contain;">
      <h3>${product.title}</h3>
      <p><b>Price:</b> $${product.price}</p>
      <p><b>Category:</b> ${product.category}</p>
      <p> ${product.rating.rate} (${product.rating.count})</p>
    `;

        container.appendChild(card);
    });
};


loadProducts();




