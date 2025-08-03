// netlify/functions/recibir-datos.js
exports.handler = async function(event, context) {
    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, body: 'Método no permitido' };
    }

    try {
        const datos = JSON.parse(event.body);

        // Aquí es donde puedes procesar los datos, por ejemplo:
        // - Guardarlos en una base de datos.
        // - Enviarlos a un servicio de email.
        // Por ahora, solo los mostraremos en el log de Netlify.
        console.log('¡Datos del formulario recibidos!', datos);

        return {
            statusCode: 200,
            body: JSON.stringify({ mensaje: 'Datos recibidos con éxito', datosRecibidos: datos })
        };
    } catch (error) {
        return {
            statusCode: 500,
            body: JSON.stringify({ mensaje: 'Error al procesar los datos', error: error.toString() })
        };
    }
};