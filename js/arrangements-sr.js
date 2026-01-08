// Demo podaci
const arrangementsData = {
    evropa: [
        { name: 'Prag', info: 'Romantičan grad na reci Vltavi.', price: 350, image: 'img/room-slider/room-1.jpg', rating: 4.7 },
        { name: 'Berlin', info: 'Glavni grad Nemačke.', price: 400, image: 'img/room-slider/room-2.jpg', rating: 4.5 },
        { name: 'Budimpešta', info: 'Grad na Dunavu.', price: 320, image: 'img/room-slider/room-3.jpg', rating: 4.6 }
    ],
    leto: [
        { name: 'Krit', info: 'Letovanje na grčkom ostrvu.', price: 600, image: 'img/room-slider/room-4.jpg', rating: 4.8 },
        { name: 'Antalija', info: 'Turska rivijera.', price: 550, image: 'img/room-slider/room-5.jpg', rating: 4.7 },
        { name: 'Majorka', info: 'Špansko ostrvo.', price: 700, image: 'img/room-slider/room-6.jpg', rating: 4.9 }
    ],
    zima: [
        { name: 'Kopaonik', info: 'Najpoznatiji srpski ski centar.', price: 450, image: 'img/room-slider/room-1.jpg', rating: 4.6 },
        { name: 'Alpi', info: 'Skijanje u Italiji.', price: 800, image: 'img/room-slider/room-2.jpg', rating: 4.9 },
        { name: 'Zlatibor', info: 'Planina za odmor.', price: 400, image: 'img/room-slider/room-3.jpg', rating: 4.5 }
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
                    <p class="card-text">Cena: <strong>${a.price} €</strong></p>
                    <p class="card-text">Prosečna ocena: <strong>${a.rating}</strong></p>
                    <button class="btn btn-primary mt-auto" onclick="reserveArrangement('${group}','${a.name}')">Rezerviši</button>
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
        alert('Morate biti prijavljeni da biste napravili rezervaciju.');
        window.location.href = 'login-sr.html';
        return;
    }
    var arr = (arrangementsData[group]||[]).find(a => a.name === name);
    if (!arr) {
        alert('Greška: aranžman nije pronađen.');
        return;
    }
    const params = new URLSearchParams(window.location.search);
    var start = params.get('start') || '';
    var end = params.get('end') || '';
    if (!start || !end) {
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
    alert('Rezervacija uspešno sačuvana!');
    window.location.href = 'mojnalog-sr.html';
}
