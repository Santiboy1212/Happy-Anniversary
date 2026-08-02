const logo = document.querySelector(".lego-logo");
const textoSuperior = document.querySelector(".intro-top");
const textoInferior = document.querySelector(".intro-bottom");

const overlay = document.querySelector("#transition-overlay");
const videoTransition = document.getElementById("video-transition");
const intro = document.querySelector("#intro");
const inicio = document.querySelector("#inicio");

const video1 = document.getElementById("video1");
const video2 = document.getElementById("video2");
const videoFinal1 = document.getElementById("videoFinal1");
const videoFinal2 = document.getElementById("videoFinal2");
const videoFinal3 = document.getElementById("videoFinal3");



const textSound = new Audio("Assets/SFX/blip1.wav");
textSound.volume = 0.3;
const textSound2 = new Audio("Assets/SFX/blip2.mp3")
textSound2.volume = 0.3;
const textSound3 = new Audio("Assets/SFX/Writes.mp3")
const drawerSound = new Audio("Assets/SFX/open.mp3");
drawerSound.volume = 0.35;
const hoverSound = new Audio("Assets/SFX/haver.mp3");
hoverSound.volume = 0.3;
const clickSound1 = new Audio("Assets/SFX/Crash.mp3");
const missionSound = new Audio("Assets/SFX/mission.mp3");
missionSound.volume = 0.4;
const clickSound2 = new Audio("Assets/SFX/pop.mp3");
const ranaVideo = document.getElementById("ranaVideo");
ranaVideo.volume = 0.2;


const rana = document.getElementById("rana");
const lata = document.getElementById("lata");
const snoopy = document.getElementById("snoopy");
const ranaPanel = document.getElementById("ranaPanel");
const flechaRana = document.getElementById("flechaRana");
const lataPanel = document.getElementById("lataPanel");
const flechaLata = document.getElementById("flechaLata");
const cartaTexto = `Calling you the love of my life does not do justice to how much I love you. My existence has no meaning without you by my side. For the rest of our lives, in the next and in every alternate reality, I will be yours if you let me.`;
const snoopyPanel = document.getElementById("snoopyPanel");
const snoopyVideo = document.getElementById("snoopyVideo");
const flechaSnoopy = document.getElementById("flechaSnoopy");
const scratchCanvas = document.getElementById("scratchCanvas");
const dialogJulioFinal = document.getElementById("dialogJulioFinal");
const julioFinalText = document.getElementById("julioFinalText");

const scratchCtx = scratchCanvas.getContext("2d");

scratchCtx.fillStyle = "#bfbfbf";
scratchCtx.fillRect(0,0,640,360);

scratchCtx.fillStyle = "rgba(255,255,255,.18)";


const breakText = document.getElementById("breakText");
const parkerText = document.getElementById("parkerText");
const missionBox = document.getElementById("missionBox");
const missionText = document.getElementById("missionText");
const missionOverlay = document.getElementById("missionOverlay");
const missionBtn = document.getElementById("missionBtn");
const dialogJulio = document.getElementById("dialogJulio");
const julioText = document.getElementById("julioText");


const textoCarta = document.getElementById("textoCarta");
const fotoCarta = document.getElementById("fotoCarta");
const parkerFinal = document.getElementById("parkerFinal");
const parkerFinalText = document.getElementById("parkerFinalText");

// Elementos de la escena Inicio
const parker = document.querySelector(".left-character");
const ally = document.querySelector(".right-character");
const logoGroup = document.querySelector(".logo-group");
const edition = document.querySelector(".edition");
const startBtn = document.querySelector(".start-btn");

const dialogBreak = document.getElementById("dialogBreak");
const dialogParker = document.getElementById("dialogParker");


let breakMostrado = false;
let parkerMostrado = false;
let breakPaso = 0;
let parkerPaso = 0;
let ranaCompletada = false;
let lataCompletada = false;
let snoopyCompletado = false;
let raspando = false;
let scratchCompletado = false;
let finalPaso = 0;

