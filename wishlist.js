document.addEventListener("DOMContentLoaded", () => {

    const container = document.getElementById("wishlistContainer");

    const homestays = JSON.parse(localStorage.getItem("homestays")) || [];
    const wishlists = JSON.parse(localStorage.getItem("wishlists")) || [];
    const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));

    if (!loggedUser) {
        alert("Please login first");
        window.location.href = "login.html";
        return;
    }

    //  Filter wishlist by user
    const userWishlists = wishlists.filter(
        w => w.email === loggedUser.email
    );

    if (userWishlists.length === 0) {
        container.innerHTML = "<p>No items saved.</p>";
        return;
    }

    container.innerHTML = "";

    userWishlists.forEach(w => {

        const h = homestays.find(h => h.id === w.homestayId);
        if (!h) return;

        const card = document.createElement("div");
        card.className = "wishlist-card";

        card.innerHTML = `
            <div class="homestay-card">
                <div class="homestay-img">
                    <img src="${h.img}" alt="${h.name}">
                    <span class="badge ${h.badge}">${h.badge}</span>

                    <button class="remove-btn" onclick="removeFromWishlist('${h.id}')">
                        <img src="Photos/delete.png" >
                    </button>
                </div>

                <div class="homestay-details">
                    <h3>${h.name}</h3>
                    <p>
                        <i class="fa-solid fa-location-dot"></i>
                        ${h.location}
                    </p>
                    <p class="price">₹${h.price} / night</p>
                    <div class="btn-group">
                        <button class="btn book-btn"
                           onclick="selectHomestay('${h.id}')">
                           Book Now
                        </button>

                        <button  class="btn details-btn"
                           onclick="viewDetails('${h.id}')">
                           View Details
                        </button>
                    </div>
                    
                </div>
            </div>
        `;

        container.appendChild(card);
    });
});



function removeFromWishlist(homestayId) {

    const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedUser) return;

    let wishlists = JSON.parse(localStorage.getItem("wishlists")) || [];

    wishlists = wishlists.filter(
        w => !(w.email === loggedUser.email && w.homestayId === homestayId)
    );

    localStorage.setItem("wishlists", JSON.stringify(wishlists));

    // reload page
    location.reload();
}
function selectHomestay(homestayId) {
    localStorage.setItem("selectedHomestay", homestayId);
    window.location.href = "bookings.html";

}
function viewDetails(homestayId) {
    localStorage.setItem("selectedHomestay", homestayId);
    window.location.href = "homestayDetail.html";

}