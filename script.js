/* ==========================================
   LOADER
========================================== */

window.addEventListener("load", function () {

    lockMusic.play().catch(()=>{});

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";

        loader.style.visibility = "hidden";

        setTimeout(()=>{

        loader.remove();

        },1200);

    }, 2500);

});


/* ==========================================
   LOVE COUNTER
========================================== */

const startDate = new Date("2024-11-02T00:00:00");

function loveCounter() {

    const now = new Date();

    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (diff % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (diff % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (diff % (1000 * 60)) /
        1000
    );

    document.getElementById("days").innerHTML = days;

    document.getElementById("hours").innerHTML =
        hours.toString().padStart(2, "0");

    document.getElementById("minutes").innerHTML =
        minutes.toString().padStart(2, "0");

    document.getElementById("seconds").innerHTML =
        seconds.toString().padStart(2, "0");

}

loveCounter();

setInterval(loveCounter, 1000);


/* ==========================================
   MUSIC INITIALIZE
========================================== */

const lockMusic = document.getElementById("lockMusic");

const music = document.getElementById("bgMusic");

const musicBtn = document.getElementById("musicBtn");

let musicPlaying = false;


/* ==========================================
   SMALL FADE ANIMATION
========================================== */

const cards = document.querySelectorAll(

".story-card,.about-card,.reason-card,.box,.timeline-item,.photo,.letter-box,.surprise-card"

);

cards.forEach(card=>{

    card.style.opacity="0";

    card.style.transform="translateY(40px)";

});


window.addEventListener("scroll",()=>{

cards.forEach(card=>{

const position=card.getBoundingClientRect().top;

if(position<window.innerHeight-80){

card.style.opacity="1";

card.style.transform="translateY(0)";

card.style.transition=".8s";

}

});

});

/* ==========================================
   GALLERY LIGHTBOX
========================================== */

const galleryImages = document.querySelectorAll(".photo img");

const lightbox = document.getElementById("lightbox");

const lightboxImg = document.getElementById("lightbox-img");

const closeBtn = document.querySelector(".close");

galleryImages.forEach((img)=>{

    img.addEventListener("click",()=>{

        lightbox.classList.add("active");

        lightboxImg.src = img.src;

    });

});


/* ==========================================
   CLOSE LIGHTBOX
========================================== */

closeBtn.addEventListener("click",()=>{

    lightbox.classList.remove("active");

});


lightbox.addEventListener("click",(e)=>{

    if(e.target===lightbox){

        lightbox.classList.remove("active");

    }

});


/* ==========================================
   ESC KEY CLOSE
========================================== */

document.addEventListener("keydown",(e)=>{

    if(e.key==="Escape"){

        lightbox.classList.remove("active");

    }

});


/* ==========================================
   MUSIC PLAY / PAUSE
========================================== */

musicBtn.addEventListener("click",()=>{

    if(musicPlaying){

        music.pause();

        musicBtn.innerHTML="🎵";

        musicPlaying=false;

    }

    else{

        music.play();

        musicBtn.innerHTML="⏸";

        musicPlaying=true;

    }

});


/* ==========================================
   PHOTO DOUBLE CLICK EFFECT
========================================== */

galleryImages.forEach((img)=>{

    img.addEventListener("dblclick",()=>{

        img.animate(

        [

            {transform:"scale(1)"},

            {transform:"scale(1.18)"},

            {transform:"scale(1)"}

        ],

        {

            duration:500

        });

    });

});

/* ==========================================
   SURPRISE BUTTON
========================================== */

const yesBtn = document.getElementById("yesBtn");
const alwaysBtn = document.getElementById("alwaysBtn");

function createHeart(){

    const heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position = "fixed";
    heart.style.pointerEvents="none";
    heart.style.left = Math.random()*100 + "vw";
    heart.style.top = "100vh";
    heart.style.fontSize = (20 + Math.random()*40) + "px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "99999";
    heart.style.transition = "all 4s linear";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.style.top = "-100px";

        heart.style.opacity = "0";

        heart.style.transform =
        `translateX(${Math.random()*200-100}px) rotate(720deg)`;

    },50);

    setTimeout(()=>{

        heart.remove();

    },4000);

}


/* ==========================================
   HEART SHOWER
========================================== */

function heartShower(){

    for(let i=0;i<120;i++){

        setTimeout(()=>{

            createHeart();

        },i*40);

    }

}


/* ==========================================
   CONFETTI
========================================== */

function confetti(){

    for(let i=0;i<180;i++){

        const piece=document.createElement("div");

        piece.style.position="fixed";

        piece.style.pointerEvents="none";

        piece.style.width="8px";

        piece.style.height="18px";

        piece.style.left=Math.random()*100+"vw";

        piece.style.top="-30px";

        piece.style.background=
        `hsl(${Math.random()*360},100%,60%)`;

        piece.style.zIndex="99999";

        piece.style.transition="4s linear";

        document.body.appendChild(piece);

        setTimeout(()=>{

            piece.style.top="110vh";

            piece.style.transform=
            `rotate(${Math.random()*720}deg)`;

        },30);

        setTimeout(()=>{

            piece.remove();

        },4200);

    }

}


