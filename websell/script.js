// Nomor WA
const nomorWA = "886972247243";

// Daftar produk (nama file tanpa folder)
const produkTas = [
  "1.jpg", "1,1.jpg", "1,2.jpg", 
  "2.jpg", "2,1.jpg", "2,2.jpg", "2,3.jpg", 
  "3.jpg", "4.jpg", "5.jpg", "6.jpg",
  "7.jpg", "8.jpg", "9.jpg", "10.jpg",
  "11.jpg", "12.jpg", "13.jpg", "14.jpg",
  "15.jpg", "16.jpg", "17.jpg", "18.jpg", "19.jpg",
  "20.jpg", "21.jpg", "22.jpg", "23.jpg"
  // bisa ditambahin lagi sesuai isi folder
];

document.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector(".products");

  if (container) {
    produkTas.forEach((file, index) => {
      const card = document.createElement("div");
      card.className = "product-card";
      card.setAttribute("data-id", index + 1);

      card.innerHTML = `
        <img src="file_produk/${file}" alt="Tas No.${index + 1}">
        <h3>Tas No.${index + 1}</h3>
        <button class="wa-btn">Beli via WhatsApp</button>
      `;

      container.appendChild(card);
    });

    // Event tombol WA
    document.querySelectorAll(".wa-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const productCard = btn.closest(".product-card");
        const productId = productCard.getAttribute("data-id");
        const productName = productCard.querySelector("h3").innerText;

        const pesan = `Halo kak, saya mau pesan ${productName} (No.${productId})`;
        const url = `https://wa.me/${nomorWA}?text=${encodeURIComponent(pesan)}`;
        window.open(url, "_blank");
      });
    });
  }
});
