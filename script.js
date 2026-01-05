const produk = [
  {
    nama: "Sepatu Futsal",
    gambar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHsF97ml92ZO0FKc7DHvrK8UJML6o_fDH-Qg&s",
    harga: 350000,
    deskripsi: "Sepatu ringan dan nyaman untuk bermain futsal."
  },
  {
    nama: "Bola Basket",
    gambar: "https://contents.mediadecathlon.com/p2705092/k$34bfd1a1787dcb27067366160c047e32/bola-basket-bt900-ukuran-7-anak-laki-laki-dewasa-disetujui-fiba-tarmak-8648080.jpg?f=1920x0&format=auto",
    harga: 220000,
    deskripsi: "Bola basket standar pertandingan."
  },
  {
    nama: "Raket Badminton",
    gambar: "https://www.sportivo.co.id/cdn/shop/files/2f0d4385-0458-41f2-b956-d1118005b7edArtboard201.png?v=1723446583",
    harga: 180000,
    deskripsi: "Raket ringan dengan kontrol presisi tinggi."
  }
];

let total = 0;
let keranjang = [];

function tambahKeranjang(harga, nama) {
  total += harga;
  keranjang.push({ nama, harga });
  document.getElementById("total-harga").innerText = total;
}

function tampilkanKeranjang() {
  const isi = document.getElementById("isi-keranjang");
  if (keranjang.length === 0) {
    isi.innerHTML = "<p>Belum ada produk yang dibeli.</p>";
  } else {
    let html = "<ul class='list-group'>";
    keranjang.forEach((item) => {
      html += `<li class='list-group-item d-flex justify-content-between'>
        ${item.nama}
        <span>Rp ${item.harga}</span>
      </li>`;
    });
    html += `</ul><hr><h5>Total: Rp ${total}</h5>`;
    isi.innerHTML = html;
  }
  new bootstrap.Modal(document.getElementById('keranjangModal')).show();
}

window.onload = function () {
  const list = document.getElementById("produk-list");
  produk.forEach((item, i) => {
    const card = document.createElement("div");
    card.className = "col-md-4 mb-4";
    card.innerHTML = `
      <div class="card h-100">
        <img src="${item.gambar}" class="card-img-top" alt="${item.nama}">
        <div class="card-body">
          <h5 class="card-title">${item.nama}</h5>
          <p class="card-text">${item.deskripsi}</p>
          <p class="card-text fw-bold">Rp ${item.harga}</p>
          <button class="btn btn-success" onclick="tambahKeranjang(${item.harga}, '${item.nama}')">Beli</button>
        </div>
      </div>`;
    list.appendChild(card);
  });
};
