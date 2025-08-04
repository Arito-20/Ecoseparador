
function simularConexionABaseDeDatos(callback) {
    const salida = document.getElementById("estadoConexion");

    salida.innerHTML = "🔌 Conectando a Google Colab Database...";
    
    setTimeout(() => {
        salida.innerHTML += "<br>Estableciendo comunicación con el servidor...";
        
        setTimeout(() => {
            salida.innerHTML += "<br>Autenticando credenciales...";
            
            setTimeout(() => {
                salida.innerHTML += "<br>✅ Conexión exitosa.";
                
                if (callback) callback(); // Ejecuta lo que sigue tras la "conexión"
            }, 1000);
            
        }, 1000);
        
    }, 1500);
}

function obtenerDatosDeResiduos() {
    const datos = [
        { id: 1, nombre: "Botella PET", categoria: "Reciclable" },
        { id: 2, nombre: "Cáscara de plátano", categoria: "Orgánico" },
        { id: 3, nombre: "Papel sucio", categoria: "No reciclable" },
    ];

    const salida = document.getElementById("datosSimulados");
    salida.innerHTML = "<h3>📦 Datos simulados:</h3>";
    datos.forEach(d => {
        salida.innerHTML += `<p>- ${d.id}: ${d.nombre} (${d.categoria})</p>`;
    });
}

// Iniciar automáticamente al cargar
window.addEventListener("DOMContentLoaded", () => {
    simularConexionABaseDeDatos(obtenerDatosDeResiduos);
});
