let search = document.querySelector('.search-box');
let searchIcon = document.querySelector('#search-icon');

searchIcon.addEventListener("click", () => {
    search.classList.toggle("active");
  
});


let navbar = document.querySelector('.navbar');

document.querySelector('#menu-icon').onclick = () => {
    navbar.classList.toggle('active');
    search.classList.remove('active');
}

window.onscroll = () =>{
    navbar.classList.remove('active');
     search.classList.remove('active');
}


    let header=document.querySelector('header');
    window.addEventListener('scroll', () =>{
        header.classList.toggle('shadow', window.scrollY > 0);
    
});
// Ambil semua tombol Add to Cart
const addToCartButtons = document.querySelectorAll('.add-to-cart');

// Buat array untuk menampung produk di cart
let cart = [];

// Loop setiap tombol
addToCartButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault(); // cegah link default

        const productBox = this.closest('.box'); // ambil box produk
        const productName = productBox.querySelector('h3').innerText;
        const productPrice = productBox.querySelector('span').innerText;

        // Tambahkan ke cart
        cart.push({ name: productName, price: productPrice });

        // Notifikasi sederhana
        alert(`${productName} berhasil ditambahkan ke keranjang!`);

        console.log(cart); // untuk cek di console
    });
    
});




