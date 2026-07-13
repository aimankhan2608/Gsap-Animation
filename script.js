// ========================================
// GSAP SETUP
// ========================================

gsap.registerPlugin(ScrollTrigger);



// ========================================
// HERO INITIAL STATES
// ========================================


gsap.set(
[
".nav__brand",
".nav__menu li",
".nav__button",
".hero__title",
".hero__text",
".hero__button",
".hero__image"

],
{
opacity:0
});



gsap.set(".nav__brand",{y:-80});

gsap.set(".nav__menu li",{y:-60});

gsap.set(".nav__button",{scale:0});

gsap.set(".hero__title",{x:-120});

gsap.set(
".hero__text,.hero__button",
{
y:60
});


gsap.set(".hero__image",{

x:120,
scale:.8,
rotate:10

});




// ========================================
// HERO TIMELINE
// ========================================


const heroTL = gsap.timeline();


heroTL

.to(".nav__brand",{

y:0,
opacity:1,
duration:.8,
ease:"power4.out"

})


.to(".nav__menu li",{

y:0,
opacity:1,
stagger:.15,
duration:.5

},"-=.5")



.to(".nav__button",{

scale:1,
opacity:1,
duration:.6,
ease:"back.out(1.7)"

},"-=.4")



.to(".hero__title",{

x:0,
opacity:1,
duration:1

})



.to(".hero__text",{

y:0,
opacity:1,
duration:.8

},"-=.5")



.to(".hero__button",{

y:0,
opacity:1,
duration:.6

},"-=.5")



.to(".hero__image",{

x:0,
scale:1,
rotate:0,
opacity:1,

duration:1.2,

ease:"power4.out"

},"-=1");







// ========================================
// HERO FLOAT + PARALLAX FIX
// ========================================


const heroImage =
document.querySelector(".hero__image");


if(heroImage){


gsap.to(heroImage,{

y:-25,

repeat:-1,

yoyo:true,

duration:2,

ease:"sine.inOut"

});



let moveX=0;
let moveY=0;



window.addEventListener("mousemove",(e)=>{


moveX =
(e.clientX/window.innerWidth-.5)*25;


moveY =
(e.clientY/window.innerHeight-.5)*25;



gsap.to(heroImage,{

x:moveX,

duration:1,

ease:"power3.out"

});


});


}






// ========================================
// MAGNETIC BUTTONS
// ========================================


document.querySelectorAll("button")
.forEach(btn=>{


btn.addEventListener("mousemove",(e)=>{


let rect=
btn.getBoundingClientRect();


let x=
e.clientX-rect.left-rect.width/2;


let y=
e.clientY-rect.top-rect.height/2;



gsap.to(btn,{

x:x*.2,

y:y*.2,

duration:.3

});


});



btn.addEventListener("mouseleave",()=>{


gsap.to(btn,{

x:0,

y:0,

duration:.5,

ease:"elastic.out(1,.4)"

});


});


});






// ========================================
// GLASS NAVBAR
// ========================================


window.addEventListener("scroll",()=>{


const header=
document.querySelector(".header");


if(!header)return;



gsap.to(header,{

background:
scrollY>50
?
"rgba(5,8,22,.75)"
:
"#050816",

backdropFilter:
scrollY>50
?
"blur(15px)"
:
"blur(0px)",

duration:.3

});


});






// ========================================
// REVEAL FUNCTION
// ========================================


function reveal(target,trigger,vars){


gsap.from(target,{

scrollTrigger:{

trigger,

start:"top 80%",

toggleActions:
"play none none reverse",

invalidateOnRefresh:true

},

...vars

});


}







// ========================================
// FEATURES
// ========================================


reveal(
".section__title",
".features",
{

y:80,

opacity:0,

duration:1

});



reveal(
".features__layout .card",
".features__layout",
{

y:100,

opacity:0,

scale:.9,

stagger:.2,

duration:.8,

ease:"back.out(1.4)"

});








