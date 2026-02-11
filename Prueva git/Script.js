document.getElementById('searchBtn').addEventListener('click', function() {
    const city = document.getElementById('cityInput').value;
    
    if (city.trim() === "") {
        alert("Por favor, escribe una ciudad");
        return;
    }

    // Datos simulados para la demostración
    const conditions = ["Soleado", "Nublado", "Lluvia", "Tormenta"];
    const icons = ["☀️", "☁️", "🌧️", "⛈️"];
    const randomIndex = Math.floor(Math.random() * conditions.length);

    // Actualizar el DOM (el HTML)
    document.getElementById('cityName').innerText = city.toUpperCase();
    document.getElementById('temp').innerText = Math.floor(Math.random() * (35 - 10) + 10) + "°C";
    document.getElementById('condition').innerText = icons[randomIndex] + " " + conditions[randomIndex];
    document.getElementById('humidity').innerText = Math.floor(Math.random() * 100);
    document.getElementById('wind').innerText = Math.floor(Math.random() * 30);

    // Mostrar resultados y ocultar el texto inicial
    document.getElementById('weatherResult').style.display = 'block';
    document.getElementById('placeholder').style.display = 'none';
});