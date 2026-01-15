document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', event => {
    event.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Initialize Leaflet map
var map = L.map('map').setView([8.9012, 124.5678], 13); // Coordinates for San Miguel, Manolo Fortich, Bukidnon

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

L.marker([8.9012, 124.5678]).addTo(map)
    .bindPopup('San Miguel, Manolo Fortich, Bukidnon')
    .openPopup();
