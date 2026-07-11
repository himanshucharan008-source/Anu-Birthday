const text = `Happy Birthday Anu 💜

I hope today brings you countless reasons to smile.

May every dream you have slowly become a beautiful reality.

Keep shining, keep smiling and always stay the wonderful person you are.

Once again...

Happy Birthday 🎂✨`;

let i = 0;

const typing = document.getElementById("typing");

function typeLetter(){

if(i < text.length){

typing.innerHTML += text.charAt(i);

i++;

setTimeout(typeLetter,40);

}
else{

document.getElementById("nextBtn").style.display="block";

}

}

typeLetter();

document.getElementById("nextBtn").onclick=function(){

window.location.href="bts.html";

}