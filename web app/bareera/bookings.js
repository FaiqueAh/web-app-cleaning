// 1. DUMMY HISTORY DATA (So the app doesn't look empty)
const initialData = [
    {
        id: 101,
        service: "Office Cleaning",
        name: "John Doe",
        date: "2023-10-15",
        time: "09:00",
        address: "Office Floor 2",
        status: "History",
        price: "$20.00"
    },
    {
        id: 102,
        service: "Home Cleaning",
        name: "Ayesha R.",
        date: "2023-11-01",
        time: "14:00",
        address: "House 12, St 5",
        status: "Cancelled",
        price: "$18.00"
    }
];

// 2. LOAD DATA
document.addEventListener('DOMContentLoaded', () => {
    loadBookings('Upcoming');
});

function loadBookings(filterStatus) {
    const container = document.getElementById('booking-container');
    container.innerHTML = '';

    // Get Real Bookings from Storage + Dummy Data
    const savedBookings = JSON.parse(localStorage.getItem('bareera_bookings')) || [];
    const allBookings = [...savedBookings, ...initialData];

    // Filter
    const filtered = allBookings.filter(b => b.status === filterStatus);

    if(filtered.length === 0) {
        container.innerHTML = `
            <div style="text-align:center; margin-top:50px; color:#888;">
                <i class="fas fa-calendar-times" style="font-size:40px; margin-bottom:10px;"></i>
                <p>No ${filterStatus.toLowerCase()} bookings.</p>
            </div>`;
        return;
    }

    // Render Cards
    filtered.forEach(b => {
        // Determine Color based on status
        let badgeColor = 'green';
        if(b.status === 'History') badgeColor = 'grey';
        if(b.status === 'Cancelled') badgeColor = 'red';

        const card = document.createElement('div');
        card.className = 'cleaner-card'; // Reusing CSS from style.css
        
        card.innerHTML = `
            <div class="card-icon" style="background: #f5f5f5;">
                <i class="fas fa-calendar-day" style="color:${badgeColor}"></i>
            </div>
            <div class="card-info">
                <h4>${b.service}</h4>
                <p>${b.name} • <strong>${b.time}</strong></p>
                <p style="font-size: 11px; color: #888;">${b.date} • ${b.address}</p>
            </div>
            <div class="price-badge" style="background:${badgeColor}; color:white;">
                ${b.status}
            </div>
        `;
        container.appendChild(card);
    });
}

// 3. TAB FILTERING
function filterBookings(status, element) {
    // Update Active Tab
    document.querySelectorAll('.cat-pill').forEach(btn => btn.classList.remove('active'));
    element.classList.add('active');

    // Reload List
    loadBookings(status);
}