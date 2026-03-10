// 1. DATA
const cleaners = [
    { id: 1, name: "Fatima Ali", role: "Home Cleaning", price: "$15.00", rating: 4.8 },
    { id: 2, name: "Sana Khan", role: "Deep Cleaning", price: "$25.00", rating: 5.0 },
    { id: 3, name: "John Doe", role: "Office Cleaning", price: "$20.00", rating: 4.5 },
    { id: 4, name: "Ayesha R.", role: "Home Cleaning", price: "$18.00", rating: 4.7 }
];
const reviews = [
    { user: "Sarah", text: "Great service!", stars: 5 },
    { user: "Ali", text: "Good job.", stars: 4 }
];
let selectedCleaner = null;

// 2. INIT
document.addEventListener('DOMContentLoaded', () => { loadCleaners(); });

// 3. HOME & FILTERS
function loadCleaners(filter = 'all') {
    const list = document.getElementById('cleaners-list');
    list.innerHTML = '';
    const filtered = filter === 'all' ? cleaners : cleaners.filter(c => c.role.includes(filter));
    filtered.forEach(c => {
        const div = document.createElement('div');
        div.className = 'cleaner-card';
        div.onclick = () => openBooking(c);
        div.innerHTML = `<div class="card-icon"><i class="fas fa-broom"></i></div>
            <div class="card-info"><h4>${c.name}</h4><p>${c.role} • <i class="fas fa-star" style="color:orange;font-size:10px"></i> ${c.rating}</p></div>
            <div class="price-badge">${c.price}/hr</div>`;
        list.appendChild(div);
    });
}
function filterCleaners(cat, el) {
    document.querySelectorAll('.cat-pill').forEach(b => b.classList.remove('active'));
    el.classList.add('active');
    loadCleaners(cat);
}
function searchCleaners() {
    const val = document.getElementById('search-input').value.toLowerCase();
    const list = document.getElementById('cleaners-list');
    list.innerHTML = '';
    const filtered = cleaners.filter(c => c.name.toLowerCase().includes(val) || c.role.toLowerCase().includes(val));
    filtered.forEach(c => {
        const div = document.createElement('div');
        div.className = 'cleaner-card'; div.onclick = () => openBooking(c);
        div.innerHTML = `<div class="card-icon"><i class="fas fa-broom"></i></div><div class="card-info"><h4>${c.name}</h4><p>${c.role}</p></div><div class="price-badge">${c.price}</div>`;
        list.appendChild(div);
    });
}

// 4. BOOKING
function openBooking(person) {
    selectedCleaner = person;
    document.getElementById('detail-name').innerText = person.name;
    document.getElementById('detail-role').innerText = person.role;
    document.getElementById('detail-price').innerText = person.price + "/hr";
    document.getElementById('detail-rating').innerText = person.rating;
    document.getElementById('booking-address').value = ''; 
    document.getElementById('booking-date').value = '';
    document.getElementById('booking-time').value = '';
    document.getElementById('booking-screen').classList.remove('hidden');
}
function toggleFavorite() {
    const btn = document.getElementById('fav-btn');
    btn.classList.toggle('fav-active');
    btn.querySelector('i').classList.toggle('fas');
    btn.querySelector('i').classList.toggle('far');
}
function goHome() { document.getElementById('booking-screen').classList.add('hidden'); }

// 5. PAYMENT FLOW
function goToPayment() {
    const addr = document.getElementById('booking-address').value;
    const date = document.getElementById('booking-date').value;
    const time = document.getElementById('booking-time').value;
    if(addr === "") { alert("Please enter your address!"); return; }
    if(!date || !time) { alert("Please select Date & Time!"); return; }
    document.getElementById('payment-method-screen').classList.remove('hidden');
}
function backToBooking() { document.getElementById('payment-method-screen').classList.add('hidden'); }
function openCardPayment() {
    document.getElementById('payment-method-screen').classList.add('hidden');
    document.getElementById('payment-screen').classList.remove('hidden');
}
function openWalletPayment() {
    document.getElementById('payment-method-screen').classList.add('hidden');
    document.getElementById('wallet-screen').classList.remove('hidden');
}
function backToMethods() {
    document.getElementById('payment-screen').classList.add('hidden');
    document.getElementById('wallet-screen').classList.add('hidden');
    document.getElementById('payment-method-screen').classList.remove('hidden');
}