breakText.textContent = "";
parkerText.textContent = "";

dialogBreak.classList.remove("show");
dialogParker.classList.remove("show");

julioText.textContent = "";
dialogJulio.classList.remove("show");
missionBtn.classList.remove("show");

parker2Text.textContent = "";
dialogParker2.classList.remove("show");



function escribirTexto(
    elemento,
    texto,
    velocidad = 35,
    sonido = textSound,
    alTerminar = null
) {

    elemento.textContent = "";

    let i = 0;

    const intervalo = setInterval(() => {

        elemento.textContent += texto.charAt(i);

        if (texto.charAt(i) !== " " && i % 2 === 0) {

            sonido.currentTime = 0;
            sonido.play();

        }

        i++;

        if (i >= texto.length) {

            clearInterval(intervalo);

            if (alTerminar) {

                alTerminar();

            }

        }

    }, velocidad);

}
function agregarTexto(elemento, texto, velocidad = 35, alTerminar = null, sonido = textSound) {

    let i = 0;

    const intervalo = setInterval(() => {

        elemento.textContent += texto.charAt(i);

        if (texto.charAt(i) !== " " && i % 2 === 0) {

            sonido.currentTime = 0;
            sonido.play();

        }

        i++;

        if (i >= texto.length) {

            clearInterval(intervalo);

            elemento.textContent += "\n";

            if (alTerminar){

                alTerminar();

            }

        }

    }, velocidad);

}
function temblarTexto(elemento, tiempo = 600) {

    elemento.classList.add("text-shake");
    
    void elemento.offsetWidth;


    setTimeout(() => {

        elemento.classList.remove("text-shake");

    }, tiempo);

}

function mostrarMision(texto){

    missionOverlay.classList.add("show");

    missionBox.classList.add("show");

    escribirTexto(
        missionText,
        texto,
        25
    );

    missionSound.currentTime = 0;
    missionSound.play();

    setTimeout(() => {

        missionBtn.classList.add("show");

    },1200);

}
function hablarJulio(texto){

    dialogJulio.classList.add("show");

    julioText.textContent = "";

    escribirTexto(
        julioText,
        texto,
        25
    );

}
function ocultarJulio(){

    dialogJulio.classList.remove("show");

    julioText.textContent="";

}
function hablarParker(
    texto,
    alTerminar = null
){

    dialogParker2.classList.add("show");

    parker2Text.textContent = "";

    escribirTexto(
        parker2Text,
        texto,
        25,
        textSound2,
        alTerminar
    );

}
function ocultarParker(){

    dialogParker2.classList.remove("show");

    parker2Text.textContent = "";

}
function desbloquearLata(){

    ranaCompletada = true;

    const lata = document.getElementById("lata");

    lata.classList.remove("bloqueado");

    lata.classList.add("desbloqueado");
}
function desbloquearSnoopy(){

    lataCompletada = true;

    snoopy.classList.remove("bloqueado");

    snoopy.classList.add("desbloqueado");

}
function iniciarScratch(){

    scratchCompletado = false;
    raspando = false;

    scratchCanvas.style.opacity = "1";

    flechaSnoopy.classList.remove("show");

    scratchCanvas.width = 640;
    scratchCanvas.height = 360;

    scratchCtx.globalCompositeOperation = "source-over";

    scratchCtx.fillStyle = "#B8B8B8";
    scratchCtx.fillRect(
        0,
        0,
        scratchCanvas.width,
        scratchCanvas.height
    );

    scratchCanvas.onmousedown = () => raspando = true;
    scratchCanvas.onmouseup = () => raspando = false;
    scratchCanvas.onmouseleave = () => raspando = false;
    scratchCanvas.onmousemove = raspar;
}  
function raspar(e){

    if(!raspando) return;

    const rect = scratchCanvas.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    scratchCtx.globalCompositeOperation = "destination-out";

    scratchCtx.beginPath();
    scratchCtx.arc(x, y, 28, 0, Math.PI * 2);
    scratchCtx.fill();
    revisarScratch();

}
function revisarScratch(){

    const imageData = scratchCtx.getImageData(
        0,
        0,
        scratchCanvas.width,
        scratchCanvas.height
    );

    const pixels = imageData.data;

    let transparentes = 0;

    for(let i = 3; i < pixels.length; i += 4){

        if(pixels[i] === 0){

            transparentes++;

        }

    }

    const porcentaje =
        transparentes /
        (scratchCanvas.width * scratchCanvas.height);

    if(porcentaje >= 0.65){

        completarScratch();

    }

}
function completarScratch(){

    if(scratchCompletado) return;

    scratchCompletado = true;

    scratchCanvas.style.opacity = "0";

    snoopyVideo.muted = false;
    snoopyVideo.play();

}
function hablarJulioFinal(texto, alTerminar = null){

    dialogJulioFinal.classList.add("show");
    julioFinalText.classList.add("show");

    escribirTexto(
        julioFinalText,
        texto,
        25,
        textSound,
        alTerminar
    );

}

