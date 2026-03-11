// Toggle class acttive hamburger menu
const navbarNav = document.querySelector('.navbar-nav');
// Menu di klik
document.querySelector('#hamburger-menu').onclick = (e) => {
    navbarNav.classList.toggle('active');
    e.preventDefault();
}
// Klik dimana saja untuk tutup menu
const hamburger = document.querySelector('#hamburger-menu');
document.addEventListener('click', function(e) {
    if(!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
        navbarNav.classList.remove('active');
    }
})

// Toggle class active search form
const searchForm = document.querySelector('.search-form');
const searchBox = document.querySelector('#search-box')
document.querySelector('#search-button').onclick = (e) => {
    searchForm.classList.toggle('active');
    searchBox.focus();
    e.preventDefault();
}
// klik dimana saja untuk tutup search
const search = document.querySelector('#search-button');
document.addEventListener('click', function(e) {
    if(!search.contains(e.target) && !searchForm.contains(e.target)) {
        searchForm.classList.remove('active');
    }
})

// Toggle class active Shopping Cart
const shoppingCart = document.querySelector('.shopping-cart');

document.querySelector('#shopping-cart').onclick = (e) => {
    shoppingCart.classList.toggle('active');
    const firstItem = document.querySelector('.cart-item');
    if (firstItem) firstItem.focus();
    e.preventDefault();
};

// Klik di luar untuk menutup shopping cart
const cartIcon = document.querySelector('#shopping-cart');
document.addEventListener('click', function(e) {
    if (!cartIcon.contains(e.target) && !shoppingCart.contains(e.target)) {
        shoppingCart.classList.remove('active');
    }
});


// Modal Box - Alpine
const modalDetail = document.querySelector('#item-detail-modal');

document.addEventListener('click', function(e) {
    const btn = e.target.closest('.btn-item-detail');
    if (btn) {
        modalDetail.style.display = 'flex';
        e.preventDefault();
    }
});

// Tombol close modal box
document.querySelector('.close-icon').onclick = (e) => {
    modalDetail.style.display = 'none';
    e.preventDefault();
};

// Klik di luar modal box
window.onclick = (e) => {
    if (e.target === modalDetail) {
        modalDetail.style.display = 'none';
    }
};