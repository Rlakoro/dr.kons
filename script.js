const chatToggle = document.getElementById("chat-toggle");
const chatContainer = document.getElementById("chat-container");
const chatBody = document.getElementById("chat-body");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

// Tampilkan / sembunyikan chat
chatToggle.addEventListener("click", () => {
  const isVisible = chatContainer.style.display === "flex";
  chatContainer.style.display = isVisible ? "none" : "flex";

  // Tampilkan pesan sambutan hanya sekali
  if (!isVisible && chatBody.childElementCount === 0) {
    addBotMessage("Halo! Selamat datang di Toko Alat Pancing DR.KONS 🎣");
    addBotMessage("Ada yang bisa kami bantu hari ini?");
  }
});

// Kirim pesan user
sendBtn.addEventListener("click", handleUserMessage);
userInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") handleUserMessage();
});

// Fungsi kirim pesan user
function handleUserMessage() {
  const text = userInput.value.trim();
  if (!text) return;

  addUserMessage(text);
  userInput.value = "";

  setTimeout(() => {
    const reply = getBotReply(text);
    addBotMessage(reply);
  }, 600);
}

// Tambah pesan user ke chat
function addUserMessage(text) {
  const msg = document.createElement("div");
  msg.className = "message user";
  msg.textContent = text;
  chatBody.appendChild(msg);
  chatBody.scrollTop = chatBody.scrollHeight;
}

// Tambah pesan bot ke chat
function addBotMessage(text) {
  const msg = document.createElement("div");
  msg.className = "message bot";
  msg.textContent = text;
  chatBody.appendChild(msg);
  chatBody.scrollTop = chatBody.scrollHeight;
}

// Logika chatbot 
function getBotReply(input) {
  const text = input.toLowerCase();

  if (text.includes("halo") || text.includes("hai") || text.includes("hi")) {
    return "Hai juga! Mau cari alat pancing jenis apa hari ini?";
  }
  if (text.includes("spill harga")) {
    return "Harga joran mulai dari Rp350.000, reel mulai Rp450.000. Mau lihat katalog lengkap?";
  }
  if (text.includes("boleh") || text.includes("ada alat apa saja?")) {
    return "disini banyak yang lengkap lho kak! Reel, joran, kail, senar, hingga umpan tersedia 🎣";
  }
  if (text.includes("alamat") || text.includes("dimana lokasi?")) {
    return "Kami berlokasi di universitas muhammadiyah gorontalo. Gampang ditemukan di Google Maps 😉";
  }
  if (text.includes("jam buka")) {
    return "Kami buka setiap hari pukul 08.00 - 21.00 WIB ⏰";
  }
  if (text.includes("hubungi") || text.includes("admin") || text.includes("wa")) {
    return "Silakan hubungi admin kami di WhatsApp: wa.me/6281234567890 📱";
  }
  if (text.includes("bisa hutang dulu?")) {
    return "ubur ubur ikan lele, cukile";
  }
  if (text.includes("terima kasih")) {
    return "sama-sama kakak tuik yang ganteng😘";
  }

  return "Maaf, bisa dijelaskan lebih detail? Kami siap bantu 😊";
}

      // Fungsi untuk menambah produk ke keranjang
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', function() {
                const cartCount = document.querySelector('.cart-count');
                let count = parseInt(cartCount.textContent);
                count++;
                cartCount.textContent = count;
                
                // Animasi sederhana
                const originalText = this.textContent;
                this.textContent = 'Ditambahkan!';
                this.style.backgroundColor = '#27ae60';
                
                setTimeout(() => {
                    this.textContent = originalText;
                    this.style.backgroundColor = '#1a5276';
                }, 1500);
            });
        });

        // Smooth scroll untuk navigasi
        document.querySelectorAll('nav a').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                if(targetId !== '#') {
                    document.querySelector(targetId).scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            });
        });