document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', event => {
    event.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Certificate Modal Functionality
const modal = document.getElementById('certificateModal');
const modalImage = document.getElementById('modalImage');
const closeBtn = document.querySelector('.close');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

const certificateItems = document.querySelectorAll('.certificate-item');
const images = [
  './images/4.jpg',
  './images/11.jpg',
  './images/14.jpg',
  './images/17.jpg',
  './images/20.jpg',
  './images/22.jpg'
];

let currentIndex = 0;

certificateItems.forEach((item, index) => {
  item.addEventListener('click', () => {
    currentIndex = index;
    showImage(currentIndex);
    modal.style.display = 'flex';
  });
});

function showImage(index) {
  modalImage.src = images[index];
}

closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage(currentIndex);
});

nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % images.length;
  showImage(currentIndex);
});

// Close modal when clicking outside the image
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (modal.style.display === 'flex') {
    if (e.key === 'ArrowLeft') {
      prevBtn.click();
    } else if (e.key === 'ArrowRight') {
      nextBtn.click();
    } else if (e.key === 'Escape') {
      closeBtn.click();
    }
  }
});

// Initialize Leaflet map
var map = L.map('map').setView([8.9012, 124.5678], 13); // Coordinates for San Miguel, Manolo Fortich, Bukidnon

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

L.marker([8.9012, 124.5678]).addTo(map)
    .bindPopup('San Miguel, Manolo Fortich, Bukidnon')
    .openPopup();
