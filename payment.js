

document.addEventListener("DOMContentLoaded", () => {

    const bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    const homestays = JSON.parse(localStorage.getItem("homestays")) || [];

    // Get latest booking
    const booking = bookings[bookings.length - 1];
    if (!booking) return;

    const homestay = homestays.find(h => h.id === booking.homestayID);
    if (!homestay) return;

    // Calculate nights
    const nights = Math.ceil(
        (new Date(booking.checkOut) - new Date(booking.checkIn)) / (1000 * 60 * 60 * 24)
    );

    const totalPrice = nights * Number(homestay.price);

    // Populate UI
    document.getElementById("summary-name").textContent = homestay.name;
    document.getElementById("summary-location").textContent = homestay.location;
    document.getElementById("summary-checkin").textContent = booking.checkIn;
    document.getElementById("summary-checkout").textContent = booking.checkOut;
    document.getElementById("summary-guests").textContent = booking.guests;
    document.getElementById("summary-room").textContent = booking.roomType;
    document.getElementById("summary-nights").textContent = nights;
    document.getElementById("summary-bookingid").textContent = booking.id;
    document.getElementById("summary-price").textContent = "₹"+totalPrice;
    document.getElementById("summary-image").src = homestay.img;

});
function processPayment() {

    const bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    const payments = JSON.parse(localStorage.getItem("payments")) || [];

    const booking = bookings[bookings.length - 1];
    if (!booking) return;

    const cardNumber = document.getElementById("cardnumber").value;
    const paymentMode = "Card";

    if (!cardNumber || cardNumber.length < 16) {
        alert("Enter valid card details");
        return;
    }

    const payment = {
        paymentId: "P-" + Date.now(),
        bookingId: booking.id,
        paymentMode,
        cardLast4: cardNumber.slice(-4),
        amount: booking.totalPrice || "Calculated",
        paymentStatus: "Paid",
        paymentDate: new Date().toISOString()
    };

    payments.push(payment);
    localStorage.setItem("payments", JSON.stringify(payments));

    // Update booking status
    booking.status = "Confirmed";
    booking.paymentMode = paymentMode;

    bookings[bookings.length - 1] = booking;
    localStorage.setItem("bookings", JSON.stringify(bookings));

    alert("Payment Successful!");
    
}
