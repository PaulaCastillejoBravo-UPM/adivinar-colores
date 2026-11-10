const URL_RECORDS = "http://fenw.etsisi.upm.es:4500/scores";

var opciones = {
    method: 'GET'
};

async function obtenerRecords() {
    try {
        const respuesta = await fetch(URL_RECORDS, opciones);

        if (!respuesta.ok) {
            throw new Error(`Error al recuperar los récords: ${respuesta.status}`);
        }

        const datos = await respuesta.json();
        mostrarRecords(datos);
    } catch (error) {
        console.error(error);
    }
}

function mostrarRecords(datos) {
    const lista = document.getElementById("lista-records");
    lista.innerHTML = "";

    datos.forEach((record, indice) => {
        const fila = document.createElement("tr");

        if (indice < 3) {
            fila.classList.add(`top-${indice + 1}`);
        }

        fila.innerHTML = `
            <td>${indice + 1}</td>
            <td>${record.username}</td>
            <td>${record.score}</td>
            <td>${record.attempts}</td>
            <td>${formatearTiempo(record.disposedTime)}</td>
        `;

        lista.appendChild(fila);
    });
}

function formatearTiempo(segundos) {
    const horas = Math.floor(segundos / 3600);
    const minutos = Math.floor((segundos % 3600) / 60);
    const restoSegundos = segundos % 60;

    if (horas > 0) {
        return `${horas} h ${minutos} min ${restoSegundos} s`;
    } else if (minutos > 0) {
        return `${minutos} min ${restoSegundos} s`;
    } else {
        return `${restoSegundos} s`;
    }
}