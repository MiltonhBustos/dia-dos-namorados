function mostrarSurpresa(){

    document
        .getElementById("surpresa")
        .classList.remove("hidden");

    document
        .getElementById("musica")
        .play();

    window.scrollTo({
        top: window.innerHeight,
        behavior: "smooth"
    });
}
//------------------------------------------------------
function criarCoracao(){

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left = Math.random()*100 + "%";

    heart.style.fontSize =
        Math.random()*20 + 15 + "px";

    heart.style.animationDuration =
        Math.random()*5 + 5 + "s";

    document
        .getElementById("hearts")
        .appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },10000);
}

setInterval(criarCoracao,300);

for(let i=0;i<150;i++){

    const star = document.createElement("div");

    star.classList.add("star");

    star.style.position = "absolute";

    star.style.width = Math.random()*3 + "px";
    star.style.height = star.style.width;

    star.style.top = Math.random()*100 + "%";
    star.style.left = Math.random()*100 + "%";

    document
        .getElementById("stars")
        .appendChild(star);
}
//------------------------------------------------------
const dataNamoro =
new Date("2025-01-01");

function atualizarContador(){

    const agora = new Date();

    let diff = agora - dataNamoro;

    let segundos =
        Math.floor(diff/1000);

    let minutos =
        Math.floor(segundos/60);

    let horas =
        Math.floor(minutos/60);

    let dias =
        Math.floor(horas/24);

    let anos =
        Math.floor(dias/365);

    dias %= 365;

    let meses =
        Math.floor(dias/30);

    dias %= 30;

    horas %= 24;
    minutos %= 60;
    segundos %= 60;

    document.getElementById(
        "contador"
    ).innerHTML =

    `${anos} ano,
     ${meses} meses,
     ${dias} dias,
     ${horas} horas,
     ${minutos} minutos
     ❤️`;
}
atualizarContador();
setInterval(atualizarContador,1000);
//------------------------------------------------------

const slides = document.querySelectorAll(".slide");

if(slides.length > 0){

    let slideAtual = 0;

    function trocarSlide(){

        slides[slideAtual].classList.remove("active");

        slideAtual++;

        if(slideAtual >= slides.length){
            slideAtual = 0;
        }

        slides[slideAtual].classList.add("active");
    }

    setInterval(trocarSlide,3000);
}

//------------------------------------------------------
// EFEITO MÁQUINA DE ESCREVER

const textoTitulo =
"Feliz Dia dos Namorados ❤️";

let indiceTitulo = 0;

function escreverTitulo(){

    if(indiceTitulo < textoTitulo.length){

        document
            .getElementById("titulo")
            .innerHTML += textoTitulo.charAt(indiceTitulo);

        indiceTitulo++;

        setTimeout(escreverTitulo, 100);
    }
}

escreverTitulo();
//------------------------------------------------------
function surpresaFinal(){

    document
        .getElementById("mensagemFinal")
        .classList.remove("hidden");

    window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth"
    });
}