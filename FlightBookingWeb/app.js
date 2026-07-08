/* app.js - shared JS for multiple pages (frontend-only) */
const STORAGE_KEY = 'fbp_flights_v1';
const BOOKINGS_KEY = 'fbp_bookings_v1';

const WAITLIST_KEY = 'fbp_waitlist_v1';

function loadWaitlist(){
  const raw = localStorage.getItem(WAITLIST_KEY);
  if(!raw){ localStorage.setItem(WAITLIST_KEY, JSON.stringify([])); return []; }
  try { return JSON.parse(raw); } catch(e){
    localStorage.setItem(WAITLIST_KEY, JSON.stringify([]));
    return [];
  }
}

function saveWaitlist(arr){
  localStorage.setItem(WAITLIST_KEY, JSON.stringify(arr));
}



function defaultFlights(){
  return [
    {id:'F001', airline:'AirBlue', from:'Mumbai', to:'Delhi', price:3200, seats:40},
    {id:'F002', airline:'SkyJet', from:'Delhi', to:'Bengaluru', price:4200, seats:30},
    {id:'F003', airline:'IndiAir', from:'Kolkata', to:'Chennai', price:3800, seats:25},
    {id:'F004', airline:'Vayu', from:'Mumbai', to:'Bengaluru', price:4500, seats:10},
    {id:'F005', airline:'AirNova', from:'Pune', to:'Hyderabad', price:2900, seats:50}
  ];
}
function loadFlights(){
  const raw = localStorage.getItem(STORAGE_KEY);
  if(!raw){ const d = defaultFlights(); localStorage.setItem(STORAGE_KEY, JSON.stringify(d)); return d; }
  try { return JSON.parse(raw); } catch(e){ const d = defaultFlights(); localStorage.setItem(STORAGE_KEY, JSON.stringify(d)); return d; }
}
function saveFlights(arr){ localStorage.setItem(STORAGE_KEY, JSON.stringify(arr)); }

function loadBookings(){
  const raw = localStorage.getItem(BOOKINGS_KEY);
  if(!raw){ localStorage.setItem(BOOKINGS_KEY, JSON.stringify([])); return []; }
  try { return JSON.parse(raw); } catch(e){ localStorage.setItem(BOOKINGS_KEY, JSON.stringify([])); return []; }
}
function saveBookings(arr){ localStorage.setItem(BOOKINGS_KEY, JSON.stringify(arr)); }

/* Utility to build flights table HTML */
function flightsTableHTML(flights, showActions=true){
  let html = '<table class="flight-table"><thead><tr><th>ID</th><th>Airline</th><th>From</th><th>To</th><th>Price</th><th>Seats</th>';
  if(showActions) html += '<th>Action</th>';
  html += '</tr></thead><tbody>';
  for(const f of flights){
    html += `<tr>
      <td>${f.id}</td>
      <td>${f.airline}</td>
      <td>${f.from}</td>
      <td>${f.to}</td>
      <td>${f.price}</td>
      <td>${f.seats}</td>`;
    if(showActions){
      html += `<td><button class="book-now" data-id="${f.id}">Book</button></td>`;
    }
    html += '</tr>';
  }
  html += '</tbody></table>';
  return html;
}

/* Page-specific functions */
function renderFlightsPage(options){
  const container = document.getElementById('flights-container');
  if(!container) return;
  let flights = loadFlights();
  const searchVal = (document.getElementById('search-input')||{value:''}).value.trim().toLowerCase();
  const sortVal = (document.getElementById('sort-select')||{value:'none'}).value;

  /*sorting*/
  if(searchVal){
    flights = flights.filter(f => (f.from+' '+f.to+' '+f.airline+' '+f.id).toLowerCase().includes(searchVal));
  }
  if(sortVal==='price-asc') flights.sort((a,b)=>a.price-b.price);
  if(sortVal==='price-desc') flights.sort((a,b)=>b.price-a.price);
  container.innerHTML = flightsTableHTML(flights,true);
  Array.from(document.getElementsByClassName('book-now')).forEach(b=>{
    b.onclick = ()=>{ window.location.href='book.html?flight='+b.dataset.id; };
  });
}

