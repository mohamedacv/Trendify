/* ===== Navigation Scroll ===== */
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar ul li a");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});

/* ===== Product Modal ===== */
const modal = document.getElementById("product-modal");
const modalTitle = document.getElementById("modal-title");
const modalImg = document.getElementById("modal-img");
const modalDesc = document.getElementById("modal-desc");
const modalPrice = document.getElementById("modal-price");
const modalAdd = document.getElementById("modal-add");

let modalCurrentProduct = null;

function viewProduct(title, img, desc, price) {
    modalCurrentProduct = { title, price };
    modalTitle.textContent = title;
    modalImg.src = img;
    modalDesc.textContent = desc;
    modalPrice.textContent = `$${price}`;
    modal.style.display = "flex";
}

function closeModal() {
    modal.style.display = "none";
}

modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
});

/* ===== Cart Functionality ===== */
let cart = [];
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");

function addToCart(title, price) {
    cart.push({ title, price, qty: 1 });
    updateCart();
}

function updateCart() {
    cartItems.innerHTML = "";
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price * item.qty;
        const div = document.createElement("div");
        div.classList.add("cart-item");
        div.innerHTML = `
            <div class="cart-item-details">
                <h4>${item.title}</h4>
                <p>Price: $${item.price} | Qty: ${item.qty}</p>
            </div>
            <button onclick="removeFromCart(${index})">Remove</button>
        `;
        cartItems.appendChild(div);
    });
    cartTotal.textContent = total;
    cartCount.textContent = cart.length;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function toggleCart() {
    document.getElementById("cart").scrollIntoView({ behavior: "smooth" });
}

function goToCheckout() {
    document.getElementById("checkout").scrollIntoView({ behavior: "smooth" });
}

/* ===== Checkout Form ===== */
const checkoutForm = document.getElementById("checkout-form");
checkoutForm.addEventListener("submit", function(e) {
    e.preventDefault();
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    alert("Purchase Completed Successfully!");
    cart = [];
    updateCart();
    checkoutForm.reset();
});

/* ===== Contact Form ===== */
const contactForm = document.getElementById("contact-form");
contactForm.addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Thank you for contacting us!");
    contactForm.reset();
});

/* ===== Newsletter Form ===== */
const newsletterForm = document.getElementById("newsletter-form");
newsletterForm.addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Subscribed Successfully!");
    newsletterForm.reset();
});

/* ===== FAQ Toggle ===== */
const faqItems = document.querySelectorAll(".faq-item h3");
faqItems.forEach(item => {
    item.addEventListener("click", () => {
        const p = item.nextElementSibling;
        p.style.display = (p.style.display === "block") ? "none" : "block";
    });
});
window.addEventListener("load", () => {
    const overlay = document.querySelector(".hero-overlay");
    overlay.style.filter = "blur(0px)";
});
window.addEventListener("scroll", () => {
    const rating = document.getElementById("ratingWidget");
    const scrollTrigger = 300; // بعد كام بيكسل يظهر

    if (window.scrollY > scrollTrigger) {
        rating.style.opacity = 1; // يظهر
    } else {
        rating.style.opacity = 0; // يختفي
    }
});

const stars = document.querySelectorAll("#ratingWidget .star");
let selectedRating = 0;

stars.forEach(star => {
  star.addEventListener("mouseover", () => {
    stars.forEach(s => s.classList.remove("hover"));
    star.classList.add("hover");
    let val = star.dataset.value;
    for(let i=0;i<val;i++) stars[i].classList.add("hover");
  });

  star.addEventListener("mouseout", () => {
    stars.forEach(s => s.classList.remove("hover"));
    for(let i=0;i<selectedRating;i++) stars[i].classList.add("selected");
  });

  star.addEventListener("click", () => {
    selectedRating = star.dataset.value;
    stars.forEach(s => s.classList.remove("selected"));
    for(let i=0;i<selectedRating;i++) stars[i].classList.add("selected");
    alert(`You rated this ${selectedRating} stars!`);
  });
});

// يظهر بعد scroll
window.addEventListener("scroll", () => {
  const rating = document.getElementById("ratingWidget");
  rating.style.opacity = window.scrollY > 300 ? 1 : 0;
});


function addToCart(title, price) {
    const productImg = event.target.parentElement.querySelector("img");
    const cloneImg = productImg.cloneNode();
    const rect = productImg.getBoundingClientRect();

    cloneImg.style.position = "fixed";
    cloneImg.style.left = rect.left + "px";
    cloneImg.style.top = rect.top + "px";
    cloneImg.style.width = rect.width + "px";
    cloneImg.style.transition = "all 0.8s ease-in-out";
    cloneImg.style.zIndex = 10000;
    document.body.appendChild(cloneImg);

    const cartIcon = document.querySelector(".cart-icon");
    const cartRect = cartIcon.getBoundingClientRect();

    setTimeout(() => {
        cloneImg.style.left = cartRect.left + "px";
        cloneImg.style.top = cartRect.top + "px";
        cloneImg.style.width = "20px";
        cloneImg.style.opacity = 0.5;
    }, 10);

    setTimeout(() => document.body.removeChild(cloneImg), 900);

    cart.push({ title, price, qty: 1 });
    updateCart();
}

const revealElements = document.querySelectorAll(".shop .product-card, .testimonial-card, .blog-post, .lookbook-grid img");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("reveal-active");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

revealElements.forEach(el => {
  el.classList.add("reveal");
  observer.observe(el);
});
faqItems.forEach(item => {
  item.addEventListener("click", () => {
    const p = item.nextElementSibling;
    if(p.style.maxHeight){
      p.style.maxHeight = null;
    } else {
      p.style.maxHeight = p.scrollHeight + "px";
    }
  });
});
const heroText = document.querySelector(".hero-content h1");
const messages = ["Discover Your Style", "Latest Fashion Trends", "Your Style, Your Way"];
let i = 0, j = 0, currentMessage = "", isDeleting = false;

function type() {
    if(i >= messages.length) i = 0;
    const fullText = messages[i];

    if(isDeleting){
        currentMessage = fullText.substring(0, currentMessage.length - 1);
    } else {
        currentMessage = fullText.substring(0, currentMessage.length + 1);
    }

    heroText.textContent = currentMessage;

    let speed = isDeleting ? 50 : 150;

    if(!isDeleting && currentMessage === fullText){
        speed = 2000;
        isDeleting = true;
    } else if(isDeleting && currentMessage === ""){
        isDeleting = false;
        i++;
        speed = 500;
    }

    setTimeout(type, speed);
}
type();
