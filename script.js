document.addEventListener("DOMContentLoaded", function(){

    const cards = document.querySelectorAll(".feature-card");

    cards.forEach(card => {

        card.addEventListener("mouseenter", function(){

            this.style.transform = "translateY(-10px)";
            this.style.transition = "0.3s";
        });

        card.addEventListener("mouseleave", function(){

            this.style.transform = "translateY(0px)";
        });

    });

    console.log("TLMS Website Loaded Successfully");

});

const slides = document.querySelectorAll('.slide');

let current = 0;

function nextSlide(){

    slides[current].classList.remove('active');

    current++;

    if(current >= slides.length){

        current = 0;
    }

    slides[current].classList.add('active');
}

setInterval(nextSlide,4000);