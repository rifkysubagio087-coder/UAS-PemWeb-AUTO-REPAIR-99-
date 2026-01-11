// Ambil elemen form
const form = document.querySelector('form');

// Tambahkan event listener untuk submit
form.addEventListener('submit', function(e) {
    // Prevent default form submission
    e.preventDefault();
    
    // Ambil nilai dari input
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Validasi sederhana
    if (!name || !email || !message) {
        alert('Mohon isi semua field!');
        return;
    }
    
    // Validasi email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Format email tidak valid!');
        return;
    }
    
    const phoneNumber = '6281216657110';
    const whatsappMessage = `Halo, saya ingin memberikan saran dan kritik:

    Nama: ${name}
    Email: ${email}

    Pesan:
    ${message}`;
    
    // Buat URL WhatsApp dengan encodeURIComponent
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    
    // Buka WhatsApp di tab baru
    window.open(whatsappURL, '_blank');
    
    // Reset form setelah 1 detik
    setTimeout(() => {
        form.reset();
    }, 1000);
});