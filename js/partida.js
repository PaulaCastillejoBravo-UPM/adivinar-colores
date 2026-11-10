var codigoSecreto = [], intentoActual = [null, null, null, null], historialIntentos = [], juegoTerminado = false, posicionSeleccionada = null;
const POSICIONES = 4, MAX_INTENTOS = 12,
COLORES = [ 
  { id: 0, name: 'red' },
  { id: 1, name: 'green' },
  { id: 2, name: 'blue' },
  { id: 3, name: 'yellow' },
  { id: 4, name: 'white' }
],
MASCARA_SOLIDA = 'url("./imgs/sakura-solida.svg")',
MASCARA_BORDE = 'url("./imgs/sakura-borde.svg")',
MAXIMO_COLORES = COLORES.length;

function iniciarPartida() {
    document.getElementById("lista-intentos").innerHTML = "";
    document.getElementById("panel-resultado").classList.add("oculto");
    document.getElementById("intento-actual").textContent = 1;

    generarCodigoSecreto();

    historialIntentos = [];
    intentoActual = [null, null, null, null];
    posicionSeleccionada = null;
    juegoTerminado = false;
    
    mostrarColoresDisponibles();
    mostrarCombinacionActual();

    document.getElementById("borrar").addEventListener("click", eliminarIntentoActual, false);
    document.getElementById("comprobar").addEventListener("click", comprobarIntentoActual, false);
    document.getElementById("reiniciar").addEventListener("click", iniciarPartida, false);
}

function generarCodigoSecreto() {
    codigoSecreto = [];
    
    for (let i = 0; i < POSICIONES; i++) {
        codigoSecreto.push(Math.floor(Math.random() * MAXIMO_COLORES));
    }
    
    console.log("Código secreto generado:", codigoSecreto); // Para depuración
}

function mostrarColoresDisponibles() {
    const paleta = document.getElementById("paleta");
    paleta.innerHTML = "";

    for (let i = 0; i < MAXIMO_COLORES; i++) {
        const botonColor = document.createElement("button");
        botonColor.className = "boton-color";
        botonColor.style.backgroundColor = COLORES[i].name;
        
        botonColor.addEventListener("click", () => {
            if (juegoTerminado) { 
                return; 
            }

            if (posicionSeleccionada !== null) {
                intentoActual[posicionSeleccionada] = COLORES[i].id;
                posicionSeleccionada = null;

                actualizarSeleccion();
            } else {
                const posicionVacia = intentoActual.indexOf(null);

                if (posicionVacia === -1) {
                    return;
                }

                intentoActual[posicionVacia] = COLORES[i].id;
            }

            renderizarIntentoActual();
        }, false);

        paleta.appendChild(botonColor);
    }
}

function mostrarCombinacionActual() {
    const contenedor = document.getElementById("colores-seleccionados");
    contenedor.innerHTML = "";

    for (let i = 0; i < POSICIONES; i++) {
        const marco = document.createElement("div");
        marco.className = "posicion-marco";

        const posicion = document.createElement("div");
        posicion.className = "posicion-color";
        
        posicion.addEventListener("click", () => {
            seleccionPosicion(i);
        }, false);

        marco.appendChild(posicion);
        contenedor.appendChild(marco);
    }

    renderizarIntentoActual();
}

function renderizarIntentoActual() {
    const posiciones = document.querySelectorAll(".posicion-color");
    
    for (let i = 0; i < POSICIONES; i++) {
        if (intentoActual[i] === null) {
            posiciones[i].style.maskImage = MASCARA_BORDE;
            posiciones[i].style.backgroundColor = "var(--rosa-oscuro)";
            posiciones[i].classList.remove("ocupada");
        } else {
            posiciones[i].style.maskImage = MASCARA_SOLIDA;
            posiciones[i].style.backgroundColor = COLORES[intentoActual[i]].name;
            posiciones[i].classList.add("ocupada");
        }
    }

    actualizarBotones();
}

function seleccionPosicion(indice) {
    if(intentoActual[indice] === null) {
        return;
    }

    if (posicionSeleccionada === indice) {
        posicionSeleccionada = null;
    } else {
        posicionSeleccionada = indice;
    }

    actualizarSeleccion();
}

function actualizarBotones() {
    const combinacionCompleta = !intentoActual.includes(null);

    document.getElementById("comprobar").disabled = !combinacionCompleta;
    document.getElementById("borrar").disabled = !combinacionCompleta;
}

function eliminarIntentoActual() {
    intentoActual = [null, null, null, null];
    posicionSeleccionada = null;
    renderizarIntentoActual();
    document.querySelectorAll(".posicion-marco").forEach(marco => {
        marco.classList.remove("seleccionada");
    });

}

