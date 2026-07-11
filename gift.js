const gift=document.getElementById("gift");

gift.onclick=function(){

gift.classList.add("open");

createConfetti();

setTimeout(()=>{

window.location.href="letter.html";

},1800);

}

function createConfetti(){

for(let i=0;i<120;i++){

let conf=document.createElement("div");

conf.innerHTML=["🎉","✨","💜","💖"][Math.floor(Math.random()*4)];

conf.style.position="fixed";

conf.style.left=Math.random()*100+"vw";

conf.style.top="-20px";

conf.style.fontSize=(20+Math.random()*20)+"px";

conf.style.transition="3s linear";

document.body.appendChild(conf);

setTimeout(()=>{

conf.style.top="110vh";

},100);

setTimeout(()=>{

conf.remove();

},3200);

}

}