window.onload = () => {
    document.getElementById("inicio").addEventListener("click", () => navigate("inicio"), false);
    document.getElementById("juego").addEventListener("click", () => navigate("juego"), false);
    document.getElementById("records").addEventListener("click", () => navigate("records"), false);

    document.getElementById("login").addEventListener("click", () => navigate("login"), false);
    document.getElementById("registro").addEventListener("click", () => navigate("registro"), false);
}

const paginas = {
    inicio: "./pages/inicio.html",
    juego: "./pages/juego.html",
    records: "./pages/records.html",

    registro: "./pages/registro.html",
    login: "./pages/login.html",

    partida: "./pages/partida.html",
}

var idAnimacion;

async function navigate(pagina) {
    const rutaPagina = paginas[pagina];
    const response = await fetch(rutaPagina);
    const html = await response.text();

    document.getElementById("app").innerHTML = html;

    document.querySelectorAll(".enlace-menu").forEach(button => {
        button.classList.remove("activo");
    });

    if(pagina === "inicio") {
        idAnimacion = iniciarAnimacion();
    } else {
        if(idAnimacion) {
            clearInterval(idAnimacion);
            idAnimacion = null;
        }
    }


    if(pagina === "juego") {
        document.getElementById("comenzar-partida").addEventListener("click", () => navigate("partida"), false);
        } else if(pagina === "partida") {
        iniciarPartida();
        document.getElementById("boton-informacion").addEventListener("click", mostrarInformacion, false);
    } else if(pagina === "records") {
        obtenerRecords();
    } else if(pagina === "login") {
        document.getElementById("iniciar-sesion").addEventListener("click", iniciarSesion, false);
    
        document.getElementById("ir-registro").addEventListener("click", () => navigate("registro"), false);
    } else if(pagina === "registro") {
        document.getElementById("ir-login").addEventListener("click", () => navigate("login"), false);
    }

    document.querySelectorAll(".boton-login").forEach(button => {
        button.classList.remove("activo");
    });

    document.querySelectorAll(".boton-registro").forEach(button => {
        button.classList.remove("activo");
    });
    
    const paginaMenu = pagina === "partida" ? "juego" : pagina;

    document.getElementById(paginaMenu).classList.add("activo");
}

navigate("inicio");