function renderAdminTable(){
  const container = document.getElementById('admin-flights-table');
  if(!container) return;
  const flights = loadFlights();
  container.innerHTML = flightsTableHTML(flights,false).replace('</tbody></table>','</tbody></table>');
  // append admin actions
  const rows = flights.map(f=>`
    <tr>
      <td>${f.id}</td><td>${f.airline}</td><td>${f.from}</td><td>${f.to}</td><td>${f.price}</td><td>${f.seats}</td>
      <td>
        <button class="admin-edit" data-id="${f.id}">Edit</button>
        <button class="admin-delete" data-id="${f.id}">Delete</button>
      </td>
    </tr>
  `).join('');
  container.innerHTML = '<table><thead><tr><th>ID</th><th>Airline</th><th>From</th><th>To</th><th>Price</th><th>Seats</th><th>Actions</th></tr></thead><tbody>'+rows+'</tbody></table>';
  Array.from(document.getElementsByClassName('admin-edit')).forEach(b=>{
    b.onclick = ()=>{
      const id = b.dataset.id;
      const flights = loadFlights();
      const f = flights.find(x=>x.id===id);
      if(!f) return alert('Not found');
      document.getElementById('admin-id').value = f.id;
      document.getElementById('admin-airline').value = f.airline;
      document.getElementById('admin-from').value = f.from;
      document.getElementById('admin-to').value = f.to;
      document.getElementById('admin-price').value = f.price;
      document.getElementById('admin-seats').value = f.seats;
      window.scrollTo({top:0, behavior:'smooth'});
    };
  });
  Array.from(document.getElementsByClassName('admin-delete')).forEach(b=>{
    b.onclick = ()=>{
      if(!confirm('Delete flight?')) return;
      const id = b.dataset.id;
      let flights = loadFlights();
      flights = flights.filter(x=>x.id!==id);
      saveFlights(flights);
      renderAdminTable();
    };
  });
}

function bookFlightByForm(){
  const flightId = (document.getElementById('book-flight-id')||{value:''}).value.trim();
  const user = (document.getElementById('book-user-name')||{value:'Guest'}).value.trim() || 'Guest';
  const seats = parseInt((document.getElementById('book-seats')||{value:'1'}).value) || 1;

  let flights = loadFlights();
  const idx = flights.findIndex(f=>f.id===flightId);
  if(idx===-1){ alert('Flight not found'); return; }
  if(seats<=0){ alert('Enter valid seats'); return; }

  /* If seats NOT available → WAITLIST (QUEUE) */
  if(flights[idx].seats < seats){
    const waitlist = loadWaitlist();
    waitlist.push({
      flightId,
      userName: user,
      seats,
      time: new Date().toISOString()
    });
    saveWaitlist(waitlist);
    alert('Seats not available. Added to waiting list.');
    return;
  }

  /* Normal booking */
  flights[idx].seats -= seats;
  saveFlights(flights);

  const bookings = loadBookings();
  const booking = {
    bookingId: 'B'+Date.now(),
    flightId,
    userName: user,
    seats,
    time: new Date().toISOString()
  };
  bookings.push(booking);
  saveBookings(bookings);

  alert('Booking successful: ' + booking.bookingId);
  window.location.href='cancel.html';
}

function renderBookingsList(){
  const container = document.getElementById('bookings-list');
  if(!container) return;
  const bookings = loadBookings();
  if(bookings.length===0){ container.innerHTML = '<p>No bookings yet.</p>'; return; }
  const flights = loadFlights();
  let rows = bookings.map(b=>{
    const f = flights.find(x=>x.id===b.flightId) || {airline:'-', from:'-', to:'-'};
    return `<tr><td>${b.bookingId}</td><td>${b.flightId} (${f.airline})</td><td>${b.userName}</td><td>${b.seats}</td><td>${new Date(b.time).toLocaleString()}</td></tr>`;
  }).join('');
  container.innerHTML = '<table><thead><tr><th>Booking ID</th><th>Flight</th><th>User</th><th>Seats</th><th>Time</th></tr></thead><tbody>'+rows+'</tbody></table>';
}