// --- THIS IS THE CRITICAL PART THAT WAS MISSING OR BROKEN ---
function processPayment(method) {
    const btn = document.querySelector('#payment-screen .main-btn');
    const inputs = document.querySelectorAll('#payment-screen input');
    let filled = true; inputs.forEach(i => { if(i.value === '') filled = false; });
    if(!filled) { alert("Enter demo details!"); return; }

    const original = btn.innerText; btn.innerText = "Processing...";
    setTimeout(() => {
        btn.innerText = original;
        document.getElementById('payment-screen').classList.add('hidden');
        
        saveBooking(method); // <--- SAVES DATA
        showReceipt(method);
    }, 1500);
}

function processWalletPayment() {
    const btn = document.querySelector('#wallet-screen .main-btn');
    if(document.getElementById('wallet-number').value.length < 10) { alert("Enter valid number!"); return; }
    const original = btn.innerText; btn.innerText = "Processing...";
    setTimeout(() => {
        btn.innerText = original;
        document.getElementById('wallet-screen').classList.add('hidden');
        
        saveBooking("Easypaisa / JazzCash"); // <--- SAVES DATA
        showReceipt("Easypaisa / JazzCash");
    }, 1500);
}

// 6. SAVE FUNCTION (Connects to Bookings Page)
function saveBooking(method) {
    const newBooking = {
        id: Date.now(),
        service: selectedCleaner.role,
        name: selectedCleaner.name,
        date: document.getElementById('booking-date').value,
        time: document.getElementById('booking-time').value,
        address: document.getElementById('booking-address').value,
        price: selectedCleaner.price,
        status: "Upcoming",
        method: method
    };
    
    // Save to Browser Memory
    let bookings = JSON.parse(localStorage.getItem('bareera_bookings')) || [];
    bookings.push(newBooking);
    localStorage.setItem('bareera_bookings', JSON.stringify(bookings));
}

// 7. RECEIPT
function showReceipt(method) {
    document.getElementById('receipt-name').innerText = selectedCleaner.name;
    document.getElementById('receipt-service').innerText = selectedCleaner.role;
    document.getElementById('receipt-date').innerText = document.getElementById('booking-date').value;
    document.getElementById('receipt-time').innerText = document.getElementById('booking-time').value;
    document.getElementById('receipt-price').innerText = selectedCleaner.price;
    document.getElementById('receipt-method').innerText = method;
    document.getElementById('receipt-screen').classList.remove('hidden');
}

function goHomeFull() {
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
}

// 8. REVIEWS
function openReviews() {
    const list = document.getElementById('reviews-list'); list.innerHTML = '';
    reviews.forEach(r => {
        const d = document.createElement('div'); d.className = 'review-item';
        d.innerHTML = `<div style="display:flex;justify-content:space-between;font-weight:bold;font-size:14px"><span>${r.user}</span><span style="color:orange">${'★'.repeat(r.stars)}</span></div><p style="font-size:12px;color:#666">${r.text}</p>`;
        list.appendChild(d);
    });
    document.getElementById('reviews-screen').classList.remove('hidden');
}
function addReview() {
    const txt = document.getElementById('new-review-text').value;
    if(txt) { reviews.push({user:"You", text:txt, stars:5}); openReviews(); document.getElementById('new-review-text').value=''; }
}
function closeReviews() { document.getElementById('reviews-screen').classList.add('hidden'); }

// Add to the bottom of script.js
function toggleProfileMenu() {
    document.getElementById('profile-menu').classList.remove('hidden');
}