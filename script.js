// Filter cards based on search input
function filterCards() {
  const input = document.getElementById('searchInput').value.toLowerCase();
  const cards = document.querySelectorAll('.container .card');

  cards.forEach(card => {
    const text = card.textContent.toLowerCase();
    if (text.includes(input)) {
      card.style.display = '';
    } else {
      card.style.display = 'none';
    }
  });
}

// On pesan.html, set the destination dropdown based on URL param
window.addEventListener('DOMContentLoaded', () => {
  // Only run if on pesan.html (check form presence)
  const bookingForm = document.getElementById('bookingForm');
  if (!bookingForm) return;

  // Set destination from URL parameter if available
  const params = new URLSearchParams(window.location.search);
  const destination = params.get('destination');
  if (destination) {
    const select = document.getElementById('destination');
    if (select) {
      select.value = destination;
    }
  }

  // Handle form submission
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const destination = document.getElementById('destination').value;
    const date = document.getElementById('date').value;

    if (!name || !email || !phone || !destination || !date) {
      alert('Mohon lengkapi semua data sebelum memesan.');
      return;
    }

    // Simple email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      alert('Email tidak valid.');
      return;
    }

    // Simple phone validation (numbers and +)
    const phonePattern = /^[\d+]+$/;
    if (!phonePattern.test(phone)) {
      alert('Nomor telepon tidak valid.');
      return;
    }

    // Confirm booking
    alert(`Terima kasih ${name}! Pesanan untuk destinasi ${destination} pada tanggal ${date} telah diterima. Kami akan menghubungi Anda melalui email ${email}.`);

    // Reset form
    bookingForm.reset();

    // Kembalikan dropdown ke default
    const select = document.getElementById('destination');
    if (select) select.value = '';
  });
});
