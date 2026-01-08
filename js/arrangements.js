// Demo podaci
const arrangementsData = {
    evropa: [
        { name: 'Prague', info: 'A romantic city on the Vltava River.', price: 350, image: 'img/room-slider/room-1.jpg', rating: 4.7 },
        { name: 'Berlin', info: 'The capital of Germany.', price: 400, image: 'img/room-slider/room-2.jpg', rating: 4.5 },
        { name: 'Budapest', info: 'City on the Danube River.', price: 320, image: 'img/room-slider/room-3.jpg', rating: 4.6 }
    ],
    leto: [
        { name: 'Crete', info: 'Summer vacation on a Greek island.', price: 600, image: 'img/room-slider/room-4.jpg', rating: 4.8 },
        { name: 'Antalya', info: 'Turkish Riviera.', price: 550, image: 'img/room-slider/room-5.jpg', rating: 4.7 },
        { name: 'Mallorca', info: 'Spanish island.', price: 700, image: 'img/room-slider/room-6.jpg', rating: 4.9 }
    ],
    zima: [
        { name: 'Kopaonik', info: 'The most famous Serbian ski resort.', price: 450, image: 'img/room-slider/room-1.jpg', rating: 4.6 },
        { name: 'Alps', info: 'Skiing in Italy.', price: 800, image: 'img/room-slider/room-2.jpg', rating: 4.9 },
        { name: 'Zlatibor', info: 'Mountain for relaxation.', price: 400, image: 'img/room-slider/room-3.jpg', rating: 4.5 }
    ]
};

const groupSelect = document.getElementById('groupSelect');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const arrangementsList = document.getElementById('arrangementsList');

function renderArrangements() {
    const group = groupSelect.value;
    let arrs = arrangementsData[group].slice();
    const search = searchInput.value.toLowerCase();
    if (search) {
        arrs = arrs.filter(a => a.name.toLowerCase().includes(search) || a.price.toString().includes(search));
    }
    if (sortSelect.value === 'name') {
        arrs.sort((a, b) => a.name.localeCompare(b.name));
    } else {
        arrs.sort((a, b) => a.price - b.price);
    }
    arrangementsList.innerHTML = arrs.map(a => `
        <div class="col-md-4 mb-4">
            <div class="card h-100 shadow-sm">
                <img src="${a.image}" class="card-img-top" alt="${a.name}" style="height:180px;object-fit:cover;">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${a.name}</h5>
                    <p class="card-text">${a.info}</p>
                    <p class="card-text">Price: <strong>${a.price} €</strong></p>
                    <p class="card-text">Average rating: <strong>${a.rating}</strong></p>
                    <button class="btn btn-primary mt-auto" onclick="reserveArrangement('${group}','${a.name}')">Book Now</button>
                </div>
            </div>
        </div>
    `).join('');
}

groupSelect.addEventListener('change', renderArrangements);
searchInput.addEventListener('input', renderArrangements);
sortSelect.addEventListener('change', renderArrangements);

document.addEventListener('DOMContentLoaded', renderArrangements);
// Popuni filtere iz URL parametara
document.addEventListener('DOMContentLoaded', function() {
    const params = new URLSearchParams(window.location.search);
    const group = params.get('group');
    const search = params.get('search');
    const sort = params.get('sort');
    if (group && groupSelect) groupSelect.value = group;
    if (search && searchInput) searchInput.value = search;
    if (sort && sortSelect) sortSelect.value = sort;
    renderArrangements();
});

function reserveArrangement(group, name) {
    var user = localStorage.getItem('currentUser');
    if (!user) {
        alert('You must be logged in to make a reservation.');
        window.location.href = 'login.html';
        return;
    }
    // Find arrangement by name and group
    var arr = (arrangementsData[group]||[]).find(a => a.name === name);
    if (!arr) {
        alert('Error: arrangement not found.');
        return;
    }
    // Get dates from URL params
    const params = new URLSearchParams(window.location.search);
    var start = params.get('start') || '';
    var end = params.get('end') || '';
    if (!start || !end) {
        // If no dates, use today and +5 days as fallback
        var today = new Date();
        start = today.toISOString().slice(0,10);
        end = new Date(today.getTime() + 5*24*60*60*1000).toISOString().slice(0,10);
    }
    var reservation = {
        user: user,
        name: arr.name,
        start: start,
        end: end
    };
    var reservations = JSON.parse(localStorage.getItem('reservations')||'[]');
    reservations.push(reservation);
    localStorage.setItem('reservations', JSON.stringify(reservations));
    alert('Reservation saved successfully!');
    window.location.href = 'mojnalog.html';
}
