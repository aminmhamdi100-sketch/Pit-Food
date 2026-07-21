// JavaScript Document
/*==================================================
                PIT FOOD
            MAIN JAVASCRIPT
            PART 1
==================================================*/


// ================================
// PAGE LOADER
// ================================


window.addEventListener("load",()=>{


    const loader = document.querySelector(".loader");


    setTimeout(()=>{


        loader.style.opacity="0";


        loader.style.visibility="hidden";


    },1200);


});






// ================================
// NAVBAR SCROLL EFFECT
// ================================


const header = document.querySelector(".header");


let lastScroll = 0;



window.addEventListener("scroll",()=>{


    let currentScroll = window.pageYOffset;



    // Glass navbar after hero

    if(currentScroll > 80){


        header.classList.add("scrolled");


    }else{


        header.classList.remove("scrolled");


    }




    // Hide navbar when scrolling down


    if(currentScroll > lastScroll && currentScroll > 150){


        header.classList.add("hide");


    }

    else{


        header.classList.remove("hide");


    }



    lastScroll=currentScroll;



});







// ================================
// MOBILE MENU
// ================================


const menuBtn = document.querySelector(".menu-toggle");

const navLinks = document.querySelector(".nav-links");




menuBtn.addEventListener("click",()=>{


    navLinks.classList.toggle("active");



    menuBtn.innerHTML =

    navLinks.classList.contains("active")

    ?

    '<i class="fa-solid fa-xmark"></i>'

    :

    '<i class="fa-solid fa-bars"></i>';



});







// Close menu after clicking link


document.querySelectorAll(".nav-links a")

.forEach(link=>{


    link.addEventListener("click",()=>{


        navLinks.classList.remove("active");


        menuBtn.innerHTML=

        '<i class="fa-solid fa-bars"></i>';



    });


});
/*==================================================
            SCROLL REVEAL ANIMATION
==================================================*/


const revealElements = document.querySelectorAll(

    ".section-title, .category-card, .product-card, .offer-box, .feature-card, .review-card, .gallery-grid img"

);



const revealObserver = new IntersectionObserver(

(entries)=>{


    entries.forEach(entry=>{


        if(entry.isIntersecting){


            entry.target.classList.add("show");


            revealObserver.unobserve(entry.target);


        }


    });


},

{

    threshold:.15

}

);




revealElements.forEach(element=>{


    element.classList.add("reveal");


    revealObserver.observe(element);


});









/*==================================================
            HERO IMAGE PARALLAX
==================================================*/


const heroImage = document.querySelector(".hero-image");



const heroVisual = document.querySelector(".hero-visual");




if(heroVisual){



heroVisual.addEventListener("mousemove",(e)=>{


    const x =

    (window.innerWidth / 2 - e.clientX) / 25;



    const y =

    (window.innerHeight / 2 - e.clientY) / 25;




    heroImage.style.transform =

    `translate(${x}px,${y}px) scale(1.03)`;



});





heroVisual.addEventListener("mouseleave",()=>{


    heroImage.style.transform="";



});



}








/*==================================================
            PRODUCT CARD 3D EFFECT
==================================================*/


const cards = document.querySelectorAll(".product-card");



cards.forEach(card=>{


    card.addEventListener("mousemove",(e)=>{


        const rect = card.getBoundingClientRect();


        const x = e.clientX - rect.left;


        const y = e.clientY - rect.top;



        const rotateX =

        ((y - rect.height/2) / 15) * -1;



        const rotateY =

        (x - rect.width/2) / 15;




        card.style.transform =

        `perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-12px)`;



    });






    card.addEventListener("mouseleave",()=>{


        card.style.transform="";


    });



});








/*==================================================
            COUNTDOWN TIMER
==================================================*/


const countdown = document.querySelector(".countdown");



if(countdown){



    const targetDate =

    new Date().getTime()

    +

    (3 * 24 * 60 * 60 * 1000);



    setInterval(()=>{


        const now = new Date().getTime();



        const distance = targetDate - now;



        const days = Math.floor(

            distance /

            (1000 * 60 * 60 * 24)

        );



        const hours = Math.floor(

            (distance %

            (1000 * 60 * 60 * 24))

            /

            (1000 * 60 * 60)

        );




        const minutes = Math.floor(

            (distance %

            (1000 * 60 * 60))

            /

            (1000 * 60)

        );




        const seconds = Math.floor(

            (distance %

            (1000 * 60))

            /

            1000

        );





        const boxes =

        countdown.querySelectorAll("strong");




        if(boxes.length >= 3){


            boxes[0].innerHTML =

            String(days).padStart(2,"0");



            boxes[1].innerHTML =

            String(hours).padStart(2,"0");



            boxes[2].innerHTML =

            String(minutes).padStart(2,"0");


        }




    },1000);



}










// ================================
// HERO INTRO ANIMATION
// ================================


const heroTimeline = gsap.timeline();



heroTimeline

.from(".hero-badge",{

    y:40,

    opacity:0,

    duration:.8

})


.from(".hero-content h1",{

    y:50,

    opacity:0,

    duration:1

},"-=0.4")


.from(".hero-content p",{

    y:40,

    opacity:0,

    duration:.8

},"-=0.5")


.from(".hero-buttons",{

    y:30,

    opacity:0,

    duration:.7

},"-=0.4")


.from(".hero-visual",{

    x:100,

    opacity:0,

    duration:1

},"-=0.8");





// تسجيل الإضافة مرة واحدة فقط
gsap.registerPlugin(ScrollTrigger);

// ================================
// SECTION ANIMATIONS
// ================================

gsap.utils.toArray("section").forEach(section => {

    gsap.from(section, {

        scrollTrigger: {
            trigger: section,
            start: "top 85%"
        },

        opacity: 0,
        y: 50,
        duration: 1

    });

});




// ================================
// FLOATING ITEMS RANDOM MOVEMENT
// ================================


gsap.to(".floating-item",{


    y:-25,

    rotation:10,

    duration:3,

    repeat:-1,

    yoyo:true,

    ease:"sine.inOut",


    stagger:.5


});