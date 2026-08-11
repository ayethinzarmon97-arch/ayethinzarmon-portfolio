// =====================================
// CUSTOM CURSOR
// =====================================


const cursor = document.querySelector(".cursor");


document.addEventListener("mousemove", (e)=>{

    cursor.style.left = e.clientX + "px";

    cursor.style.top = e.clientY + "px";

});





// Cursor size change on hover


const hoverElements = document.querySelectorAll(
"a, .btn, .card, .project, .experience, .box"
);



hoverElements.forEach(element=>{


element.addEventListener("mouseenter",()=>{


cursor.style.width="40px";

cursor.style.height="40px";

cursor.style.background="#EAB308";


});



element.addEventListener("mouseleave",()=>{


cursor.style.width="20px";

cursor.style.height="20px";

cursor.style.background="#2563EB";


});


});









// =====================================
// TYPING ANIMATION
// =====================================


const roles = [

"Data Analyst",

"Business Analyst",

"Data Visualization Specialist",

"Business Intelligence Enthusiast"

];


let roleIndex = 0;

let letterIndex = 0;

let deleting = false;


const title = document.querySelector(".hero h2");



function typingEffect(){


let currentRole = roles[roleIndex];



if(!deleting){


title.textContent =
currentRole.substring(
0,
letterIndex++
);



if(letterIndex > currentRole.length){


deleting=true;


setTimeout(
typingEffect,
1500
);


return;


}


}

else{


title.textContent =
currentRole.substring(
0,
letterIndex--
);



if(letterIndex < 0){


deleting=false;


roleIndex++;


if(roleIndex >= roles.length){

roleIndex=0;

}


letterIndex=0;


}


}



setTimeout(

typingEffect,

deleting ? 60 : 120

);


}



typingEffect();









// =====================================
// SCROLL REVEAL
// =====================================


const revealItems = document.querySelectorAll(

".section, .card, .project, .experience, .box"

);



function revealOnScroll(){


revealItems.forEach(item=>{


const position =
item.getBoundingClientRect().top;


const screenHeight =
window.innerHeight;



if(position < screenHeight - 80){


item.style.opacity="1";

item.style.transform=
"translateY(0)";


}


});


}



revealItems.forEach(item=>{


item.style.opacity="0";

item.style.transform=
"translateY(50px)";

item.style.transition=
"1s";


});



window.addEventListener(
"scroll",
revealOnScroll
);



revealOnScroll();









// =====================================
// NAVBAR SHADOW
// =====================================


const header =
document.querySelector("header");



window.addEventListener(
"scroll",
()=>{


if(window.scrollY > 50){


header.style.boxShadow =
"0 10px 35px rgba(0,0,0,.15)";


}

else{


header.style.boxShadow =
"0 5px 25px rgba(0,0,0,.08)";


}


});









// =====================================
// NUMBER COUNTER
// =====================================


const counters =
document.querySelectorAll(".stats h3");



counters.forEach(counter=>{


let target =
parseInt(counter.innerText);


let count = 0;


let speed =
target / 50;



function updateCounter(){


if(count < target){


count += speed;


counter.innerText =
Math.ceil(count)+"+";


setTimeout(
updateCounter,
40
);


}


else{


counter.innerText =
target+"+";


}


}


updateCounter();


});









// =====================================
// CARD 3D EFFECT
// =====================================


const cards =
document.querySelectorAll(
".card, .project, .experience"
);



cards.forEach(card=>{


card.addEventListener(
"mousemove",
(e)=>{


const box =
card.getBoundingClientRect();



const x =
e.clientX - box.left;


const y =
e.clientY - box.top;



const centerX =
box.width / 2;


const centerY =
box.height / 2;



const rotateX =
(y-centerY)/20;


const rotateY =
(centerX-x)/20;



card.style.transform =

`
perspective(800px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
translateY(-10px)
`;


});





card.addEventListener(
"mouseleave",
()=>{


card.style.transform="";


});


});








// =====================================
// PAGE READY
// =====================================


window.addEventListener(
"load",
()=>{


console.log(
"Aye Thinzar Mon Portfolio Loaded Successfully"
);


});