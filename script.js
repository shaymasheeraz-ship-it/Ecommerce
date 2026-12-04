var store = {
  name: "Noor Shop",
  categories: {
    mobiles: { title: "Mobiles", products: [
      {id:1, name:"iPhone 15", price:350000, old:385000, emoji:"📱", details:{brand:"Apple", color:"Black / Blue", specs:{ram:"8GB", storage:"256GB", camera:"48MP"}}, stock:5},

      {id:2, name:"Samsung S24", price:300000, old:325000, emoji:"📱", details:{brand:"Samsung", color:"White / Gray", specs:{ram:"12GB", storage:"512GB", camera:"50MP"}}, stock:3},

      {id:3, name:"Vivo Y100", price:65000, old:72000, emoji:"📱", details:{brand:"Vivo", color:"Purple", specs:{ram:"8GB", storage:"256GB", camera:"64MP"}}, stock:8},
    ]},
    clothes: { title: "Clothes", products: [
      {id:4, name:"Premium Kurti", price:2500, old:3500, emoji:"👗", details:{brand:"Noor Fabrics", color:"Red / Green", specs:{size:"S, M, L", fabric:"Cotton"}}, stock:10},
      {id:5, name:"Men's Shalwar Kameez", price:4500, old:5500, emoji:"👔", details:{brand:"Noor Men", color:"White / Black", specs:{size:"M, L, XL", fabric:"Lawn"}}, stock:12},
      {id:6, name:"Hoodie - Winter", price:3800, old:4500, emoji:"🧥", details:{brand:"Noor Wear", color:"Black / Grey", specs:{size:"S, M, L", fabric:"Fleece"}}, stock:7},
    ]},
    shoes: { title: "Shoes", products: [
      {id:7, name:"Nike Air Sneakers", price:12500, old:15000, emoji:"👟", details:{brand:"Nike", color:"White", specs:{size:"40-44", fabric:"Mesh"}}, stock:6},
      {id:8, name:"Peshawari Chappal", price:5500, old:6500, emoji:"🩴", details:{brand:"Desi", color:"Brown", specs:{size:"39-44", fabric:"Leather"}}, stock:15},
    ]},
    watches: { title: "Watches", products: [
      {id:9, name:"Smart Watch Ultra", price:18000, old:22000, emoji:"⌚", details:{brand:"Noor Tech", color:"Black", specs:{size:"44mm", fabric:"AMOLED"}}, stock:9},
      {id:10, name:"Classic Watch", price:9500, old:12000, emoji:"⌚", details:{brand:"Noor Classic", color:"Gold", specs:{size:"40mm", fabric:"Steel"}}, stock:4},
    ]}
  }
};



var cart = {};
var currentCat = "all";

function setCat(cat, btn) {
  currentCat = cat;
  var buttons = document.querySelectorAll(".controls button");
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
  }
  btn.classList.add("active");
  showProducts();
}

function showProducts() {
  var search = document.getElementById("search").value.toLowerCase();
  var html = "";

  for (var catKey in store.categories) {
    if (currentCat !== "all" && currentCat !== catKey) {
      continue;
    }
    var category = store.categories[catKey];

    for (var i = 0; i < category.products.length; i++) {
      var p = category.products[i];

      var searchText = (p.name + " " + category.title + " " + catKey + " " + p.details.brand).toLowerCase();

if (search !== "" && searchText.indexOf(search) === -1) {
  continue;
}

      var specsText = "";
      for (var key in p.details.specs) {
        specsText = specsText + p.details.specs[key] + " | ";
      }

      html = html + "<div class='card'>";
      html = html + "<div class='img'>" + p.emoji + "</div>";
      html = html + "<div class='card-body'>";
      html = html + "<span class='badge'>" + category.title + " - " + p.details.brand + "</span>";
      html = html + "<h3>" + p.name + "</h3>";
      html = html + "<p>Color: " + p.details.color + "<br>Specs: " + specsText + "<br>Stock: " + p.stock + " left</p>";
      html = html + "<div class='price'>Rs " + p.price + " <s>Rs " + p.old + "</s></div>";
      html = html + "<button class='add' onclick='addToCart(" + p.id + ")'>Add to Cart +</button>";
      html = html + "</div>";
      html = html + "</div>";
    }
  }

  if (html === "") {
    html = "<p class='empty'>No product found</p>";
  }

  document.getElementById("products").innerHTML = html;
}

function findProduct(id) {
  for (var catKey in store.categories) {
    var products = store.categories[catKey].products;
    for (var i = 0; i < products.length; i++) {
      if (products[i].id === id) {
        return products[i];
      }
    }
  }
}
// addtocard

showProducts();