function ocultarJulioFinal(){

    dialogJulioFinal.classList.remove("show");
    julioFinalText.classList.remove("show");

    julioFinalText.textContent = "";

}
window.addEventListener("load", () => {

    // Logo LEGO
    setTimeout(() => {
        logo.classList.add("show");
    }, 500);

    // Texto superior
    setTimeout(() => {
        textoSuperior.classList.add("show");
    }, 1200);

    // Texto inferior
    setTimeout(() => {
        textoInferior.classList.add("show");
    }, 1700);

    // Comienza la transición
    setTimeout(() => {
        overlay.classList.add("active");
    }, 3000);

    // Cambiar de escena
    setTimeout(() => {

        console.log("Intro:", intro.className);
     console.log("Inicio:", inicio.className);

     intro.classList.remove("active");
     inicio.classList.add("active");


    overlay.classList.remove("active");

        // Animaciones de entrada

        setTimeout(() => {
            parker.classList.add("show");
        }, 300);

        setTimeout(() => {
            ally.classList.add("show");
        }, 500);

        setTimeout(() => {
            logoGroup.classList.add("show");
        }, 800);

        setTimeout(() => {
            edition.classList.add("show");
        }, 1200);

        setTimeout(() => {
            startBtn.classList.add("show");
        }, 1500);

    }, 3900);

    startBtn.addEventListener("click", () => {
    breakPaso = 0;
    parkerPaso = 0;

    breakMostrado = false;
    parkerMostrado = false;

    breakText.textContent = "";
    parkerText.textContent = "";

    dialogBreak.classList.remove("show");
    dialogParker.classList.remove("show");
    startSound.currentTime = 0;
    startSound.play();
    startBtn.disabled = true;

    // Se detiene el parpadeo
    startBtn.style.animation = "none";

    // Zoom
    inicio.classList.add("zoom-out");

    // Transición
    overlay.classList.add("active");

    setTimeout(() => {

    inicio.classList.remove("active");

    const escena1 = document.getElementById("escena1");

    escena1.classList.add("active");

    overlay.classList.remove("active");

    video1.classList.add("active");
    video1.currentTime = 0;
    video1.play();

},800);

    startBtn.classList.add("flash");
    setTimeout(()=>{
        startBtn.classList.remove("flash");
    },350);
});
});


