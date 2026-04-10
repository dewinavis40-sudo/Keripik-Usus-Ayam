// ==========================
// AMBIL DATA AWAL
// ==========================
function getCart(){
  return JSON.parse(localStorage.getItem("cart")) || {};
}

// ==========================
// SIMPAN DATA
// ==========================
function saveCart(cart){
  localStorage.setItem("cart", JSON.stringify(cart));
}

// ==========================
// TAMBAH KE KERANJANG
// ==========================
function tambahKeranjang(nama, harga){

  let cart = getCart();

  if(!cart[nama]){
    cart[nama] = {
      qty: 1,
      harga: harga
    };
  } else {
    cart[nama].qty++;
  }

  saveCart(cart);

  alert(nama + " berhasil ditambahkan!");
  renderCart(); // langsung update
}

// ==========================
// TAMPILKAN KERANJANG
// ==========================
function renderCart(){

  let cart = getCart();

  const items = document.getElementById("items");
  const totalEl = document.getElementById("total");
  const countEl = document.getElementById("count");

  if(!items || !totalEl || !countEl) return;

  items.innerHTML = "";

  let total = 0;
  let jumlah = 0;

  Object.keys(cart).forEach(nama => {

    let item = cart[nama];

    total += item.qty * item.harga;
    jumlah += item.qty;

    let div = document.createElement("div");
    div.classList.add("item");

    div.innerHTML = `
      <span>${nama}</span>
      <div class="qty">
        <button onclick="kurang('${nama}')">-</button>
        ${item.qty}
        <button onclick="tambah('${nama}')">+</button>
      </div>
    `;

    items.appendChild(div);
  });

  totalEl.innerText = total;
  countEl.innerText = jumlah;
}

// ==========================
// TAMBAH JUMLAH
// ==========================
function tambah(nama){
  let cart = getCart();
  cart[nama].qty++;
  saveCart(cart);
  renderCart();
}

// ==========================
// KURANG JUMLAH
// ==========================
function kurang(nama){
  let cart = getCart();

  cart[nama].qty--;

  if(cart[nama].qty <= 0){
    delete cart[nama];
  }

  saveCart(cart);
  renderCart();
}

// ==========================
// BUKA / TUTUP CART
// ==========================
function toggleCart(){
  document.getElementById("cart").classList.toggle("active");
  renderCart();
}

// ==========================
// CHECKOUT WA
// ==========================
function checkout(){

  let cart = getCart();

  let nama = document.getElementById("nama").value;
  let alamat = document.getElementById("alamat").value;

  if(nama === "" || alamat === ""){
    alert("Isi nama & alamat dulu!");
    return;
  }

  let text = "Halo, saya ingin pesan:%0A%0A";

  Object.keys(cart).forEach(n => {
    text += `• ${n} x${cart[n].qty}%0A`;
  });

  let total = document.getElementById("total").innerText;

  text += `%0ATotal: Rp ${total}`;
  text += `%0A%0ANama: ${nama}`;
  text += `%0AAlamat: ${alamat}`;

  window.open("https://wa.me/6282328659033?text=" + text);
}

// ==========================
// LOAD SAAT HALAMAN DIBUKA
// ==========================
document.addEventListener("DOMContentLoaded", function(){
  renderCart();
});