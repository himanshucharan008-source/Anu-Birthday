const envelope=document.getElementById("envelope");

envelope.onclick=function(){

envelope.classList.add("open");

setTimeout(()=>{

window.location.href="message.html";

},2200);

}