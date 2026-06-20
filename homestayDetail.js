const homestayId=localStorage.getItem('selectedHomestay');
const homestays=JSON.parse(localStorage.getItem('homestays'))||[];

document.addEventListener('DOMContentLoaded',function(){
    const container=document.getElementById('detailContainer');
    const homestay=homestays.find(h=>h.id===homestayId);
    container.innerHTML =`
    <div class="detail-header">
        <div class="heading-title">
          <h1 >${homestay.name}</h1>
          <p class="location">
            <i class="fa-solid fa-location-dot"></i> ${homestay.location}
          </p>
        </div>
        <div class="add-share-book">
          <div class="wishlist">
            <a href="wishlist.html"><img src="Photos/greenHeart.png" alt=""  onClick="addToWishlist('${homestayId}')"></a>
          </div>
          <div class="share">
            <a href="#"><img src="Photos/share (1).png" alt=""></a>
          </div>
          <div className="book-now-btn">
            <a href="bookings.html" class="btn">Reserve</a>
          </div>
        </div>
      </div>
      <div class="detail-img-container">
        <!-- Main Image -->
        <div class="detail-main-img">
          <img src="${homestay.img}" alt="${homestay.name}">
        </div>

        <!-- Thumbnail Images -->
        <div class="detail-thumbnails">
          <img src="Photos/homeBed.PNG" alt="Thumbnail 1" class="thumbnail">
          <img src="Photos/dining table.jpg" alt="Thumbnail 2" class="thumbnail">
          <img src="Photos/hotelsHomestaysShimlaLead.jpg" alt="Thumbnail 3" class="thumbnail">
        </div>

        <!-- Description & Pricing Info -->
        <div class="detail-info">
          <div class="pricing-rating">
            <span>
              <h4>${homestay.name}</h4>
            </span>
            <div class="rating">
              <i class="fa-solid fa-star"></i> 4.8 (120 K)
            </div>
          </div>

          <div class="description">
            <p>

              "Escape to the tranquil hills of Almora"
            </p>
            <span class="price">₹${homestay.price} per night</span>
          </div>
          <div class="booking-terms">
            <span>Special Discounts</span>
            <span>| No Refund</span>
            <span>| No Tax</span>

          </div>
          <div class="amenities">
            <h3>Amenities</h3>

  <div class="amenity-item">
    <img src="Photos/double-bed.png" alt="">
    <div>2 Bedrooms</div>
  </div>
  <div class="amenity-item">
    <img src="Photos/wifi (1).png" alt="">
    <div>High speed Wifi</div>
  </div>
  <div class="amenity-item">
    <div><img src="Photos/plate.png" alt=""></div>
    <div>Complimentary Breakfast</div>
  </div>
</div>
<div class="why-book-This">

            <h3>Why you should buy?</h3>
            
              <div class="why-book-us-item">
                <img src="Photos/bio (1).png" alt="">
                <div>Eco-friendly Stays</div>
              </div>
              <div class="why-book-us-item">
                <img src="Photos/ferris-wheel (1).png" alt="">
                <div>Near Attraction</div>
              </div>
              <div class="why-book-us-item">
                <img src="Photos/mountain.png" alt="">
                <div>Mesmerising Nature</div>
              </div>
              <div class="why-book-us-item">
                <img src="Photos/temple (2).png" alt="">
                <div>Majestic Temples</div>

              </div>
              </div>
          </div>
          <!-- Amenities List -->
          

            
          
          
            

          </div>
        </div>
      </div>
    `


});