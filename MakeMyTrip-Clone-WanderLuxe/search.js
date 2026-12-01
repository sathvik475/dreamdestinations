/**
 * WanderLuxe Search & Autocomplete Module
 * Handles simulated mock search data for Flights, Hotels, Trains, Buses, and Cabs.
 */

document.addEventListener('DOMContentLoaded', () => {
    // City Auto-suggestions mock
    const cities = [
        'Delhi (DEL)', 'Mumbai (BOM)', 'Bangalore (BLR)', 'Goa (GOI)', 
        'Kolkata (CCU)', 'Hyderabad (HYD)', 'Chennai (MAA)', 'Manali (KUU)', 'Dubai (DXB)'
    ];

    setupAutocomplete('f-from', 'f-from-sugg', cities);
    setupAutocomplete('f-to', 'f-to-sugg', cities);
    setupAutocomplete('h-city', 'h-city-sugg', cities);

    function setupAutocomplete(inputId, suggId, data) {
        const input = document.getElementById(inputId);
        const suggBox = document.getElementById(suggId);
        if (!input || !suggBox) return;

        input.addEventListener('input', () => {
            const val = input.value.toLowerCase();
            suggBox.innerHTML = '';
            if (!val) {
                suggBox.style.display = 'none';
                return;
            }
            const filtered = data.filter(item => item.toLowerCase().includes(val));
            if (filtered.length > 0) {
                suggBox.style.display = 'block';
                filtered.forEach(item => {
                    const div = document.createElement('div');
                    div.className = 'suggestion-item';
                    div.textContent = item;
                    div.addEventListener('click', () => {
                        input.value = item;
                        suggBox.style.display = 'none';
                    });
                    suggBox.appendChild(div);
                });
            } else {
                suggBox.style.display = 'none';
            }
        });
    }

    // Handle Hero Search Redirections
    const flightForm = document.getElementById('hero-flight-form');
    if (flightForm) {
        flightForm.addEventListener('submit', (e) => {
            e.preventDefault();
            window.location.href = 'flights.html';
        });
    }

    const hotelForm = document.getElementById('hero-hotel-form');
    if (hotelForm) {
        hotelForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const city = document.getElementById('h-city').value;
            window.location.href = `hotels.html?city=${encodeURIComponent(city)}`;
        });
    }

    const trainForm = document.getElementById('hero-train-form');
    if (trainForm) {
        trainForm.addEventListener('submit', (e) => {
            e.preventDefault();
            window.location.href = 'trains.html';
        });
    }

    const busForm = document.getElementById('hero-bus-form');
    if (busForm) {
        busForm.addEventListener('submit', (e) => {
            e.preventDefault();
            window.location.href = 'buses.html';
        });
    }

    const cabForm = document.getElementById('hero-cab-form');
    if (cabForm) {
        cabForm.addEventListener('submit', (e) => {
            e.preventDefault();
            window.location.href = 'cabs.html';
        });
    }

    const holidayForm = document.getElementById('hero-holiday-form');
    if (holidayForm) {
        holidayForm.addEventListener('submit', (e) => {
            e.preventDefault();
            window.location.href = 'holidays.html';
        });
    }

    // Render Results on Respective Pages
    renderFlights();
    renderHotels();
    renderTrains();
    renderBuses();
    renderCabs();
    renderHolidays();
});

// Render Mock Flights
function renderFlights() {
    const container = document.getElementById('flights-results-container');
    if (!container) return;

    const flights = [
        { id: 'f1', airline: 'IndiGo', code: '6E-241', time: '06:00 AM - 08:15 AM', duration: '2h 15m', price: 4599 },
        { id: 'f2', airline: 'Air India', code: 'AI-865', time: '09:30 AM - 11:50 AM', duration: '2h 20m', price: 5299 },
        { id: 'f3', airline: 'Vistara', code: 'UK-943', time: '01:15 PM - 03:30 PM', duration: '2h 15m', price: 6199 },
        { id: 'f4', airline: 'Akasa Air', code: 'QP-112', time: '05:00 PM - 07:25 PM', duration: '2h 25m', price: 4199 }
    ];

    container.innerHTML = flights.map(f => `
        <div class="result-card">
            <div class="result-info">
                <h3>${f.airline} <span style="font-size:0.85rem; color:var(--text-muted);">(${f.code})</span></h3>
                <div class="result-details">
                    <span>🕒 ${f.time}</span>
                    <span>⏱️ ${f.duration}</span>
                    <span>🟢 Non-Stop</span>
                </div>
            </div>
            <div class="result-pricing">
                <h2>₹${f.price}</h2>
                <button class="btn btn-primary btn-sm" onclick="openBookingModal('Flight', '${f.airline} (${f.code})', ${f.price})">Book Now</button>
            </div>
        </div>
    `).join('');
}