video1.addEventListener("timeupdate", () => {

    if (video1.currentTime >= 0.5 && breakPaso === 0) {

    breakPaso = 1;

    dialogBreak.classList.add("show");

    temblarTexto(breakText);

    agregarTexto(
    breakText,
    "¡PARKER!, CARAJO DEJA MI CELULAR;",
    )
}


    if (video1.currentTime >= 2.4 && breakPaso === 1) {

    breakPaso = 2;

    temblarTexto(breakText);

    agregarTexto(
    breakText,
    "AGH... GATO BABOSO, CASI LLAMAS A ALLY-",
    35,
    );

 }
});

 
video1.addEventListener("ended", () => {

    dialogBreak.classList.remove("show");
    breakText.textContent = "";

    setTimeout(() => {

        videoTransition.classList.add("active");

    }, 250);

    setTimeout(() => {

        video1.classList.remove("active");

        video2.classList.add("active");

        video2.currentTime = 0;
        video2.play();

    }, 650);

    setTimeout(() => {

        videoTransition.classList.remove("active");

    }, 1050);

});
video2.addEventListener("timeupdate", () => {

   if (video2.currentTime >= 0.8 && parkerPaso === 0) {

    parkerPaso = 1;

    dialogParker.classList.add("show");

    agregarTexto(
        parkerText,
        "¡MIAU! (SABÍA QUE JULIO ERA TONTO, PERO",
        35,
    );

}

if (video2.currentTime >= 2.4 && parkerPaso === 1) {

    parkerPaso = 2;

    agregarTexto(
        parkerText,
        "NO TANTO... ¿NO VE QUÉ FECHA ES?...)",
        35,
    );

}
});
video2.addEventListener("ended", () => {

    dialogParker.classList.remove("show");
    parkerText.textContent = "";

    videoTransition.classList.add("active");

    setTimeout(() => {

        document.getElementById("escena1").classList.remove("active");

        document.getElementById("escena2").classList.add("active");

        // Empieza la conversación
        setTimeout(() => {

            hablarJulio(
              "Parker está más molesto que de costumbre...\nEn un momento lo saco del cuarto."
            );

        }, 600);
        setTimeout(() => {

    ocultarJulio();

    hablarParker(
        "¡MIAAAAAUUU! (¿SACARME? ¡PERO SI\nTE ESTOY INTENTANDO AYUDAR!)"
    );

 }, 4500);

 setTimeout(() => {

    ocultarParker();

    mostrarMision(
        "Misión: Hacer que BREAK recuerde la fecha del aniversario."
    );
    

 }, 8500);

    }, 700);

    setTimeout(() => {

        videoTransition.classList.remove("active");

    }, 1100);
    

});
missionBtn.addEventListener("click",()=>{

    clickSound1.currentTime = 0;
    clickSound1.play();

    missionBtn.classList.remove("show");

    missionOverlay.classList.remove("show");

    missionBox.classList.remove("show");

    videoTransition.classList.add("active");

    drawerSound.currentTime = 0;
    drawerSound.play();
    setTimeout(()=>{

        document.getElementById("escena2").classList.remove("active");

        document.getElementById("escena3").classList.add("active");

    },700);

    setTimeout(()=>{

        videoTransition.classList.remove("active");

    },1100);

});





missionBtn.addEventListener("mouseenter",()=>{

    hoverSound.currentTime = 0;
    hoverSound.play();

});

