let btn=document.getElementById("openGift");

let hero=document.querySelector(".hero");

let gift=document.querySelector(".gift-page");

let text=document.querySelector(".hiddenText");

btn.onclick=function(){

hero.style.display="none";

gift.style.display="block";

}

document.querySelector(".gift-box").onclick=function(){

text.style.display="block";

createHearts();

}

function createHearts(){

setInterval(()=>{

let heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(20+Math.random()*40)+"px";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},5000);

},300);

}
const slides=document.querySelectorAll(".slide");

let current=0;

function autoSlider(){

slides[current].classList.remove("active");

current++;

if(current>=slides.length){

current=0;

}

slides[current].classList.add("active");

}

setInterval(autoSlider,3000);
/* ===== Sharlar ===== */

function createBalloon(){

const balloon=document.createElement("div");

balloon.className="balloon";

balloon.style.left=Math.random()*100+"vw";

balloon.style.background=`hsl(${Math.random()*360},90%,60%)`;

balloon.style.animationDuration=(8+Math.random()*5)+"s";

document.body.appendChild(balloon);

setTimeout(()=>{

balloon.remove();

},13000);

}

setInterval(createBalloon,800);


/* ===== Yulduzlar ===== */

for(let i=0;i<120;i++){

const star=document.createElement("div");

star.className="star";

let size=Math.random()*4+2;

star.style.width=size+"px";

star.style.height=size+"px";

star.style.left=Math.random()*100+"vw";

star.style.top=Math.random()*100+"vh";

star.style.animationDelay=Math.random()*2+"s";

document.body.appendChild(star);

}


/* ===== Konfetti ===== */

function confetti(){

for(let i=0;i<150;i++){

const c=document.createElement("div");

c.className="confetti";

c.style.left=Math.random()*100+"vw";

c.style.background=`hsl(${Math.random()*360},100%,60%)`;

c.style.animationDuration=(3+Math.random()*3)+"s";

document.body.appendChild(c);

setTimeout(()=>{

c.remove();

},6000);

}

}


/* Sovg'a ochilganda konfetti */

document.querySelector(".gift-box").addEventListener("click",confetti);
const canvas=document.getElementById("fireworks");
const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

let particles=[];

function createFirework(){

let x=Math.random()*canvas.width;
let y=Math.random()*canvas.height/2;

for(let i=0;i<80;i++){

particles.push({

x:x,

y:y,

dx:(Math.random()-0.5)*8,

dy:(Math.random()-0.5)*8,

life:100,

color:`hsl(${Math.random()*360},100%,60%)`

});

}

}

function animateFireworks(){

ctx.clearRect(0,0,canvas.width,canvas.height);

particles.forEach((p,index)=>{

ctx.beginPath();

ctx.arc(p.x,p.y,3,0,Math.PI*2);

ctx.fillStyle=p.color;

ctx.fill();

p.x+=p.dx;

p.y+=p.dy;

p.life--;

if(p.life<=0){

particles.splice(index,1);

}

});

requestAnimationFrame(animateFireworks);

}

animateFireworks();

setInterval(createFirework,2000);