// Render Mock Hotels
function renderHotels() {
    const container = document.getElementById('hotels-results-container');
    if (!container) return;

    const hotels = [
        { id: 'h1', name: 'Grand Hyatt Beach Resort', location: 'Candolim, Goa', rating: '⭐️⭐️⭐️⭐️⭐️ (4.8/5)', price: 6499 },
        { id: 'h2', name: 'Taj Holiday Village Spa', location: 'Sinquerim, Goa', rating: '⭐️⭐️⭐️⭐️⭐️ (4.9/5)', price: 8999 },
        { id: 'h3', name: 'Lemon Tree Amarante Beach', location: 'Nerul, Goa', rating: '⭐️⭐️⭐️⭐️ (4.4/5)', price: 4299 }
    ];

    container.innerHTML = hotels.map(h => `
        <div class="result-card">
            <div class="result-info">
                <h3>${h.name}</h3>
                <div class="result-details">
                    <span>📍 ${h.location}</span>
                    <span>🌟 ${h.rating}</span>
                </div>
            </div>
            <div class="result-pricing">
                <h2>₹${h.price} <span style="font-size:0.8rem; color:var(--text-muted);">/ night</span></h2>
                <button class="btn btn-primary btn-sm" onclick="openBookingModal('Hotel', '${h.name}', ${h.price})">Book Room</button>
            </div>
        </div>
    `).join('');
}

// Render Mock Trains
function renderTrains() {
    const container = document.getElementById('trains-results-container');
    if (!container) return;

    const trains = [
        { id: 't1', name: 'Rajdhani Express (12302)', time: '04:55 PM - 09:55 AM (Next Day)', class: '3A / 2A / 1A', price: 2350 },
        { id: 't2', name: 'Duronto Express (12260)', time: '08:20 PM - 12:40 PM (Next Day)', class: '3A / 2A / SL', price: 1850 },
        { id: 't3', name: 'Poorva Express (12382)', time: '11:35 AM - 08:05 AM (Next Day)', class: '3A / SL', price: 1250 }
    ];

    container.innerHTML = trains.map(t => `
        <div class="result-card">
            <div class="result-info">
                <h3>${t.name}</h3>
                <div class="result-details">
                    <span>🕒 ${t.time}</span>
                    <span>💺 Available Classes: ${t.class}</span>
                </div>
            </div>
            <div class="result-pricing">
                <h2>₹${t.price}</h2>
                <button class="btn btn-primary btn-sm" onclick="openBookingModal('Train', '${t.name}', ${t.price})">Book Ticket</button>
            </div>
        </div>
    `).join('');
}

// Render Mock Buses
function renderBuses() {
    const container = document.getElementById('buses-results-container');
    if (!container) return;

    const buses = [
        { id: 'b1', name: 'SRS Travels (Volvo Multi-Axle AC Sleeper)', time: '07:00 PM - 07:30 AM', seats: '14 Seats Left', price: 1499 },
        { id: 'b2', name: 'KSRTC Airavat Club Class (Scania)', time: '09:00 PM - 08:00 AM', seats: '8 Seats Left', price: 1299 }
    ];

    container.innerHTML = buses.map(b => `
        <div class="result-card">
            <div class="result-info">
                <h3>${b.name}</h3>
                <div class="result-details">
                    <span>🕒 ${b.time}</span>
                    <span>💺 ${b.seats}</span>
                </div>
            </div>
            <div class="result-pricing">
                <h2>₹${b.price}</h2>
                <button class="btn btn-primary btn-sm" onclick="openBookingModal('Bus', '${b.name}', ${b.price})">Select Seats</button>
            </div>
        </div>
    `).join('');
}

// Render Mock Cabs
function renderCabs() {
    const container = document.getElementById('cabs-results-container');
    if (!container) return;

    const cabs = [
        { id: 'c1', name: 'Sedan (Dzire / Etios)', desc: 'AC, 4 Seats, Free Wi-Fi, Professional Driver', price: 2899 },
        { id: 'c2', name: 'SUV Luxury (Innova Crysta)', desc: 'AC, 6-7 Seats, Ample Luggage Space', price: 4499 }
    ];

    container.innerHTML = cabs.map(c => `
        <div class="result-card">
            <div class="result-info">
                <h3>${c.name}</h3>
                <p style="color:var(--text-muted); font-size:0.9rem;">${c.desc}</p>
            </div>
            <div class="result-pricing">
                <h2>₹${c.price}</h2>
                <button class="btn btn-primary btn-sm" onclick="openBookingModal('Cab', '${c.name}', ${c.price})">Book Cab</button>
            </div>
        </div>
    `).join('');
}

// Render Mock Holidays
function renderHolidays() {
    const container = document.getElementById('holidays-results-container');
    if (!container) return;

    const holidays = [
        { id: 'hld1', title: 'Maldives Beach Paradise (5 Days / 4 Nights)', desc: 'Overwater Villa Stay, Speedboat Transfers & All Meals', price: 54999 },
        { id: 'hld2', title: 'Kashmir Valley Winter Retreat (6 Days)', desc: 'Srinagar Houseboat, Gulmarg Gondola Ride & Hotels', price: 32999 },
        { id: 'hld3', title: 'Switzerland Alpine Magic (8 Days)', desc: 'Zurich, Interlaken, Mt. Titlis & Rail Pass Included', price: 124999 }
    ];

    container.innerHTML = holidays.map(h => `
        <div class="result-card">
            <div class="result-info">
                <h3>${h.title}</h3>
                <p style="color:var(--text-muted); font-size:0.9rem; margin-top:5px;">${h.desc}</p>
            </div>
            <div class="result-pricing">
                <h2>₹${h.price}</h2>
                <button class="btn btn-primary btn-sm" onclick="openBookingModal('Holiday', '${h.title}', ${h.price})">Book Package</button>
            </div>
        </div>
    `).join('');
}