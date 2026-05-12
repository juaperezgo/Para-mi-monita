const botonSi = document.getElementById("si");
const botonNo = document.getElementById("no");

const contenedor = document.getElementById("contenedor");
const botones = document.querySelector(".botones");

const mensajeFinal = document.getElementById("mensajeFinal");

const textoMaquina = document.getElementById("texto-maquina");

let tamanoSi = 1;
let tamanoNo = 1;

/* TEXTO */

const mensaje = 
"Si el universo se detuviera por un segundo, me gustaría que fuera cuando estás sonriendo";

/* BOTÓN SÍ */

botonSi.onclick = function(){

    tamanoSi -= 0.1;
    tamanoNo += 0.1;

    if(tamanoSi < 0.4){
        tamanoSi = 0.4;
    }

    botonSi.style.transform = `scale(${tamanoSi})`;
    botonNo.style.transform = `scale(${tamanoNo})`;
}

/* BOTÓN NO */

botonNo.onclick = function(){

    contenedor.style.opacity = "0";

    botones.style.opacity = "0";

    setTimeout(() => {

        contenedor.style.display = "none";

        botones.style.display = "none";

        mensajeFinal.classList.add("mostrar");

        escribirTexto();

    }, 1000);
}

/* EFECTO MÁQUINA */

function escribirTexto(){

    let i = 0;

    const velocidad = 60;

    function escribir(){

        if(i < mensaje.length){

            textoMaquina.innerHTML += mensaje.charAt(i);

            i++;

            setTimeout(escribir, velocidad);
        }
    }

    escribir();
}