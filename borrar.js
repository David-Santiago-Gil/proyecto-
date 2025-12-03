import fs from 'fs';

export function borrarVideojuego(id) {
    if (!fs.existsSync('Data/Data.json')) {
        console.log('❌ No hay videojuegos registrados');
        return;
    }

    const contenido = fs.readFileSync('Data/Data.json', 'utf8');
    const videojuegos = JSON.parse(contenido);
    const index = videojuegos.items.findIndex(v => v.id === id);

    if (index === -1) {
        console.log(`❌ Videojuego con ID ${id} no encontrado`);
        return;
    }

    // Eliminar videojuego
    const eliminado = videojuegos.items.splice(index, 1)[0];

    // Guardar cambios
    fs.writeFileSync('Data/Data.json', JSON.stringify(videojuegos, null, 2));
    console.log('✅ Videojuego eliminado:', eliminado);
}