// Botón
const btnClima = document.getElementById("btnClima");
// Input
const ciudad = document.getElementById("ciudad");
// Estado
const estado = document.getElementById("estado");
// Resultados
const nombreCiudad = document.getElementById("nombreCiudad");
const temperatura = document.getElementById("temperatura");
const viento = document.getElementById("viento");
const codigo = document.getElementById("codigo");

// Evento del botón
btnClima.addEventListener("click", consultarClima);

async function consultarClima() {

    estado.textContent = "Consultando...";
    nombreCiudad.textContent = "-";
    temperatura.textContent = "-";
    viento.textContent = "-";
    codigo.textContent = "-";

    const nombre = ciudad.value.trim();

    if (nombre === "") {
        estado.textContent = "Ingrese una ciudad.";
        return;
    }

    try {

        const respuestaCiudad = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(nombre)}&count=1`
        );

        if (!respuestaCiudad.ok) {
            throw new Error("Error al consultar la ciudad.");
        }

        const datosCiudad = await respuestaCiudad.json();

        if (!datosCiudad.results || datosCiudad.results.length === 0) {
            estado.textContent = "Ciudad no encontrada.";
            return;
        }

        const ciudadEncontrada = datosCiudad.results[0];
        const latitud = ciudadEncontrada.latitude;
        const longitud = ciudadEncontrada.longitude;

        // Segunda petición
        const respuestaClima = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitud}&longitude=${longitud}&current_weather=true`
        );

        if (!respuestaClima.ok) {
            throw new Error("Error al consultar el clima.");
        }

        const datosClima = await respuestaClima.json();

        nombreCiudad.textContent = ciudadEncontrada.name;
        temperatura.textContent = datosClima.current_weather.temperature;
        viento.textContent = datosClima.current_weather.windspeed;
        codigo.textContent = datosClima.current_weather.weathercode;

        estado.textContent = "Consulta realizada correctamente.";

    }

    catch (error) {
        estado.textContent = error.message;
    }

}