// ========================================
// ABOUT
// ========================================


reveal(
".about img",
".about",
{

x:-150,

opacity:0,

duration:1

});



reveal(
".about__content",
".about",
{

x:150,

opacity:0,

duration:1

});






// ========================================
// PROCESS
// ========================================


reveal(
".process__card",
".process",
{

y:120,

opacity:0,

rotateX:45,

stagger:.2,

duration:1,

ease:"power3.out"

});








// ========================================
// CONTACT
// ========================================


reveal(
".contact__info",
".contact",
{

x:-120,

opacity:0,

duration:1

});



reveal(
".contact__form",
".contact",
{

x:120,

opacity:0,

duration:1

});







// ========================================
// 3D TILT
// ========================================


document
.querySelectorAll(".card,.process__card")
.forEach(card=>{


card.addEventListener("mousemove",(e)=>{


let rect=
card.getBoundingClientRect();



let rotateY=
(e.clientX-rect.left-rect.width/2)/18;


let rotateX=
-(e.clientY-rect.top-rect.height/2)/18;



gsap.to(card,{

rotateX,

rotateY,

duration:.3,

ease:"power2.out"

});


});



card.addEventListener("mouseleave",()=>{


gsap.to(card,{

rotateX:0,

rotateY:0,

duration:.5

});


});


});






// ========================================
// ACTIVE NAV
// ========================================


document.querySelectorAll("section")
.forEach(section=>{


ScrollTrigger.create({

trigger:section,

start:"top center",

end:"bottom center",


onEnter:()=>active(section.id),

onEnterBack:()=>active(section.id)


});


});



function active(id){


document
.querySelectorAll(".nav__menu a")
.forEach(link=>{


link.classList.toggle(

"active",

link.hash==="#"+id

);


});


}








// ========================================
// SCROLL PROGRESS
// ========================================


gsap.to(".progress-bar",{

width:"100%",


scrollTrigger:{

scrub:true,

start:"top top",

end:"bottom bottom"

}

});








// ========================================
// CUSTOM CURSOR
// ========================================


const cursor=
document.querySelector(".cursor");


if(cursor){


window.addEventListener("mousemove",(e)=>{


gsap.to(cursor,{

x:e.clientX,

y:e.clientY,

duration:.15

});


});


}







// ========================================
// BACK TO TOP
// ========================================


const topBtn=
document.querySelector(".top-btn");


if(topBtn){


window.addEventListener("scroll",()=>{


gsap.to(topBtn,{

opacity:scrollY>500?1:0,

scale:scrollY>500?1:.5,

visibility:
scrollY>500
?
"visible"
:
"hidden",

duration:.4

});


});


}






// ========================================
// CARD GLOW
// ========================================


document
.querySelectorAll(".card,.process__card")
.forEach(card=>{


card.addEventListener("mouseenter",()=>{


gsap.to(card,{

boxShadow:
"0 0 40px rgba(56,189,248,.5)",

duration:.3

});


});



card.addEventListener("mouseleave",()=>{


gsap.to(card,{

boxShadow:"none",

duration:.3

});


});


});






// ========================================
// BACKGROUND SHAPES
// ========================================


gsap.to(".shape1",{

x:100,
y:80,

repeat:-1,
yoyo:true,

duration:10

});



gsap.to(".shape2",{

x:-120,
y:-60,

repeat:-1,
yoyo:true,

duration:12

});



gsap.to(".shape3",{

y:-100,

repeat:-1,
yoyo:true,

duration:8

});







// ========================================
// FINAL REFRESH
// ========================================


window.addEventListener("load",()=>{


Promise.all(

[...document.images]
.map(img=>{

if(img.complete)
return Promise.resolve();

return new Promise(resolve=>{

img.onload=resolve;

});

})

)

.then(()=>{


setTimeout(()=>{

ScrollTrigger.refresh();

},500);


});


});