function openFilter() {
  document.getElementById("filter-mobile-id").classList.add("active");
}
function closeFilter() {
  document.getElementById("filter-mobile-id").classList.remove("active");
}

// === Sort Toggle ===
function openSort() {
  document.getElementById("sort-mobile-id").classList.add("active");
}
function closeSort() {
  document.getElementById("sort-mobile-id").classList.remove("active");
}

// === Filter Category Switching ===
function filterSelection(event, category) {
  document.querySelectorAll(".filter-option").forEach(opt => opt.classList.remove("active"));
  document.querySelector(`.${category}`).classList.add("active");

  document.querySelectorAll(".filter-category").forEach(btn => btn.classList.remove("active"));
  event.target.classList.add("active");
}
