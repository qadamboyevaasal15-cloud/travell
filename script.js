const tours = [
    { id: 1, name: "Samarkand Klassik", location: "Samarkand", duration: "3 kun 2 kecha", price: 2500000, emoji: "🕌" },
    { id: 2, name: "Buxoro Tarixi", location: "Buxoro", duration: "2 kun 1 kecha", price: 2000000, emoji: "🏛️" },
    { id: 3, name: "Chimgan Tabiat", location: "Chimgan", duration: "2 kun 1 kecha", price: 1500000, emoji: "🏔️" },
    { id: 4, name: "Shahrisabz Tarixi", location: "Shahrisabz", duration: "2 kun 1 kecha", price: 1800000, emoji: "🏰" },
    { id: 5, name: "Nukus va Muynoq", location: "Nukus", duration: "4 kun 3 kecha", price: 3500000, emoji: "🏜️" },
    { id: 6, name: "Termiz va Sherobod", location: "Termiz", duration: "3 kun 2 kecha", price: 2800000, emoji: "⛩️" }
];

const hotels = [
    { id: 1, name: "Registan Plaza", location: "Samarkand", rating: 4.8, price: 800000, emoji: "🏨" },
    { id: 2, name: "Amir's Hostel", location: "Buxoro", rating: 4.5, price: 450000, emoji: "🏨" },
    { id: 3, name: "Chimgan Resort", location: "Chimgan", rating: 4.7, price: 650000, emoji: "🏨" },
    { id: 4, name: "Grand Samarkand", location: "Samarkand", rating: 4.9, price: 1200000, emoji: "🏨" },
    { id: 5, name: "Buxoro Boutique", location: "Buxoro", rating: 4.6, price: 550000, emoji: "🏨" },
    { id: 6, name: "Chimgan Alpine", location: "Chimgan", rating: 4.4, price: 500000, emoji: "🏨" }
];

function renderTours() {
    const tourGrid = document.getElementById('tourGrid');
    tourGrid.innerHTML = tours.map(tour => `
        <div class="tour-card">
            <div class="tour-img">
                ${tour.emoji}
                <span class="duration"><i class="far fa-clock"></i> ${tour.duration}</span>
            </div>
            <div class="tour-info">
                <h3>${tour.name}</h3>
                <p class="location"><i class="fas fa-map-marker-alt"></i> ${tour.location}</p>
                <div class="price">${tour.price.toLocaleString()} so'm <span>/kishi</span></div>
                <button class="btn-primary" onclick="bookTour('${tour.name}')">Bron qilish</button>
            </div>
        </div>
    `).join('');
}

function renderHotels() {
    const hotelGrid = document.getElementById('hotelGrid');
    hotelGrid.innerHTML = hotels.map(hotel => `
        <div class="hotel-card">
            <div class="hotel-img">${hotel.emoji}</div>
            <div class="hotel-info">
                <h3>${hotel.name}</h3>
                <p class="location"><i class="fas fa-map-marker-alt"></i> ${hotel.location}</p>
                <div class="rating">${'★'.repeat(Math.floor(hotel.rating))}${'☆'.repeat(5 - Math.floor(hotel.rating))} ${hotel.rating}</div>
                <div class="price">${hotel.price.toLocaleString()} so'm / kecha</div>
                <button class="btn-primary" style="margin-top:15px;width:100%" onclick="bookHotel('${hotel.name}')">Bron qilish</button>
            </div>
        </div>
    `).join('');
}

function bookTour(tourName) {
    alert(`${tourName} turini bron qilish uchun forma to'ldiring. Siz bilan tez orada bog'lanamiz!`);
}

function bookHotel(hotelName) {
    alert(`${hotelName} mehmonxonasini bron qilish uchun forma to'ldiring. Siz bilan tez orada bog'lanamiz!`);
}

document.querySelector('.book-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('So\'rovingiz qabul qilindi! Tez orada siz bilan bog\'lanamiz.');
    e.target.reset();
});

document.querySelector('.btn-search').addEventListener('click', () => {
    alert('Qidiruv natijalari ko\'rsatiladi. Iltimos, kuting!');
});

window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.2)';
    } else {
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
    }
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

renderTours();
renderHotels();