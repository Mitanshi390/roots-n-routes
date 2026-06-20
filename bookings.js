document.addEventListener("DOMContentLoaded", () => {
    
    
    // Display selected Hoemstay Details during booking
    const homestays = JSON.parse(localStorage.getItem("homestays")) || [];
    const homestayId=localStorage.getItem("selectedHomestay");
    const homestay=homestays.find(h=>h.id===homestayId);
    document.getElementById("booked-homestay-name").textContent=homestay.name;
    document.getElementById("booked-homestay-img").src=homestay.img;
    document.getElementById("booked-homestay-location").textContent=homestay.location;
    const bookButton = document.getElementById("BookNowBtn");
    if (bookButton) {
        bookButton.addEventListener("click", function (e) {
            e.preventDefault();
            createBooking();
            window.location.href = "payment.html" ;

        });
    }
});


function createBooking() {

    const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedUser) {
        alert("Please login first!");
        window.location.href = "login.html";
        return;
    }
    const guest1 = document.getElementById("Guest1").value.trim();
    const guest2 = document.getElementById("Guest2").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const alternateMobile = document.getElementById("alternateMobile").value.trim();
    const checkIn = document.getElementById("check-in-id").value;
    const checkOut = document.getElementById("check-out-id").value;
    const guests = document.querySelectorAll("select")[1].value;
    const roomType = document.querySelectorAll("select")[2].value;

    if (!guest1 || !email || !mobile || !checkIn || !checkOut) {
        alert("Please fill all required fields");
        return;
    }

    if (new Date(checkIn) >= new Date(checkOut)) {
        alert("Check-out date must be after check-in date");
        return;
    }

    const bookingID = "B-" + Date.now(); 
    const homestayID = localStorage.getItem("selectedHomestay");
    const booking = {
        homestayID:homestayID,
        bookedBy:loggedUser.email,
        id: bookingID,
        guest1,
        guest2,
        email,
        mobile,
        alternateMobile,
        checkIn,
        checkOut,
        guests,
        roomType,
        status: "Pending Payment",
        paymentMode: "Not Paid"
    };

    const bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    bookings.push(booking);                    
    localStorage.setItem("bookings", JSON.stringify(bookings));
    localStorage.setItem("currentBookingId", booking.id);


    alert("Booking created successfully!");
console.log("Redirecting to payment page...");

}


function logoutUser() {
    localStorage.removeItem("loggedInUser");
    alert("Logged out successfully!");
    window.location.href = "login.html";
}
