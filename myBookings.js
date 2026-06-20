document.addEventListener("DOMContentLoaded", () => {
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  const bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  const homestays = JSON.parse(localStorage.getItem("homestays")) || [];

  const container = document.getElementById("myBookingsContainer");

  if (!loggedInUser) {
    alert("Please login first");
    window.location.href = "login.html";
    return;
  }

  // filter bookings for logged in user

  const userBookings = bookings.filter(
    b => b.bookedBy === loggedInUser.email
  );

  if (userBookings.length === 0) {
    container.innerHTML = "<p>No bookings found.</p>";
    return;
  }

  container.innerHTML = ""; // remove static card

  userBookings.forEach(booking => {

    const homestay = homestays.find(
      h => h.id === booking.homestayID
    );

    if (!homestay) return;
    const card = document.createElement("div");
    card.className = "booking-card";

    card.innerHTML = `
      <!-- LEFT IMAGE -->
      <div class="card-image">
        <img src="${homestay.img}" alt="${homestay.name}">
      </div>

      <!-- RIGHT CONTENT -->
      <div class="card-content">
        <div>
          <div class="hotel-header">
            <div>
              <div class="hotel-name">${homestay.name}</div>
              <div class="hotel-location">${homestay.location}</div>
            </div>
            <div class="rating">★ 4.5</div>
          </div>

          <div class="details">
            <div class="detail-item">
              <span>Booking ID</span>
              <strong>${booking.id}</strong>
            </div>

            <div class="detail-item">
              <span>Room Type</span>
              <strong>${homestay.type}</strong>
            </div>

            <div class="detail-item">
              <span>Nights</span>
              <strong>${booking.nights}</strong>
            </div>
            
            <div class="checking-item">
              
              <strong>${booking.checkIn} </strong>
            </div>

            <div class="checking-item">
              
              <strong>${booking.checkOut} </strong>
            </div>

          </div>
        </div>

        <div class="footer">
          <div class="price">
            ₹${homestay.price} <small></small>
          </div>
          <div class="status ${booking.status}">
            ${booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
          </div>
        </div>
      </div>
    `;

    container.appendChild(card);
  });
});
