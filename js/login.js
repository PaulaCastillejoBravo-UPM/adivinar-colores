const URL_LOGIN = "http://fenw.etsisi.upm.es:4500/users/login";

var opciones = {
    method: "GET"
};

async function iniciarSesion() {
    var usuario = document.getElementById("usuario").value;
    var contrasena = document.getElementById("contrasena").value;
    var url = `${URL_LOGIN}?username=${encodeURIComponent(usuario)}&password=${encodeURIComponent(contrasena)}`;


    const resultadoLogin = document.getElementById("resultado-login");


    try {
        const respuesta = await fetch(url, opciones);
        
        if (!respuesta.ok) {
            throw new Error(`Error al iniciar sesión: ${respuesta.status}`);
        }
        
        const token = respuesta.headers.get("Authorization");

        if (!token) {
            throw new Error("El servidor no ha proporcionado un token de autorización.");
        }

        localStorage.setItem("token", token);

        resultadoLogin.textContent = "Inicio de sesión exitoso.";
        resultadoLogin.style.color = "var(--victoria-texto)";
    } catch (error) {
        console.error("Error al iniciar sesión:", error);
        resultadoLogin.textContent = "Error al iniciar sesión.";
        resultadoLogin.style.color = "var(--error-texto)";
    }
}