/* ==========================================
   FIREWORK FLASH
========================================== */

function firework(){

    document.body.animate(

    [

        {backgroundColor:"#090909"},

        {backgroundColor:"#3b001f"},

        {backgroundColor:"#090909"}

    ],

    {

        duration:600,

        iterations:5

    });

}


/* ==========================================
   FINAL MESSAGE
========================================== */

function finalMessage(){

    const msg=document.createElement("div");

    msg.innerHTML="❤️ I LOVE YOU SUMITA ❤️";

    msg.style.position="fixed";

    msg.style.top="50%";

    msg.style.left="50%";

    msg.style.transform="translate(-50%,-50%)";

    msg.style.fontSize=

    window.innerWidth<768

    ?

    "34px"

    :

    "60px";

    msg.style.fontWeight="700";

    msg.style.color="white";

    msg.style.textShadow="0 0 25px hotpink";

    msg.style.zIndex="999999";

    msg.style.textAlign="center";

    document.body.appendChild(msg);

    msg.animate(

    [

        {opacity:0,transform:"translate(-50%,-40%) scale(.5)"},

        {opacity:1,transform:"translate(-50%,-50%) scale(1.1)"},

        {opacity:1},

        {opacity:0}

    ],

    {

        duration:5000

    });

    setTimeout(()=>{

        msg.remove();

    },5000);

}


/* ==========================================
   BUTTON EVENTS
========================================== */

yesBtn.addEventListener("click",()=>{

    heartShower();

    confetti();

    firework();

    finalMessage();

});


alwaysBtn.addEventListener("click",()=>{

    heartShower();

    confetti();

    firework();

    finalMessage();

});

/* ==========================================
   AUTO HEART GENERATOR
========================================== */

setInterval(() => {

    const heart = document.createElement("div");

    heart.innerHTML = "💖";

    heart.style.position = "fixed";
    heart.style.pointerEvents="none";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "-40px";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "999";
    heart.style.transition = "6s linear";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.style.top = "110vh";
        heart.style.opacity = "0";
        heart.style.transform =
            `translateX(${Math.random()*200-100}px) rotate(360deg)`;

    }, 100);

    setTimeout(() => {

        heart.remove();

    }, 6500);

}, 1200);


/* ==========================================
   SECRET EASTER EGG
========================================== */

let loveClick = 0;

document.addEventListener("click", function (e) {

    if(
        e.target.innerHTML &&
        e.target.innerHTML.includes("❤️") ){

        loveClick++;

        if (loveClick >= 5) {

            alert(
                "💖 Secret Found!\n\nDear Sumita ❤️\n\nNo matter where life takes us,\nmy heart will always belong to you.\n\nForever Yours,\nDebabrata ❤️"
            );

            loveClick = 0;
        }
    }

});


/* ==========================================
   MOUSE GLOW
========================================== */

const glow = document.createElement("div");

glow.style.position = "fixed";
glow.style.width = "18px";
glow.style.height = "18px";
glow.style.borderRadius = "50%";
glow.style.background = "hotpink";
glow.style.pointerEvents = "none";
glow.style.zIndex = "999999";
glow.style.boxShadow = "0 0 20px hotpink";

document.body.appendChild(glow);

document.addEventListener("mousemove", (e) => {

    glow.style.left = e.clientX - 9 + "px";

    glow.style.top = e.clientY - 9 + "px";

});


/* ==========================================
   WELCOME MESSAGE
========================================== */

setTimeout(() => {

    console.log(
        "%c❤️ Welcome Debabrata & Sumita ❤️",
        "color:pink;font-size:24px;font-weight:bold;"
    );

}, 3000);



/*=========================
PASSWORD
==========================*/

const password = "nupur@debabrata";

const unlockBtn = document.getElementById("unlockBtn");

unlockBtn.addEventListener("click",()=>{

const input=document.getElementById("passwordInput").value;

    if(input===password){

        // Lock Screen Music বন্ধ হবে
        lockMusic.pause();
        lockMusic.currentTime = 0;

        // Main Music শুরু হবে
        music.play().catch(()=>{});

        musicPlaying = true;

        musicBtn.innerHTML = "⏸";

        // Password Screen Hide হবে
        document.getElementById("passwordScreen").style.display = "none";

    }else{

        document.getElementById("errorText").innerHTML = "❌ Wrong Password";

    }
});

document.getElementById("passwordInput")
.addEventListener("keypress",(e)=>{

if(e.key==="Enter"){

unlockBtn.click();

}

});