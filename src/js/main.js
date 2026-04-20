// Main JS for Refrens Clone 

const countryBtn = document.getElementById('countryDropdownBtn');
const countryMenu = document.getElementById('countryDropdownMenu');
const navCountry = countryBtn?.closest('.nav-country');

if (countryBtn && navCountry) {
  countryBtn.addEventListener('click', function(e) {
    e.preventDefault();
    navCountry.classList.toggle('open');
  });
  document.addEventListener('click', function(e) {
    if (!navCountry.contains(e.target)) {
      navCountry.classList.remove('open');
    }
  });
  // Handle country selection
  countryMenu.querySelectorAll('.dropdown-item').forEach(item => {
    item.addEventListener('click', function(e) {
      e.stopPropagation();
      // Remove active from all
      countryMenu.querySelectorAll('.dropdown-item').forEach(i => i.classList.remove('active'));
      // Set active
      this.classList.add('active');
      // Update button text
      countryBtn.innerHTML = this.innerHTML + ' <span class="dropdown-arrow">▼</span>';
      navCountry.classList.remove('open');
    });
  });
}

const productsBtn = document.getElementById('productsDropdownBtn');
const productsMenu = document.getElementById('productsDropdownMenu');
const navProducts = productsBtn?.closest('.nav-products');

if (productsBtn && navProducts) {
  productsBtn.addEventListener('click', function(e) {
    e.preventDefault();
    navProducts.classList.toggle('open');
  });
  document.addEventListener('click', function(e) {
    if (!navProducts.contains(e.target)) {
      navProducts.classList.remove('open');
    }
  });
} 