function validarIntentoActual(secreto, intento) {
    var negras = 0, blancas = 0, usadas = [];

    for (let i = 0; i < POSICIONES; i++) {
        if (intento[i] === secreto[i]) {
            negras++;
            usadas[i] = true;
        } else {
            usadas[i] = false;
        }
    }

    for (let i = 0; i < POSICIONES; i++) {
        if (secreto[i] !== intento[i]) {
            for (let j = 0; j < POSICIONES; j++) {
                if (intento[j] === secreto[i] && !usadas[j]) {
                    blancas++;
                    usadas[j] = true;
                    break;
                }
            }
        }
    }

    return { 
        negras: negras, 
        blancas: blancas 
    };
}

function comprobarIntentoActual() {
    if(juegoTerminado) {
        return;
    }

    const resultado = validarIntentoActual(codigoSecreto, intentoActual);

    historialIntentos.unshift({
        intento: [...intentoActual],
        negras: resultado.negras,
        blancas: resultado.blancas
    });

    mostrarHistorialIntentos();

    if(resultado.negras === POSICIONES) {
        juegoTerminado = true;
        mostrarResultadoFinal(true);
    } else if (historialIntentos.length >= MAX_INTENTOS) {
        juegoTerminado = true;
        mostrarResultadoFinal(false);
    }

    document.getElementById("intento-actual").textContent = historialIntentos.length;

    if (!juegoTerminado) {
        document.getElementById("intento-actual").textContent = historialIntentos.length + 1;
    }

    intentoActual = [null, null, null, null];
    posicionSeleccionada = null;

    renderizarIntentoActual();

    document.querySelectorAll(".posicion-marco").forEach(marco => {
        marco.classList.remove("seleccionada");
    });
}

function mostrarHistorialIntentos() {
    const historial = document.getElementById("lista-intentos");
    historial.innerHTML = "";

    historialIntentos.forEach((registro, indice) => {
        const fila = document.createElement("div");
        fila.className = "fila-intento";

        const numero = document.createElement("span");
        numero.textContent = historialIntentos.length - indice;

        const combinacion = document.createElement("div");
        combinacion.className = "colores-intento";

        registro.intento.forEach(color => {
            const sakura = document.createElement("div");
            sakura.className = "sakura-intento";
            sakura.style.backgroundColor = COLORES[color].name;
            sakura.style.maskImage = MASCARA_SOLIDA;

            combinacion.appendChild(sakura);
        });

        const resultado = document.createElement("div");
        resultado.className = "resultado-intento";

        for (let i = 0; i < registro.negras; i++) {
            const ficha = document.createElement("span");
            ficha.className = "ficha negra";
            resultado.appendChild(ficha);
        }

        for (let i = 0; i < registro.blancas; i++) {
            const ficha = document.createElement("span");
            ficha.className = "ficha blanca";
            resultado.appendChild(ficha);
        }

        fila.append(numero, combinacion, resultado);
        historial.appendChild(fila);
    });
}

function actualizarSeleccion() {
    const marcos = document.querySelectorAll(".posicion-marco");

    marcos.forEach(marco => {
        marco.classList.remove("seleccionada");
    });

    if (posicionSeleccionada !== null) {
        marcos[posicionSeleccionada].classList.add("seleccionada");
    }
}

function mostrarResultadoFinal(victoria) {
    const panel = document.getElementById("panel-resultado");
    const tipo = document.getElementById("tipo-resultado");
    const mensaje = document.getElementById("mensaje-resultado");
    const texto = document.getElementById("texto-resultado");

    if(victoria) {
        tipo.classList.add("victoria");
        tipo.classList.remove("derrota");

        tipo.textContent = "¡Victoria!";
        mensaje.textContent = "¡Lo has conseguido!";
        texto.textContent = `Has descubierto la combinación secreta  en ${historialIntentos.length} intentos.`;
    } else {
        tipo.classList.add("derrota");
        tipo.classList.remove("victoria");

        tipo.textContent = "¡Derrota!";
        mensaje.textContent = "¡Esta vez no pudo ser!";
        texto.textContent = "La combinación secreta era:";
    }

    panel.classList.remove("oculto");

    const solucion = document.getElementById("solucion-resultado");
    solucion.innerHTML = "";

    codigoSecreto.forEach(color => {
        const sakura = document.createElement("div");
        sakura.className = "sakura-intento";
        sakura.style.backgroundColor = COLORES[color].name;
        sakura.style.maskImage = MASCARA_SOLIDA;

        solucion.appendChild(sakura);
    });
}

function mostrarInformacion() {
    const boton = document.getElementById("boton-informacion");
    const informacionExistente = document.getElementById("informacion-pistas");

    if (informacionExistente) {
        informacionExistente.remove();
        boton.setAttribute("aria-expanded", "false");
        return;
    }

    const informacion = document.createElement("div");
    informacion.id = "informacion-pistas";
    informacion.innerHTML = `
        <p><strong>Ficha negra:</strong> color y posición correctos.</p>
        <p><strong>Ficha blanca:</strong> color correcto, pero posición incorrecta.</p>
        <p><strong>Sin ficha:</strong> color que no aparece o cuya aparición ya se ha contabilizado.</p>
        <p>Las pistas indican cantidades, no posiciones concretas.</p>
    `;

    boton.parentNode.appendChild(informacion);
    boton.setAttribute("aria-expanded", "true");
}