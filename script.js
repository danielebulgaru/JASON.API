const API_URL = "https://striveschool-api.herokuapp.com/books"

let cart = JSON.parse(localStorage.getItem("cart")) || []


// SALVA CARRELLO
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart))
}


// AGGIORNA BADGE
function updateCartCount() {
  document.getElementById("cart-count").innerText = cart.length
}


// RENDER CARRELLO
function renderCart() {
  const cartList = document.getElementById("cart")
  cartList.innerHTML = ""

  cart.forEach((book, index) => {
    const li = document.createElement("li")
    li.className = "list-group-item d-flex justify-content-between align-items-center"

    li.innerHTML = `
      <span>${book.title}</span>
      <button class="btn btn-sm btn-danger">❌</button>
    `

    // RIMUOVI DAL CARRELLO
    li.querySelector("button").onclick = () => {
      cart.splice(index, 1)
      saveCart()
      renderCart()
      updateCartCount()
    }

    cartList.appendChild(li)
  })
}


// RENDER LIBRI
function renderBooks(books) {
  const container = document.getElementById("books-container")
  container.innerHTML = ""

  books.forEach(book => {
    const col = document.createElement("div");
    col.className = "col-12 col-md-4 col-lg-3 mb-3"

    col.innerHTML = `
      <div class="card h-100 shadow-sm">
        <img src="${book.img}" class="card-img-top book-img">
        
        <div class="card-body d-flex flex-column">
          <h6 class="card-title">${book.title}</h6>
          <p class="fw-bold">${book.price} €</p>

          <div class="mt-auto d-flex gap-2">
            <button class="btn btn-outline-danger btn-sm w-50">Scarta</button>
            <button class="btn btn-success btn-sm w-50">Compra</button>
          </div>
        </div>
      </div>
    `

  
    // SCARTA LIBRO
    col.querySelector(".btn-outline-danger").onclick = () => {
      col.remove()
    };

   
    // COMPRA (AGGIUNGI CARRELLO)
    col.querySelector(".btn-success").onclick = () => {
      cart.push(book)
      saveCart()
      renderCart()
      updateCartCount()
    };

    container.appendChild(col)
  });
}


// FETCH LIBRI
fetch(API_URL)
  .then(res => res.json())
  .then(data => {
    renderBooks(data)
    renderCart()
    updateCartCount()
  })
  .catch(err => console.error(err))