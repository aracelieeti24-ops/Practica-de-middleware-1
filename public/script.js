async function obtenerDatos() {
    const tabla = document.getElementById('cuerpoTabla');
    
    try {
        const respuesta = await fetch('/api/asistencia', {
            method: 'GET',
            headers: { 'x-auth-token': 'admin123' } // Tu llave de seguridad
        });

        if (!respuesta.ok) throw new Error("Error en la seguridad");

        const datos = await respuesta.json();
        tabla.innerHTML = ""; // Limpiar tabla

        datos.forEach(row => {
            // Ponemos colores: Verde si está justificado, Rojo si no.
            const colorJustificado = row.justificado === 'SÍ' ? 'green' : 'red';
            
            tabla.innerHTML += `
                <tr>
                    <td>${row.id_asistencia}</td>
                    <td>${row.nombre}</td>
                    <td>${row.tipo_retardo}</td>
                    <td style="color: ${colorJustificado}; font-weight: bold;">
                        ${row.justificado}
                    </td>
                </tr>`;
        });
    } catch (e) {
        console.error(e);
        alert("Hubo un error al conectar: " + e.message);
    }
}