

document.getElementById("addhomestayInfo").addEventListener("click", () => {
    document.getElementById("addHomestay").classList.remove("hidden");
    resetForm();
});

document.getElementById("close").addEventListener("click", () => {
    document.getElementById("addHomestay").classList.add("hidden");
    resetForm();
});

function resetForm() {
    document.getElementById("addHomestayForm").reset();
    localStorage.removeItem("editIndex");
}

document.getElementById("addHomestayForm").addEventListener("submit", function (event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let location = document.getElementById("location").value;
    let type = document.getElementById("type").value;
    let price = document.getElementById("price").value;
    let badge = document.getElementById("badge").value;
    let rating= document.getElementById("rating").value;

    let imageFile = document.getElementById("image").files[0];

    if (!imageFile) {
        alert("Please select an image");
        return;
    }

    //Store only image name or relative path
    let imagePath = "Photos/" + imageFile.name;

    let homestays = JSON.parse(localStorage.getItem("homestays")) || [];
    let editIndex = localStorage.getItem("editIndex");

    const homestayData = {
        id: editIndex !== null ? homestays[editIndex].id : "H-" + Date.now(),
        name,
        location,
        type,
        badge,
        rating,
        price,
        img: imagePath
    };

    if (editIndex !== null) {
        homestays[editIndex] = homestayData;
        alert("Homestay Updated Successfully!");
    } else {
        homestays.push(homestayData);
        alert("Homestay Added Successfully!");
    }

    localStorage.setItem("homestays", JSON.stringify(homestays));

    document.getElementById("addHomestay").classList.add("hidden");
    resetForm();
    loadHomestays();
});

function loadHomestays() {
    const tbody = document.getElementById("homestays-info");
    tbody.innerHTML = "";

    let homestays = JSON.parse(localStorage.getItem("homestays")) || [];

    homestays.forEach(home => {
        let row = `
            <tr data-id="${home.id}">
                <td>${home.id}</td>
                <td>${home.name}</td>
                <td>${home.location}</td>
                <td>${home.type}</td>
                <td>₹ ${home.price}</td>
                <td>
                    <i class="fa-solid fa-pen-to-square action-btn action-edit"></i>
                    <i class="fa-solid fa-trash action-btn action-delete"></i>
                </td>
            </tr>`;
        tbody.innerHTML += row;
    });
}
function updateOverview(){
    let homestays=JSON.parse(localStorage.getItem("homestays"))||[];
    let bookings=JSON.parse(localStorage.getItem("bookings"))||[];
    let users=JSON.parse(localStorage.getItem("users"))||[];

    document.getElementById("homestayCount").textContent=homestays.length;
    document.getElementById("bookingsCount").textContent=bookings.length;
    document.getElementById("usersCount").textContent=users.length;

}
document.addEventListener("DOMContentLoaded", () => {
    loadHomestays();
    updateOverview();
});
//edit details
document.getElementById("homestays-info").addEventListener("click", function (event) {

    let row = event.target.closest("tr");
    if (!row) return;

    let id = row.dataset.id;
    let homestays = JSON.parse(localStorage.getItem("homestays")) || [];
    let index = homestays.findIndex(h => h.id === id);


    if (event.target.classList.contains("action-delete")) {
        if (confirm("Are you sure you want to delete this homestay?")) {
            homestays.splice(index, 1);
            localStorage.setItem("homestays", JSON.stringify(homestays));
            loadHomestays();
        }
        return;
    }

    if (event.target.classList.contains("action-edit")) {

        let home = homestays[index];

        document.getElementById("name").value = home.name;
        document.getElementById("location").value = home.location;
        document.getElementById("type").value = home.type;
        document.getElementById("rating").value =home.rating;
        document.getElementById("price").value = home.price;
        document.getElementById("badge").value = home.badge;

        localStorage.setItem("editIndex", index);

        document.getElementById("addHomestay").classList.remove("hidden");
    }
});

// function displayBookings() {
//     const tbody = document.getElementById("bookings-info");
//     tbody.innerHTML = "";

//     let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

//     bookings.forEach(booking => {
//         let row = `
//             <tr >
//                 <td>${booking.id}</td>
//                 <td>${booking.bookedBy}</td>
//                 <td>${booking.mobile}</td>
//                 <td>${booking.checkIn}</td>
//                 <td>${booking.checkOut}</td>
//                 <td>${booking.status}</td>
                
//             </tr>`;
//         tbody.innerHTML += row;
//     });
// }