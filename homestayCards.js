


document.addEventListener("DOMContentLoaded", function () {

    const homestays = JSON.parse(localStorage.getItem("homestays")) || [];
    const container = document.getElementById("homestayContainer");

    container.innerHTML = "";

    if (homestays.length === 0) {
        container.innerHTML = "<p>No homestays available right now.</p>";
        return;
    }

    homestays.slice(0,8).forEach(home => {

        const card = `
            <div class="homestay-card">
                <div class="homestay-img">
                    <img src="${home.img}" alt="${home.name}">
                    <span class="badge ${home.badge}">${home.badge}</span>

                    <span class="add-to-wishlist">
                        <button class="wishlist-btn" onclick="addToWishlist('${home.id}')">
                            <i class="fa-solid fa-heart action-add"></i>
                        </button>
                    </span>
                </div>

                <div class="homestay-details">
                    <h3>${home.name}</h3>
                    <p>
                        <i class="fa-solid fa-location-dot"></i>
                        ${home.location}
                    </p>

                    <p class="price">₹${home.price} / Night</p>

                    <div class="btn-group">
                        <button class="btn book-btn"
                           onclick="selectHomestay('${home.id}')">
                           Book Now
                        </button>

                        <button  class="btn details-btn"
                           onclick="viewDetails('${home.id}')">
                           View Details
                        </button>
                    </div>
                </div>
            </div>
        `;

        container.innerHTML += card;
    });
});
// Add homestay to wishlist

function addToWishlist(homestayId) {

    const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedUser) {
        alert("Login to save wishlist");
        window.location.href = "login.html";
        return;
    }

    let wishlists = JSON.parse(localStorage.getItem("wishlists")) || [];

    const exists = wishlists.find(
        w => w.email === loggedUser.email && w.homestayId === homestayId
    );

    if (exists) {
        alert("Already in wishlist");
        return;
    }

    wishlists.push({
        email: loggedUser.email,
        homestayId
    });

    localStorage.setItem("wishlists", JSON.stringify(wishlists));
    alert("Added to wishlist ❤️");
}
// Save selected homestay & redirect
function selectHomestay(homestayId) {
    localStorage.setItem('selectedHomestay', homestayId);
    window.location.href = 'bookings.html';
}

function viewDetails(homestayId) {
    localStorage.setItem('selectedHomestay', homestayId);
    window.location.href = 'homestayDetail.html';
}