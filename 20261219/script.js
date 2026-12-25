let products = [
  { name: "ข้าวผัด", category: "อาหาร", price: 50 },
  { name: "ชาเย็น", category: "เครื่องดื่ม", price: 30 },
  { name: "สบู่", category: "ของใช้", price: 25 }
];
let cart = [];

function showProducts() {
  let filter = document.getElementById("filter").value;
  let list = document.getElementById("productList");
  list.innerHTML = "";

  for (let i = 0; i < products.length; i++) {
    let p = products[i];
    if (filter == "ทั้งหมด" || p.category == filter) {
      list.innerHTML +=
        '<div class="col-sm-6 col-lg-4">' +
        '<div class="card product-card h-100">' +
        '<div class="card-body">' +
        '<h5 class="card-title">' + p.name + "</h5>" +
        '<span class="badge bg-secondary mb-2">' + p.category + "</span>" +
        '<p class="card-text fw-bold text-primary">' + p.price + " บาท</p>" +
        '<button class="btn btn-primary btn-sm" onclick="addToCart(' + i + ')">Add to cart</button>' +
        "</div></div></div>";
    }
  }
}

function addToCart(i) {
  cart.push(products[i]);
  showCart();
}

function showCart() {
  let cartList = document.getElementById("cartList");
  cartList.innerHTML = "";
  let total = 0;

  for (let i = 0; i < cart.length; i++) {
    cartList.innerHTML +=
      '<li class="list-group-item d-flex justify-content-between">' +
      "<span>" + cart[i].name + "</span><span>" + cart[i].price + " บาท</span></li>";
    total += cart[i].price;
  }

  document.getElementById("total").innerText = total;
}

document.getElementById("productForm").addEventListener("submit", function (e) {
  e.preventDefault();
  let name = document.getElementById("name").value;
  let category = document.getElementById("category").value;
  let price = Number(document.getElementById("price").value);

  products.push({ name: name, category: category, price: price });
  showProducts();
  this.reset();
});

document.getElementById("filter").addEventListener("change", showProducts);

showProducts();
