// Burger Menu Toggle
const burgerMenu = document.getElementById('burger-menu');
const navMenu = document.getElementById('nav-menu');

burgerMenu.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  burgerMenu.classList.toggle('active'); // Toggle burger icon animation
});

// Initialize Glide.js
new Glide('.glide', {
    type: 'carousel',
    perView: 1,
    autoplay: 3000
  }).mount();
  
  // Initialize AOS
  AOS.init({
    duration: 1000,
    once: true
  });
  
  // Initialize Leaflet Map
  const map = L.map('map-container').setView([51.505, -0.09], 13);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
  }).addTo(map);
  
  L.marker([51.5, -0.09]).addTo(map)
    .bindPopup('Travel Paradise!')
    .openPopup();

    // Cleave.js
const phoneInput = new Cleave('#phone-input', {
  phone: true,
  phoneRegionCode: 'CA'
});