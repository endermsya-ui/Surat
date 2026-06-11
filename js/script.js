window.onload=()=>{

setTimeout(()=>{
document.getElementById("loader").style.display="none";
},1800);

};

const seal=document.getElementById("seal");
const flap=document.getElementById("flap");
const envelope=document.getElementById("envelope");

const music=document.getElementById("bgMusic");
const openSound=document.getElementById("openSound");

seal.onclick=()=>{

openSound.play().catch(()=>{});

document.querySelector(".letter-preview")
.style.transform=
"translateX(-50%) translateY(-180px)";

setTimeout(()=>{
flap.style.transform="rotateX(180deg)";
},500);

setTimeout(()=>{

envelope.style.display="none";

document.getElementById("letterContainer")
.style.display="flex";

music.play().catch(()=>{});

typeWriter();

},1500);

};



const text = `
Halo Vania,
"Kita dipertemukan di antara seragam putih biru dan bel istirahat. 
bener kan yah,nyambung gak sih, moga aja nyambung. gimana van masih kangen ama gabriel
apa udh move on ama kloningannya. 
 Mungkin gw kebanyakan bilang makasih di sini gak tau gw mau bilang apa bingung
makasi deh gw ketemu temen kayak lu, lu anggep gw temen gak?.moga aja deh temen yang selalu bantuin gua
beli dimsum aul. sorry deh kalo bawa aul di surat ini,Tapi benerkan. Moga aja lu masuk smk yang lu pilih dehh
gw doain tuh buat temen yang selalu bantuin gw. enggak selalu sih lebih tepatnya orang yang kalo gw minta
 tolong pasti di bantuin.Apa lagi yak? hmmmm, Sorry deh kalo sering isengin lu
 apalagi waktu itu pernah gak sengaja nampar lu,gak sengaja ya bukan di sengajain.
Kalo di pikir-pikir tar lu bakalan simpen surat ini gak ya? lu bakal inget temen baik hati
dan tidak sombong ini gak yah?,last deh ini gw mau bilang Makasih telah menjadi bagian 1 tahun yang tak akan
terulang, bisa tahan sih jidan ama salsa. ya moga aja lu gak kek gitu lagi di SMK sorry deh gw kalo banyak
gangguin lu gw juga mau bilang. Selamat melangkah ke gerbang baru semoga namamu tetap harum, 
seperti halaman pertama buku yang tak lekang









✨
`;

let i = 0;

function typeWriter(){

if(i < text.length){

document.getElementById("typing")
.innerHTML += text.charAt(i);

i++;

setTimeout(typeWriter,40);

}

}

setInterval(()=>{

const heart = document.createElement("div");

heart.className = "floating-heart";

heart.innerHTML = "✨";

heart.style.left =
Math.random()*100 + "vw";

heart.style.fontSize =
(20 + Math.random()*25) + "px";

heart.style.animation =
"float " + (5 + Math.random()*5) + "s linear";

document.body.appendChild(heart);

setTimeout(()=>{
heart.remove();
},10000);

},500);