function cancelLastBooking(){
  let bookings = loadBookings();
  if(bookings.length === 0){
    alert("No bookings");
    return;
  }

  // STACK: cancel last booking
  const toCancel = bookings.pop();

  let flights = loadFlights();
  const idx = flights.findIndex(
    f => f.id.trim().toLowerCase() === toCancel.flightId.trim().toLowerCase()
  );

  if(idx >= 0){
    flights[idx].seats += toCancel.seats;
  }

  // QUEUE: find first eligible waiting-list request for SAME flight
  let waitlist = loadWaitlist();
  let confirmed = false;

  for(let i = 0; i < waitlist.length; i++){
    const w = waitlist[i];

    if(
      w.flightId.trim().toLowerCase() === toCancel.flightId.trim().toLowerCase() &&
      flights[idx].seats >= w.seats
    ){
      // Confirm this waiting request
      flights[idx].seats -= w.seats;

      bookings.push({
        bookingId: 'B' + Date.now(),
        flightId: w.flightId,
        userName: w.userName,
        seats: w.seats,
        time: new Date().toISOString()
      });

      waitlist.splice(i, 1); // remove from queue
      alert("Waiting list booking confirmed for " + w.userName);
      confirmed = true;
      break;
    }
  }

  saveWaitlist(waitlist);
  saveFlights(flights);
  saveBookings(bookings);
  renderBookingsList();

  alert("Cancelled booking " + toCancel.bookingId);
}





/* Admin save function */
function adminSaveFlight(){
  const id = (document.getElementById('admin-id')||{value:''}).value.trim();
  if(!id) { alert('Enter ID'); return; }
  const f = {
    id,
    airline: (document.getElementById('admin-airline')||{value:'Airline'}).value.trim() || 'AirLine',
    from: (document.getElementById('admin-from')||{value:'CityA'}).value.trim() || 'CityA',
    to: (document.getElementById('admin-to')||{value:'CityB'}).value.trim() || 'CityB',
    price: parseInt((document.getElementById('admin-price')||{value:'1000'}).value) || 1000,
    seats: parseInt((document.getElementById('admin-seats')||{value:'20'}).value) || 20
  };
  let flights = loadFlights();
  const idx = flights.findIndex(x=>x.id===id);
  if(idx>=0) flights[idx] = f; else flights.push(f);
  saveFlights(flights);
  renderAdminTable();
  alert('Saved');
}

/* Helper to prefill book form if query param provided */
function prefillBookFromQuery(){
  const params = new URLSearchParams(window.location.search);
  const flight = params.get('flight');
  if(flight){
    const el = document.getElementById('book-flight-id');
    if(el) el.value = flight;
  }
}

/* Initialize when DOM loaded */
document.addEventListener('DOMContentLoaded', ()=>{
  // Flights page
  if(document.getElementById('flights-container')){
    renderFlightsPage();
    const search = document.getElementById('search-input');
    if(search) search.addEventListener('input', renderFlightsPage);
    const sort = document.getElementById('sort-select');
    if(sort) sort.addEventListener('change', renderFlightsPage);
    document.getElementById('refresh-btn')?.addEventListener('click', renderFlightsPage);
  }
  // Book page
  if(document.getElementById('book-form')){
    prefillBookFromQuery();
    document.getElementById('book-btn')?.addEventListener('click', bookFlightByForm);
  }
  // Cancel/bookings page
  if(document.getElementById('bookings-list')){
    renderBookingsList();
    document.getElementById('cancel-last')?.addEventListener('click', cancelLastBooking);
  }
  // Admin
  if(document.getElementById('admin-flights-table')){
    renderAdminTable();
    document.getElementById('admin-add')?.addEventListener('click', adminSaveFlight);
    document.getElementById('admin-reset')?.addEventListener('click', ()=>{
      document.getElementById('admin-id').value=''; document.getElementById('admin-airline').value=''; document.getElementById('admin-from').value=''; document.getElementById('admin-to').value=''; document.getElementById('admin-price').value=''; document.getElementById('admin-seats').value='';
    });
  }
});
