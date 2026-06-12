// Mobile Menu

const menuBtn =
document.querySelector(".menu-btn");

const navLinks =
document.querySelector(".nav-links");

menuBtn.addEventListener("click",()=>{

navLinks.classList.toggle("active");

});

// Smooth Scroll

document.querySelectorAll("a").forEach(link=>{

link.addEventListener("click",function(e){

const target =
document.querySelector(this.hash);

if(target){

e.preventDefault();

target.scrollIntoView({
behavior:"smooth"
});

}

});

});

// Cart Counter

let cartCount=0;

const cartCounter =
document.getElementById("cartCount");

document
.querySelectorAll(".add-cart")
.forEach(button=>{

button.addEventListener("click",()=>{

cartCount++;

cartCounter.innerText=cartCount;

});

});

// Scroll Animation

const cards =
document.querySelectorAll(".card");

window.addEventListener("scroll",()=>{

cards.forEach(card=>{

const top =
card.getBoundingClientRect().top;

if(top<window.innerHeight-100){

card.style.opacity="1";
card.style.transform="translateY(0)";

}

});

});
const counters =
document.querySelectorAll(".counter");

counters.forEach(counter=>{

const updateCounter=()=>{

const target=
+counter.getAttribute("data-target");

const count=
+counter.innerText;

const increment=
target/100;

if(count<target){

counter.innerText=
Math.ceil(count+increment);

setTimeout(updateCounter,20);

}else{

counter.innerText=target;

}

};

updateCounter();

});



// Product Search

const searchInput =
document.getElementById("searchInput");

if(searchInput){

searchInput.addEventListener("keyup",()=>{

const value =
searchInput.value.toLowerCase();

document
.querySelectorAll(".product-card")
.forEach(card=>{

const title =
card.querySelector("h3")
.innerText
.toLowerCase();

card.style.display =
title.includes(value)
? "block"
: "none";

});

});

}

// Category Filter

const categoryFilter =
document.getElementById("categoryFilter");

if(categoryFilter){

categoryFilter.addEventListener("change",()=>{

const value =
categoryFilter.value;

document
.querySelectorAll(".product-card")
.forEach(card=>{

if(
value==="all" ||
card.dataset.category===value
){

card.style.display="block";

}else{

card.style.display="none";

}

});

});

}

// Cart Quantity

const plusBtns =
document.querySelectorAll(".plus");

const minusBtns =
document.querySelectorAll(".minus");

plusBtns.forEach(btn=>{

btn.addEventListener("click",()=>{

let qty =
btn.parentElement
.querySelector(".qty");

qty.innerText =
parseInt(qty.innerText)+1;

});

});

minusBtns.forEach(btn=>{

btn.addEventListener("click",()=>{

let qty =
btn.parentElement
.querySelector(".qty");

if(parseInt(qty.innerText)>1){

qty.innerText =
parseInt(qty.innerText)-1;

}

});

});

// Remove Item

document
.querySelectorAll(".remove-btn")
.forEach(btn=>{

btn.addEventListener("click",()=>{

btn.closest(".cart-item")
.remove();

});

});




// Gallery Lightbox

const galleryImages =
document.querySelectorAll(".gallery-item img");

const lightbox =
document.querySelector(".lightbox");

const lightboxImg =
document.getElementById("lightboxImg");

const closeLightbox =
document.querySelector(".close-lightbox");

galleryImages.forEach(img=>{

img.addEventListener("click",()=>{

lightbox.style.display="flex";

lightboxImg.src=img.src;

});

});

if(closeLightbox){

closeLightbox.addEventListener("click",()=>{

lightbox.style.display="none";

});

}

if(lightbox){

lightbox.addEventListener("click",(e)=>{

if(e.target===lightbox){

lightbox.style.display="none";

}

});

}



// Mobile Menu

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if(menuBtn){
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

// Scroll Reveal Animation

const revealElements = document.querySelectorAll(
".card, .blog-card, .service-card, .category-card"
);

function revealOnScroll(){

    revealElements.forEach(element => {

        const elementTop =
        element.getBoundingClientRect().top;

        const windowHeight =
        window.innerHeight;

        if(elementTop < windowHeight - 100){

            element.classList.add("show");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();


// Smooth Scroll

document.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

anchor.addEventListener("click", function(e){

e.preventDefault();

document
.querySelector(this.getAttribute("href"))
.scrollIntoView({
behavior:"smooth"
});

});

});






// Contact Form Validation

const contactForm =
document.getElementById("contactForm");

if(contactForm){

contactForm.addEventListener("submit",function(e){

e.preventDefault();

const name =
document.getElementById("name").value.trim();

const email =
document.getElementById("email").value.trim();

const phone =
document.getElementById("phone").value.trim();

const message =
document.getElementById("message").value.trim();

const formMessage =
document.getElementById("formMessage");

if(
name === "" ||
email === "" ||
phone === "" ||
message === ""
){

formMessage.style.color = "red";

formMessage.innerText =
"Please fill all fields.";

return;

}

const emailPattern =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailPattern.test(email)){

formMessage.style.color = "red";

formMessage.innerText =
"Please enter a valid email.";

return;

}

formMessage.style.color = "green";

formMessage.innerText =
"Message Sent Successfully!";

contactForm.reset();

});

}