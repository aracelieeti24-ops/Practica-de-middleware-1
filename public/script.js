async function obtenerDatos() {
    const tabla = document.getElementById('cuerpoTabla');
    const seccion = document.getElementById('tablaSeccion');

    try {
        // IMPORTANTE: El token 'admin123' debe ser el mismo que en server.js
        const respuesta = await fetch('/api/asistencia', {
            method: 'GET',
            headers: { 
                'x-auth-token': 'admin123',
                'Content-Type': 'application/json'
            }
        });

        if (!respuesta.ok) {
            const errorDato = await respuesta.json();
            throw new Error(errorDato.error || "Error en el servidor");
        }

        const datos = await respuesta.json();
        
        // Si no hay datos, avisar
        if (datos.length === 0) {
            alert("No se encontraron registros en la base de datos.");
            return;
        }

        tabla.innerHTML = ""; 
        datos.forEach(row => {
            tabla.innerHTML += `
                <tr>
                    <td>${row.id}</td>
                    <td>${row.nombre}</td>
                    <td>${row.retardo}</td>
                </tr>`;
        });

        seccion.style.display = "block";
    } catch (e) {
        // Esto te dirá exactamente qué está fallando ahora
        console.error("Error capturado:", e.message);
        alert("Error: " + e.message);
    }
}