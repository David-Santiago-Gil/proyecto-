import http from 'http';
import { crearVideojuego } from './crear.js';
import { leerVideojuegos, leerVideojuegoPorId } from './leer.js';
import { editarVideojuego } from './editar.js';
import { borrarVideojuego } from './borrar.js';

const server = http.createServer((req, res) => {
    const url = req.url;

    // Obtener body para POST y PUT
    let body = '';
    req.on('data', chunk => {
        body += chunk.toString();
    });

    req.on('end', () => {
        // Crear videojuego
        if (url === '/crear') {
            const datos = JSON.parse(body || '{}');
            crearVideojuego(datos);
            res.end('Videojuego creado');
        }

        // Leer todos los videojuegos
        else if (url === '/leer') {
            leerVideojuegos();
            res.end('Videojuegos leídos (mira la consola)');
        }

        // Leer videojuego por ID
        else if (url.startsWith('/leer/')) {
            const id = parseInt(url.split('/')[2]);
            leerVideojuegoPorId(id);
            res.end(`Videojuego ${id} leído (mira la consola)`);
        }

        // Editar videojuego
        else if (url.startsWith('/editar/')) {
            const id = parseInt(url.split('/')[2]);
            const datos = JSON.parse(body || '{}');
            editarVideojuego(id, datos);
            res.end(`Videojuego ${id} editado`);
        }

        // Borrar videojuego
        else if (url.startsWith('/borrar/')) {
            const id = parseInt(url.split('/')[2]);
            borrarVideojuego(id);
            res.end(`Videojuego ${id} borrado`);
        }

        // Ruta no encontrada
        else {
            res.end('Ruta no encontrada');
        }
    });
});

server.listen(3000, () => {
    console.log('🎮 Servidor HTTP en http://localhost:3000');
    console.log('\n📌 Rutas disponibles:');
    console.log('  /crear          - Crear videojuego');
    console.log('  /leer           - Leer todos los videojuegos');
    console.log('  /leer/:id       - Leer un videojuego por ID');
    console.log('  /editar/:id     - Editar videojuego');
    console.log('  /borrar/:id     - Borrar videojuego');
});