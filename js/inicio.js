var posicionEmblema;
let desplazamiento = 0, pasos = 1, 
rotacion = 0, girando = false, 
escala = 1, escalaObjetivo = 1;
const VELOCIDAD_ROTACION = 2, VELOCIDAD_ESCALADA = 0.02;

function iniciarAnimacion() {
    var emblema = document.querySelector(".emblema-bienvenida img");
    posicionEmblema = emblema.getBoundingClientRect().top;
    
    emblema.addEventListener("mouseenter", mouseController, false);
    emblema.addEventListener("mouseleave", mouseController, false);

    return setInterval(moverEmblema, 25);
}

function moverEmblema() {
    desplazamiento += pasos;

    if(desplazamiento >= 12 || desplazamiento <= -12) {
        pasos *= -1;
    }

    if(girando) {
        rotacion += VELOCIDAD_ROTACION;
    }

    if(escala < escalaObjetivo) {
        escala += VELOCIDAD_ESCALADA;
    } else if (escala > escalaObjetivo) {
        escala -= VELOCIDAD_ESCALADA;
    }

    var emblema = document.querySelector(".emblema-bienvenida img");
    emblema.style.transform = `translateY(${desplazamiento}px) rotate(${rotacion}deg)`;
    emblema.style.scale = escala;
}

function mouseController (theEvent){
  let raton = theEvent.type;

  switch (raton){
    case 'mouseenter':      
                        girando = true;
                        escalaObjetivo = 1.1;
                        break;
    case 'mouseleave':      
                        girando = false;
                        escalaObjetivo = 1;
                        break;
    }
}