rana.addEventListener("click",()=>{

    if(ranaCompletada) return;

    rana.classList.add("pop");

    setTimeout(()=>{

        rana.classList.remove("pop");

    },400);

    clickSound2.currentTime = 0;
    clickSound2.play();

    ranaPanel.classList.add("show");

    ranaVideo.classList.add("show");

    ranaVideo.currentTime = 0;

    ranaVideo.play();

    setTimeout(()=>{

        flechaRana.classList.add("show");

    },2000);

});
flechaRana.addEventListener("click",()=>{

    flechaRana.classList.remove("show");

    ranaPanel.classList.remove("show");

    desbloquearLata();

    rana.style.pointerEvents = "none";
    rana.style.opacity = ".6";
    ranaVideo.pause();

    ranaVideo.currentTime = 0;

ranaVideo.classList.remove("show");
});
lata.addEventListener("click",()=>{

    if(lataCompletada) return;

    lata.classList.add("pop");

    setTimeout(()=>{

        lata.classList.remove("pop");

    },400);

    clickSound2.currentTime = 0;
    clickSound2.play();

lataPanel.classList.add("show");

escribirTexto(
    textoCarta,
    cartaTexto,
    18,
    textSound2,
    () => {

    flechaLata.classList.add("show");
    fotoCarta.classList.add("show");

        setTimeout(() => {

            flechaLata.classList.add("show");

        },300);

    }
);

});
flechaLata.addEventListener("click",()=>{

    flechaLata.classList.remove("show");

    lataPanel.classList.remove("show");

    desbloquearSnoopy();

    lata.style.pointerEvents = "none";

    lata.style.opacity = ".6";

});
snoopy.addEventListener("click", () => {

    if (snoopyCompletado) return;

    parkerFinal.classList.remove("show");
    parkerFinalText.classList.remove("show");

    parkerFinalText.textContent = "";

    flechaSnoopy.classList.remove("show");

    snoopyPanel.classList.add("show");

    iniciarScratch();

    snoopyVideo.currentTime = 0;
    snoopyVideo.pause();
    snoopyVideo.muted = true;

});
flechaSnoopy.addEventListener("click",()=>{

    clickSound2.currentTime = 0;
    clickSound2.play();

    videoTransition.classList.add("active");

    flechaSnoopy.classList.remove("show");

    snoopyPanel.classList.remove("show");

    snoopyVideo.pause();
    snoopyVideo.currentTime = 0;

    ocultarParker();

    parkerFinal.classList.remove("show");


    scratchCanvas.style.opacity = "1";

    snoopyCompletado = true;

    setTimeout(()=>{

        document.getElementById("escena3").classList.remove("active");
        document.getElementById("final").classList.add("active");
            videoFinal1.classList.add("active");

    videoFinal1.currentTime = 0;

    videoFinal1.play();


        videoTransition.classList.remove("active");

    },700);

});
snoopyVideo.addEventListener("ended", () => {

    parkerFinal.classList.add("show");
    parkerFinalText.classList.add("show");

    escribirTexto(
        parkerFinalText,
        "¡MIAU! (¡Misión cumplida!\nAhora ve con Ally antes de que la hagas esperar más.)",
        25,
        textSound2,
        () => {
            flechaSnoopy.classList.add("show");
        }
    );

});
videoFinal1.addEventListener("timeupdate",()=>{

    if(videoFinal1.currentTime >= 0.8 && finalPaso === 0){

        finalPaso = 1;

        hablarJulioFinal(
            "¡¿QUÉ?!, ¿QUÉ SE SUPONE QUE HACES GATO...!"
        );

    }

    if(videoFinal1.currentTime >= 3.6 && finalPaso === 1){

        finalPaso = 2;

        ocultarJulioFinal();

        hablarJulioFinal(
            "ESPERA... ¡ES CIERTO!... ¡HOY ES MI ANIVERSARIO CON ALLY!"
        );

    }

});
videoFinal1.addEventListener("ended",()=>{

    ocultarJulioFinal();

    videoTransition.classList.add("active");

    setTimeout(()=>{

        videoFinal1.pause();
        videoFinal1.classList.remove("active");

        videoFinal2.classList.add("active");
        videoFinal2.currentTime = 0;
        videoFinal2.play();

        videoTransition.classList.remove("active");

    },700);

});
videoFinal2.addEventListener("ended",()=>{

    videoTransition.classList.add("active");

    setTimeout(()=>{

        videoFinal2.pause();
        videoFinal2.classList.remove("active");

        videoFinal3.classList.add("active");
        videoFinal3.currentTime = 0;
        videoFinal3.play();

        videoTransition.classList.remove("active");

    },700);

});
videoFinal3.addEventListener("ended",()=>{

    videoTransition.classList.add("active");

    setTimeout(()=>{

        videoFinal3.pause();
        videoFinal3.classList.remove("active");

        // Aquí pondremos la pantalla final

        videoTransition.classList.remove("active");

    },700);

});
