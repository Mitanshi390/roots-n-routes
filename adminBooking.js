document.addEventListener("DOMContentLoaded",()=>{
    updateOverview();
    displayBookings();
});
    




function displayBookings() {
    const tbody = document.getElementById("booking-info");
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    tbody.innerHTML = "";

    

    bookings.forEach(booking => {
        let row = `
            <tr data-id="${booking.id}">
                <td>${booking.id}</td>
                <td>${booking.bookedBy}</td>
                <td>${booking.mobile}</td>
                <td>${booking.checkIn}</td>
                <td>${booking.checkOut}</td>
                <td>${booking.status}</td>
                
            </tr>`;
        tbody.innerHTML += row;
    });
}
function updateOverview(){
    let homestays=JSON.parse(localStorage.getItem("homestays"))||[];
    let bookings=JSON.parse(localStorage.getItem("bookings"))||[];
    let users=JSON.parse(localStorage.getItem("users"))||[];

    document.getElementById("homestaysCount").textContent=homestays.length;
    document.getElementById("bookingsCount").textContent=bookings.length;
    document.getElementById("usersCount").textContent=users.length;

}